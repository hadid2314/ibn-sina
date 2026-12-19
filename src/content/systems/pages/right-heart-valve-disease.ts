import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Right heart valve disease: tricuspid and pulmonary valve lesions, centred on tricuspid regurgitation.
 * Teaching draft, not clinically reviewed. Investigation and management points are general UK teaching
 * and have not been checked against guidance.
 */
export const rightHeartValveDisease: TopicPage = {
  slug: "right-heart-valve-disease",
  vignette: {
    text:
      "A 72-year-old man with long-standing chronic obstructive pulmonary disease has had swollen legs and a tight abdomen for three months and feels tired all the time. His jugular venous pressure is raised to the earlobes with a large wave in time with the carotid pulse. There is a pansystolic murmur at the lower left sternal edge that gets louder when he breathes in, and his enlarged liver can be felt to pulsate.",
    question: "Which valve is leaking, and why does the murmur get louder on inspiration?",
    reveal:
      "Tricuspid regurgitation secondary to pulmonary hypertension. A dilated right ventricle has stretched the valve ring so the leaflets no longer meet, and each beat sends blood back into the right atrium and great veins, producing the large systolic wave in the neck and the pulsatile liver. Breathing in draws more blood into the right heart, so right-sided murmurs get louder. Echocardiography confirms it; treatment is diuretics and treating the cause.",
  },
  summary: {
    beginner:
      "The right side of the heart has two valves: the tricuspid valve between the upper and lower chambers and the pulmonary valve at the exit to the lungs. The commonest problem is a leaking tricuspid valve, usually because the right side of the heart has stretched. Blood then washes backwards into the veins, causing swollen legs, a swollen abdomen and tiredness.",
    student:
      "Tricuspid regurgitation (TR) is the commonest right-sided lesion and is usually secondary (functional): right ventricular dilatation from pulmonary hypertension or left heart disease stretches the annulus. Primary causes include infective endocarditis (notably in people who inject drugs), pacemaker leads, rheumatic disease, carcinoid syndrome and Ebstein anomaly. Signs: giant systolic (cv) waves in the jugular venous pressure (JVP), pansystolic murmur at the lower left sternal edge louder on inspiration, pulsatile hepatomegaly, ascites and oedema. Pulmonary stenosis is usually congenital, with an ejection systolic murmur at the upper left sternal edge. Pulmonary regurgitation follows pulmonary hypertension or repair of tetralogy of Fallot. Tricuspid stenosis is rare and almost always rheumatic. Echocardiography is the key test.",
    advanced:
      "Secondary TR is self-reinforcing: regurgitation adds volume load, the ventricle and annulus dilate further and the leak worsens. Severity changes with loading, so it may improve markedly with diuresis. Timing of surgery is difficult because symptoms are late and the right ventricle may already have failed; tricuspid repair is most often done at the time of left-sided valve surgery.",
  },
  normal: {
    beginner: "The tricuspid valve stops blood going back into the upper chamber when the right pumping chamber squeezes. The pulmonary valve stops blood falling back from the lung artery when it relaxes.",
    student:
      "The tricuspid valve has three leaflets tethered by chordae to papillary muscles and sits in a ring that depends on right ventricular size. The pulmonary valve has three semilunar cusps. Right-sided pressures are low, so right-sided murmurs are soft. Inspiration lowers intrathoracic pressure, increases venous return to the right heart and so increases flow across right-sided valves.",
    advanced: "Inspiration delays pulmonary valve closure, which widens the normal split of the second heart sound.",
  },
  keyPoints: [
    "Right-sided murmurs get louder on inspiration.",
    "Tricuspid regurgitation is usually secondary to right ventricular dilatation: look for pulmonary hypertension or left heart disease.",
    "Giant cv waves and a pulsatile liver are the classic signs of severe TR.",
    "Right-sided endocarditis: think injecting drug use and intracardiac devices.",
    "Pulmonary stenosis is usually congenital and treated by balloon valvuloplasty.",
  ],
  mechanism: [
    {
      id: "load",
      kind: "trigger",
      label: "Pulmonary hypertension or left heart disease",
      why: {
        beginner: "Anything that makes the right side of the heart push harder for a long time will stretch it.",
        student: "Raised right ventricular afterload from lung disease, pulmonary vascular disease or back pressure from the left heart is the usual origin of secondary TR. Primary leaflet disease (endocarditis, device leads, carcinoid, rheumatic, Ebstein anomaly) reaches the same end point directly.",
      },
      claims: ["CV-RVD-010"],
    },
    {
      id: "dilate",
      kind: "process",
      label: "Right ventricle and tricuspid annulus dilate",
      from: [{ id: "load", verb: "over time causes", type: "causes" }],
      why: {
        beginner: "The pumping chamber stretches, and the ring that holds the valve stretches with it.",
        student: "The annulus widens and the papillary muscles are displaced, tethering the leaflets so they cannot meet.",
      },
      claims: ["CV-RVD-010"],
    },
    {
      id: "regurg",
      kind: "process",
      label: "Blood leaks back into the right atrium in systole",
      from: [{ id: "dilate", verb: "prevents leaflet closure, so", type: "causes" }],
      predict: "With each beat blood goes backwards into the right atrium and the veins that open into it. What will you see in the neck and feel over the liver?",
      why: {
        beginner: "The valve flaps no longer meet, so with every beat some blood goes backwards.",
        student: "Part of the stroke volume returns to the right atrium, raising its pressure and reducing forward flow to the lungs.",
      },
      claims: ["CV-RVD-010"],
    },
    {
      id: "murmur",
      kind: "sign",
      label: "Pansystolic murmur louder on inspiration",
      from: [{ id: "regurg", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "The backward jet makes a whooshing sound through the whole heartbeat. Breathing in pulls more blood into the right heart, so the sound gets louder.",
        student: "Best heard at the lower left sternal edge. Inspiratory accentuation (Carvallo's sign) separates it from mitral regurgitation. It may be quiet or absent when the leak is very large.",
      },
      claims: ["CV-RVD-010"],
    },
    {
      id: "veins",
      kind: "sign",
      label: "Giant cv waves in the JVP, pulsatile liver",
      from: [{ id: "regurg", verb: "transmits pressure to the veins, giving", type: "causes" }],
      why: "There are no valves between the right atrium and the great veins, so the systolic jet is seen in the neck and felt in the liver.",
      claims: ["CV-RVD-010"],
    },
    {
      id: "congest",
      kind: "symptom",
      label: "Leg swelling, abdominal swelling, fatigue",
      from: [{ id: "regurg", verb: "raises venous pressure and lowers output, causing", type: "causes" }],
      why: {
        beginner: "Fluid is pushed out of congested veins into the legs and abdomen. Less blood goes forward, so the person feels tired.",
        student: "Systemic venous congestion causes peripheral oedema, ascites, hepatic discomfort and poor appetite; reduced forward output causes fatigue. Breathlessness is less prominent than in left-sided disease unless the cause is in the lungs or left heart.",
      },
      claims: ["CV-RVD-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Regurgitant jet and dilated right heart on echocardiography",
      from: [{ id: "regurg", verb: "is shown by", type: "reveals" }],
      why: "Colour Doppler shows the jet and grades severity; jet velocity estimates pulmonary pressure; leaflet appearance separates secondary from primary disease.",
      claims: ["CV-RVD-020"],
    },
    {
      id: "spiral",
      kind: "complication",
      label: "Worsening right heart failure and atrial fibrillation",
      from: [{ id: "regurg", verb: "adds volume load, leading to", type: "worsens" }],
      why: "Volume overload dilates the ventricle and annulus further, so the leak grows. The stretched right atrium is prone to atrial fibrillation.",
      claims: ["CV-RVD-010"],
    },
    {
      id: "liver",
      kind: "complication",
      label: "Congestive liver disease",
      from: [{ id: "veins", verb: "when long-standing causes", type: "risk" }],
      why: "Chronic hepatic venous congestion gives deranged liver tests, and eventually fibrosis (cardiac cirrhosis).",
      claims: ["CV-RVD-010"],
    },
  ],
  mindMap: [
    { label: "Tricuspid regurgitation", items: ["Secondary to right ventricular dilatation", "Infective endocarditis", "Pacemaker or defibrillator leads", "Rheumatic disease", "Carcinoid syndrome", "Ebstein anomaly"] },
    { label: "Tricuspid stenosis", items: ["Rheumatic (with mitral disease)", "Carcinoid syndrome"] },
    { label: "Pulmonary stenosis", items: ["Congenital", "Noonan syndrome", "Tetralogy of Fallot", "Carcinoid syndrome"] },
    { label: "Pulmonary regurgitation", items: ["Pulmonary hypertension", "After repair of tetralogy of Fallot", "Endocarditis"] },
    { label: "Signs of TR", items: ["Giant cv waves", "Pansystolic murmur louder on inspiration", "Pulsatile liver", "Ascites", "Oedema"] },
    { label: "Treatment", items: ["Diuretics", "Treat the cause", "Valve repair", "Valve replacement", "Balloon valvuloplasty"] },
  ],
  presentation: {
    symptoms: [
      { text: "Ankle and leg swelling", node: "congest", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Abdominal swelling and right upper abdominal discomfort", node: "congest", presents: ["abdominal-distension"] },
      { text: "Fatigue and poor exercise tolerance", node: "congest", presents: ["fatigue"] },
      { text: "Fever, weight loss and pleuritic chest pain in right-sided endocarditis (septic emboli to the lungs)", node: "load", presents: ["fever"] },
      { text: "Exertional breathlessness, faintness or chest pain in severe pulmonary stenosis", node: "load", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Pansystolic murmur at the lower left sternal edge, louder on inspiration (TR)", node: "murmur", presents: ["heart-murmurs"] },
      { text: "Raised JVP with giant cv waves", node: "veins" },
      { text: "Pulsatile, enlarged liver; ascites; pitting oedema", node: "veins", presents: ["organomegaly"] },
      { text: "Ejection systolic murmur at the upper left sternal edge with a soft, delayed P2 (pulmonary stenosis)", node: "load" },
      { text: "Early diastolic murmur at the upper left sternal edge (pulmonary regurgitation)", node: "load" },
    ],
    labs: [
      { text: "Echocardiography: regurgitant jet, dilated right atrium and ventricle", node: "echo", claims: ["CV-RVD-020"] },
      { text: "Raised bilirubin and liver enzymes from hepatic congestion", node: "liver" },
      { text: "ECG: atrial fibrillation, right bundle branch block, right ventricular hypertrophy", node: "spiral" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ECG, chest X-ray, FBC, renal and liver function",
        shows: {
          beginner: "Rhythm, heart size and how well the kidneys and liver are coping with congestion.",
          student: "Atrial fibrillation, right heart enlargement, congestive liver dysfunction, and baseline renal function before diuretics.",
        },
        node: "spiral",
        claims: ["CV-RVD-020"],
      },
      { test: "Blood cultures (three sets before antibiotics) when endocarditis is suspected", shows: "The causative organism; Staphylococcus aureus is typical of right-sided endocarditis in people who inject drugs.", node: "load", claims: ["CV-RVD-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Which valve is affected, the severity, whether the leaflets are structurally abnormal, right ventricular size and function, estimated pulmonary pressure and any left heart disease.", node: "echo", claims: ["CV-RVD-020"] },
    ],
    definitive: [
      { test: "Transoesophageal echocardiography, cardiac MRI or right heart catheterisation in selected cases", shows: "Vegetations and device leads, accurate right ventricular volumes (useful after tetralogy repair), and pulmonary pressures before surgery.", node: "echo", claims: ["CV-RVD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected endocarditis: blood cultures, then intravenous antibiotics with microbiology advice and early cardiology review", claims: ["CV-RVD-020"] },
      { action: "Decompensated right heart failure: diuretics, daily weights, fluid balance and monitoring of renal function", claims: ["CV-RVD-020"] },
    ],
    firstLine: [
      { action: "Loop diuretics, with an aldosterone antagonist where needed, to relieve congestion", claims: ["CV-RVD-020"] },
      { action: "Treat the underlying cause: left heart failure or valve disease, lung disease, pulmonary hypertension; control atrial fibrillation", claims: ["CV-RVD-020"] },
    ],
    definitive: [
      { action: "Tricuspid regurgitation: consider repair (annuloplasty) during mitral valve surgery if moderate or severe, or during aortic valve surgery if severe", claims: ["CV-RVD-001", "CV-RVD-020"] },
      { action: "Significant pulmonary stenosis: balloon valvuloplasty; severe pulmonary regurgitation after tetralogy repair: pulmonary valve replacement, surgical or transcatheter", claims: ["CV-RVD-020"] },
    ],
    escalation: [
      { action: "Refer to a heart valve or adult congenital heart disease team when symptoms persist, the right ventricle is enlarging or infection is not controlled; removal of infected device leads may be needed", claims: ["CV-RVD-020"] },
    ],
  },
  reasoning: [
    { answer: "Right-sided valves keep low-pressure blood moving one way from the veins to the lungs." },
    { answer: "Usually the right ventricle dilates and pulls the tricuspid valve open; less often the leaflets themselves are diseased or the pulmonary valve is narrowed or leaking." },
    { answer: "Backward flow raises venous pressure and lowers forward output, and the volume load makes the ventricle dilate further." },
    { answer: "Oedema, ascites and fatigue with giant cv waves, a pulsatile liver and a murmur that is louder on inspiration." },
    { answer: "Mitral regurgitation, ventricular septal defect, constrictive pericarditis, left heart failure, liver cirrhosis and nephrotic syndrome as other causes of oedema and ascites." },
    { answer: "Fever with a new murmur, septic pulmonary emboli, exertional syncope in pulmonary stenosis, and rapidly worsening right heart failure." },
    { answer: "Relieve congestion with diuretics, treat what is loading the right heart, and intervene on the valve when it is severe and the ventricle can still recover." },
    { answer: "Structurally abnormal leaflets, injecting drug use, a device lead, carcinoid flushing and diarrhoea, or a history of congenital heart surgery all point to a primary valve problem." },
  ],
  twist: {
    change: "The same murmur and neck signs are found in a 29-year-old who injects heroin and has had fevers, night sweats and pleuritic chest pain for two weeks. The chest X-ray shows several round shadows, some with cavities.",
    consequence: "This is tricuspid valve endocarditis with septic pulmonary emboli. The priority is blood cultures and intravenous antibiotics, not diuretics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pulmonary hypertension leads to tricuspid regurgitation although the valve leaflets are normal.",
      prompt: "Follow the effect of pressure on the ventricle and the valve ring.",
      keyPoints: ["Raised right ventricular afterload", "Ventricle dilates", "Annulus stretches and papillary muscles are displaced", "Leaflets fail to meet; volume load worsens dilatation"],
      model: "High pulmonary pressure increases the load on the right ventricle, which dilates. The tricuspid annulus is part of the ventricle and widens with it, and displaced papillary muscles tether the leaflets, so they cannot close together. The resulting leak adds volume load, which dilates the ventricle further.",
      rule: "Secondary TR is a ventricle problem, not a leaflet problem.",
    },
    q2: {
      kind: "recognition",
      stem: "A patient has a pansystolic murmur. It is loudest at the lower left sternal edge, becomes louder on inspiration, and the JVP shows a large wave with each carotid pulse.",
      prompt: "Which valve lesion is this?",
      keyPoints: ["Pansystolic", "Lower left sternal edge", "Louder on inspiration", "Giant systolic waves in the JVP"],
      model: "Tricuspid regurgitation. Inspiratory accentuation places the murmur on the right side of the heart, and the systolic venous wave is the regurgitant jet reaching the neck.",
      answerLabel: "Tricuspid regurgitation",
      rule: "Right louder on inspiration, left louder on expiration.",
    },
    q3: {
      kind: "investigation",
      stem: "A 65-year-old woman has leg oedema, a raised JVP with prominent systolic waves and a pansystolic murmur at the lower left sternal edge.",
      lead: "Which investigation will best confirm the valve lesion and suggest its cause?",
      options: [
        { text: "Transthoracic echocardiography", why: "Correct. Shows the valve, the jet, the right ventricle and an estimate of pulmonary pressure." },
        { text: "Chest X-ray", why: "May show a large heart but cannot identify the valve lesion.", errorType: "knowledge" },
        { text: "Exercise ECG", why: "Tests for inducible ischaemia, not valve function.", errorType: "application" },
        { text: "Abdominal ultrasound", why: "Shows the congested liver and ascites, which are consequences.", errorType: "sequencing" },
        { text: "Coronary angiography", why: "May be needed before surgery but does not assess the valve.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Echocardiography is the key test for any suspected valve lesion.",
      rule: "Murmur plus symptoms: echo.",
    },
    q4: {
      kind: "management",
      stem: "A man with severe COPD has secondary tricuspid regurgitation with marked oedema and ascites. His left ventricular function is normal.",
      lead: "Which is the most appropriate initial treatment for his symptoms?",
      options: [
        { text: "A loop diuretic, with optimisation of his lung disease", why: "Correct. Relieves congestion and treats the cause of the right ventricular load." },
        { text: "Urgent tricuspid valve replacement", why: "Surgery for isolated secondary TR carries high risk and is not the first step.", errorType: "sequencing" },
        { text: "Balloon valvuloplasty", why: "Treats stenosis, not regurgitation.", errorType: "mechanism" },
        { text: "Intravenous fluids", why: "Would worsen venous congestion.", errorType: "mechanism" },
        { text: "Paracentesis alone", why: "Removes ascites briefly without treating the congestion that causes it.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Secondary TR often improves when the ventricle is offloaded.",
      rule: "Secondary TR: diurese and treat the cause.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 19-year-old with short stature and a webbed neck has an ejection systolic murmur at the upper left sternal edge that is louder on inspiration, preceded by an ejection click. The second heart sound is widely split with a soft pulmonary component.",
      lead: "Which is the most likely lesion?",
      options: [
        { text: "Pulmonary stenosis", why: "Correct. The site, inspiratory increase, click and soft delayed P2 fit, and Noonan syndrome is associated." },
        { text: "Aortic stenosis", why: "Heard at the upper right sternal edge radiating to the carotids, louder on expiration.", errorType: "discrimination" },
        { text: "Tricuspid regurgitation", why: "Pansystolic at the lower left sternal edge, not ejection in character.", errorType: "discrimination" },
        { text: "Atrial septal defect", why: "Gives fixed wide splitting with a normal or loud P2.", errorType: "discrimination" },
        { text: "Mitral regurgitation", why: "Pansystolic at the apex radiating to the axilla.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A narrowed pulmonary valve closes late and quietly, so P2 is delayed and soft.",
      rule: "Upper left edge, louder on inspiration: pulmonary valve.",
    },
  },
  levels: {
    "Pulmonary hypertension or left heart disease": { beginner: "High lung pressure or left heart disease" },
    "Right ventricle and tricuspid annulus dilate": { beginner: "The right pumping chamber and valve ring stretch" },
    "Blood leaks back into the right atrium in systole": { beginner: "Blood leaks backwards with each beat" },
    "Pansystolic murmur louder on inspiration": { beginner: "A whoosh that is louder on breathing in" },
    "Giant cv waves in the JVP, pulsatile liver": { beginner: "A pulsing neck vein and liver" },
    "Leg swelling, abdominal swelling, fatigue": { beginner: "Swollen legs and abdomen, tiredness" },
    "Regurgitant jet and dilated right heart on echocardiography": { beginner: "A heart scan shows the leak" },
    "Worsening right heart failure and atrial fibrillation": { beginner: "The right heart weakens and the rhythm may become irregular" },
    "Congestive liver disease": { beginner: "The congested liver is damaged" },
  },
  enquiry: {
    opening: "For decades the tricuspid valve was largely left alone at surgery, in the belief that the leak would settle once the left heart was fixed.",
    questions: [
      {
        question: "Does secondary tricuspid regurgitation resolve once the left-sided valve disease that caused it is corrected?",
        status: "debated",
        answer: {
          beginner: "Sometimes it improves, but often the stretched valve ring does not shrink back, and the leak can get worse years later.",
          student: "Annular dilatation frequently persists after left-sided surgery, and late TR is associated with worse outcomes and a high-risk reoperation. Many surgeons therefore repair a dilated tricuspid annulus at the first operation even when the leak is only moderate.",
          advanced: "The threshold for concomitant repair, and whether annular size or regurgitation grade should guide it, remain under discussion. Transcatheter tricuspid interventions are being developed for people at high surgical risk; their place in practice is not yet established.",
        },
        discriminate: "Long-term follow-up comparing repair with no repair at the same degree of annular dilatation would show whether early repair prevents late right heart failure.",
        limits: "Much of the evidence is observational, and outcomes depend heavily on right ventricular function at the time of surgery.",
        claims: ["CV-RVD-010"],
      },
    ],
  },
  sources: [S.ng208, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-RVD-010", text: "Anatomy of the tricuspid and pulmonary valves, effects of respiration on right-sided murmurs, secondary tricuspid regurgitation from right ventricular dilatation, primary causes of each right-sided lesion, jugular venous and hepatic signs, systemic venous congestion, congestive liver disease, and the natural history of secondary tricuspid regurgitation after left-sided surgery. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-RVD-001", text: "Consider surgical tricuspid repair at the time of mitral valve surgery when regurgitation is moderate or severe, and at the time of aortic valve surgery when it is severe.", source: "nice-ng208", locator: "Recommendations 1.5.15, 1.5.16", review: "unreviewed" },
    { id: "CV-RVD-020", text: "Echocardiography as the key investigation with further imaging in selected cases; blood cultures and intravenous antibiotics for suspected endocarditis; diuretics and treatment of the underlying cause for secondary tricuspid regurgitation; isolated tricuspid surgery; balloon valvuloplasty for pulmonary stenosis; pulmonary valve replacement after tetralogy repair; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
