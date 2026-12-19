import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Aortic valve disease: aortic stenosis and aortic regurgitation. Teaching draft, not clinically reviewed.
 * No guideline was read for this page; investigation and management are flagged unchecked.
 */
export const aorticValveDisease: TopicPage = {
  slug: "aortic-valve-disease",
  vignette: {
    text:
      "A 79-year-old woman blacked out briefly while hurrying up a hill to church. For six months she has been more breathless on stairs and has had a tight chest when she rushes. Her pulse is regular but slow to rise, and blood pressure is 108/84 mmHg. There is a harsh systolic murmur at the upper right sternal edge that is heard in the neck, and the second heart sound is quiet.",
    question: "Why did she lose consciousness on exertion and not at rest?",
    reveal:
      "Severe aortic stenosis. The stiff, calcified valve fixes the amount of blood the heart can eject. On the hill her muscles' vessels dilated but her output could not rise, so blood pressure fell and the brain was briefly underperfused. Exertional syncope, angina and breathlessness are the three symptoms that mark the point at which the outlook worsens, and she needs echocardiography and prompt referral for valve replacement.",
  },
  summary: {
    beginner:
      "The aortic valve is the door between the heart's main pump and the body's main artery. It can become stiff and narrow, so the heart strains to push blood through, or leaky, so blood falls back after each beat. Both are heard as a murmur. People may be well for years, then develop breathlessness, chest tightness or blackouts. A worn-out valve is treated by replacing it.",
    student:
      "Aortic stenosis (AS): usually age-related calcification, earlier with a bicuspid valve. Pressure overload causes concentric left ventricular (LV) hypertrophy. Symptoms are exertional breathlessness, angina and syncope. Signs: slow-rising pulse, narrow pulse pressure, ejection systolic murmur radiating to the carotids, soft second heart sound. Aortic regurgitation (AR): valve disease (bicuspid, endocarditis, rheumatic) or root dilatation (Marfan syndrome, dissection, hypertension). Volume overload dilates the LV. Signs: collapsing pulse, wide pulse pressure, early diastolic murmur at the left sternal edge, displaced apex. Echocardiography confirms and grades both. Symptomatic severe disease, or falling LV function, is the indication for valve replacement, surgical or transcatheter (TAVI).",
    advanced:
      "In AS the murmur softens as the ventricle fails, so loudness does not track severity; low-flow, low-gradient stenosis needs careful echocardiographic assessment. Hypertrophy keeps wall stress normal at the cost of diastolic stiffness and subendocardial ischaemia even with normal coronary arteries. Chronic AR is tolerated for years because the dilated ventricle accommodates the regurgitant volume; acute AR into a non-dilated ventricle causes pulmonary oedema with few of the classic peripheral signs.",
  },
  normal: {
    beginner: "The aortic valve has three thin flaps. They open wide when the heart squeezes and seal shut when it relaxes, so blood moves one way only.",
    student:
      "The normal valve offers negligible resistance in systole, so LV and aortic systolic pressures are equal. In diastole it closes, holding aortic diastolic pressure, which drives coronary perfusion.",
    advanced: "The normal valve area is about 3 to 4 square centimetres; a gradient appears only once the area is substantially reduced.",
  },
  keyPoints: [
    "Aortic stenosis: ejection systolic murmur to the carotids, slow-rising pulse, soft second heart sound.",
    "Exertional syncope, angina or breathlessness in aortic stenosis mean refer for valve replacement.",
    "Aortic regurgitation: early diastolic murmur, collapsing pulse, wide pulse pressure.",
    "Echocardiography confirms the lesion, grades it and measures left ventricular function.",
    "Acute aortic regurgitation (endocarditis, dissection) is a surgical emergency.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Calcification, bicuspid valve, rheumatic disease, endocarditis or root dilatation",
      why: {
        beginner: "The valve wears and stiffens with age, is damaged by infection, or is stretched apart when the artery widens.",
        student: "Calcific degeneration and bicuspid valves cause most stenosis. Regurgitation follows leaflet damage or dilatation of the aortic root.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "stenosis",
      kind: "process",
      label: "Stenosis: narrowed valve, pressure overload",
      from: [{ id: "cause", verb: "stiffen the leaflets, causing", type: "causes" }],
      why: {
        beginner: "The valve opens only a little, so the heart must generate much more pressure to push blood through.",
        student: "A systolic gradient develops between the LV and aorta. Severe stenosis is usually taken as a valve area below 1 square centimetre, a mean gradient above 40 mmHg or a peak velocity above 4 metres per second.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "lvh",
      kind: "compensation",
      label: "Concentric left ventricular hypertrophy",
      from: [{ id: "stenosis", verb: "is compensated by", type: "compensates" }],
      why: {
        beginner: "The heart muscle thickens to cope, like any muscle that works harder. A thick wall is stiff and needs more oxygen.",
        student: "Hypertrophy normalises wall stress and preserves output for years, but the stiff ventricle fills poorly and its oxygen demand outstrips supply.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Exertional breathlessness, angina and syncope",
      from: [
        { id: "stenosis", verb: "fixes cardiac output, causing", type: "causes" },
        { id: "lvh", verb: "raises filling pressure and oxygen demand, causing", type: "causes" },
      ],
      predict: "On exercise the vessels in muscle dilate. What happens to blood pressure if cardiac output cannot rise?",
      why: {
        beginner: "The heart cannot pump more when the body asks for it, so effort brings breathlessness, chest tightness or a faint.",
        student: "Breathlessness from raised filling pressure, angina from demand exceeding subendocardial supply, syncope from a fixed output with exertional vasodilatation or from arrhythmia.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "assigns",
      kind: "sign",
      label: "Ejection systolic murmur, slow-rising pulse",
      from: [{ id: "stenosis", verb: "produces", type: "reveals" }],
      why: {
        beginner: "Blood squeezing through the narrow valve makes a harsh noise, and the pulse rises slowly because blood leaves the heart slowly.",
        student: "Crescendo-decrescendo murmur at the right second intercostal space radiating to the carotids; soft or absent second sound, narrow pulse pressure and a heaving undisplaced apex.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "regurg",
      kind: "process",
      label: "Regurgitation: diastolic backflow, volume overload",
      from: [{ id: "cause", verb: "stop the leaflets sealing, causing", type: "causes" }],
      why: {
        beginner: "The valve does not close, so some of the blood just pumped out falls back in. The heart has to pump that blood twice.",
        student: "The LV receives the regurgitant volume plus normal filling and dilates (eccentric hypertrophy). Stroke volume is large and diastolic pressure low.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "arsigns",
      kind: "sign",
      label: "Early diastolic murmur, collapsing pulse, wide pulse pressure",
      from: [{ id: "regurg", verb: "produces", type: "reveals" }],
      why: {
        beginner: "A soft blowing noise is heard as blood leaks back, and the pulse is strong then falls away quickly.",
        student: "A high-pitched decrescendo murmur at the left sternal edge, best heard sitting forward in expiration. A large stroke volume with rapid diastolic run-off gives the collapsing pulse and a displaced, thrusting apex.",
      },
      claims: ["CV-AV-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Echocardiography: gradient, valve area or regurgitant jet",
      from: [
        { id: "stenosis", verb: "is graded by", type: "reveals" },
        { id: "regurg", verb: "is graded by", type: "reveals" },
      ],
      why: {
        beginner: "An ultrasound scan of the heart shows how well the valve opens and closes and how the pump is coping.",
        student: "Doppler measures velocity and gradient and estimates valve area; it shows the regurgitant jet, LV size and ejection fraction, and the aortic root. The ECG may show LV hypertrophy.",
      },
      claims: ["CV-AV-020"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Left ventricular failure, arrhythmia and sudden death",
      from: [
        { id: "lvh", verb: "eventually fails, leading to", type: "risk" },
        { id: "regurg", verb: "eventually leads to", type: "risk" },
      ],
      why: {
        beginner: "After years of strain the pump weakens. Fluid backs up into the lungs and dangerous rhythms can occur.",
        student: "Once symptoms or systolic dysfunction appear, prognosis without valve replacement is poor. Infective endocarditis and heart block from calcium extending into the conduction system are further risks.",
      },
      claims: ["CV-AV-010"],
    },
  ],
  mindMap: [
    { label: "Causes of stenosis", items: ["Age-related calcification", "Bicuspid aortic valve", "Rheumatic heart disease"] },
    { label: "Causes of regurgitation", items: ["Bicuspid aortic valve", "Infective endocarditis", "Rheumatic heart disease", "Marfan syndrome", "Aortic dissection", "Hypertension"] },
    { label: "Stenosis signs", items: ["Slow-rising pulse", "Narrow pulse pressure", "Ejection systolic murmur", "Soft second heart sound", "Heaving apex"] },
    { label: "Regurgitation signs", items: ["Collapsing pulse", "Wide pulse pressure", "Early diastolic murmur", "Displaced apex"] },
    { label: "Treatment", items: ["Surveillance echocardiography", "Surgical valve replacement", "Transcatheter valve implantation", "Treat heart failure and hypertension"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness on exertion, later orthopnoea", node: "symptoms", presents: ["breathlessness"] },
      { text: "Exertional chest tightness", node: "symptoms", presents: ["chest-pain"] },
      { text: "Exertional dizziness or syncope", node: "symptoms", presents: ["blackouts-and-faints", "dizziness"], claims: ["CV-AV-010"] },
      { text: "No symptoms: murmur found on examination", node: "assigns", presents: ["heart-murmurs"] },
      { text: "Awareness of a forceful heartbeat in regurgitation", node: "regurg", presents: ["palpitations"] },
    ],
    signs: [
      { text: "Ejection systolic murmur radiating to the carotids, soft second heart sound", node: "assigns", presents: ["heart-murmurs"] },
      { text: "Slow-rising pulse and narrow pulse pressure", node: "assigns" },
      { text: "Early diastolic murmur at the left sternal edge, louder sitting forward in expiration", node: "arsigns", presents: ["heart-murmurs"] },
      { text: "Collapsing pulse, wide pulse pressure, displaced apex", node: "arsigns" },
      { text: "Basal crackles and ankle swelling when the ventricle fails", node: "failure", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "ECG: left ventricular hypertrophy; conduction delay in calcific stenosis", node: "lvh" },
      { text: "Chest radiograph: valve calcification, or cardiomegaly in regurgitation", node: "regurg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ECG and chest radiograph",
        shows: {
          beginner: "A heart tracing may show a thick heart muscle; the X-ray may show a big heart or fluid on the lungs.",
          student: "LV hypertrophy with strain, left bundle branch block or atrioventricular block; cardiomegaly and pulmonary congestion. Neither confirms nor grades the valve lesion.",
        },
        node: "lvh",
        claims: ["CV-AV-020"],
      },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Confirms the lesion and its cause, grades severity, and measures LV size, ejection fraction and aortic root dimensions. Repeated with clinical review every 6 to 12 months in symptomless severe disease, and every 3 to 5 years can be considered for mild stenosis.", node: "echo", claims: ["CV-AV-001", "CV-AV-020"] },
    ],
    definitive: [
      { test: "Assessment before intervention: coronary angiography or CT, and CT of the aortic root and access vessels if transcatheter implantation is planned", shows: "Coexisting coronary disease and the anatomy that decides between surgery and a transcatheter approach.", node: "stenosis", claims: ["CV-AV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute severe aortic regurgitation with pulmonary oedema or shock: resuscitate and refer for emergency surgery; treat the cause (endocarditis, dissection)", claims: ["CV-AV-020"] },
      { action: "Systolic murmur with exertional syncope: urgent (within 2 weeks) specialist assessment including echocardiography; consider the same for angina or breathlessness on minimal exertion or at rest", claims: ["CV-AV-001"] },
    ],
    firstLine: [
      { action: "Refer anyone with moderate or severe disease, or a bicuspid valve of any severity, to a specialist. Symptomless severe disease not yet needing intervention: review with echocardiography every 6 to 12 months; ask at each visit about breathlessness, chest pain and syncope", claims: ["CV-AV-001", "CV-AV-020"] },
      { action: "Treat hypertension and cardiovascular risk; in regurgitation, vasodilators such as ACE inhibitors treat hypertension or heart failure. No medicine slows calcific stenosis", claims: ["CV-AV-020"] },
    ],
    definitive: [
      { action: "Severe aortic stenosis with symptoms: offer intervention. Surgery is first line at low or intermediate surgical risk; TAVI (transcatheter aortic valve implantation) for non-bicuspid severe stenosis at high surgical risk or when surgery is unsuitable. Without symptoms, consider intervention if peak jet velocity is above 5 m/s, valve area below 0.6 cm², ejection fraction below 55%, BNP or NT-proBNP above twice normal, or symptoms appear on exercise testing", claims: ["CV-AV-001"] },
      { action: "Severe chronic aortic regurgitation with symptoms, or without symptoms but ejection fraction below 55% or end-systolic diameter above 50 mm (index above 24 mm/m²): surgical valve replacement or repair, with root replacement if the aorta is dilated", claims: ["CV-AV-001", "CV-AV-020"] },
    ],
    escalation: [
      { action: "After valve replacement: lifelong warfarin for a mechanical valve; no anticoagulation after a surgical biological valve unless there is another reason; consider aspirin (clopidogrel if not tolerated) after TAVI; follow-up for prosthetic valve function and endocarditis", claims: ["CV-AV-001", "CV-AV-020"] },
      { action: "Where intervention is not possible: heart failure treatment with careful use of diuretics and vasodilators, and palliative care planning", claims: ["CV-AV-020"] },
    ],
  },
  reasoning: [
    { answer: "The aortic valve opens fully in systole and seals in diastole, giving one-way flow from the left ventricle to the aorta." },
    { answer: "It either fails to open (stenosis, pressure overload) or fails to close (regurgitation, volume overload)." },
    { answer: "The ventricle thickens or dilates to compensate, then fails; output cannot rise on exertion and filling pressures climb." },
    { answer: "A murmur found by chance, or exertional breathlessness, angina and syncope; systolic murmur with a slow pulse, or diastolic murmur with a collapsing pulse." },
    { answer: "Aortic sclerosis, hypertrophic cardiomyopathy, mitral regurgitation, pulmonary stenosis; for the symptoms, coronary disease and arrhythmia." },
    { answer: "Syncope, heart failure or angina with a stenotic murmur, and any acute regurgitation, need urgent specialist assessment." },
    { answer: "Watch symptomless disease with echocardiography, and replace the valve once symptoms appear or the ventricle starts to fail." },
    { answer: "Symptoms, a falling ejection fraction or a dilating ventricle or root trigger intervention; age, frailty and anatomy decide surgery or a transcatheter valve." },
  ],
  twist: {
    change: "The same woman has the same murmur but no symptoms at all, good exercise capacity, and an echocardiogram showing moderate stenosis with a normal ejection fraction.",
    consequence: "Intervention is not indicated yet. She is followed with regular review and echocardiography and told to report breathlessness, chest pain or dizziness on exertion, because the plan changes when symptoms begin.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with severe aortic stenosis and normal coronary arteries can have angina.",
      prompt: "Think about demand and supply in a hypertrophied ventricle.",
      keyPoints: ["Pressure overload causes hypertrophy", "Thick muscle and high wall pressure raise oxygen demand", "High LV diastolic pressure and short diastole reduce subendocardial perfusion", "Demand exceeds supply on exertion"],
      model: "The hypertrophied ventricle generating high systolic pressure needs more oxygen. Coronary filling happens in diastole and depends on aortic diastolic pressure minus LV diastolic pressure; the stiff ventricle has a raised diastolic pressure and compresses its own subendocardial vessels. On exertion demand outstrips supply and angina results without any coronary narrowing.",
      rule: "Thick muscle, squeezed supply.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old man who injects drugs has fever for two weeks, then sudden severe breathlessness. He has a short early diastolic murmur, a pulse of 124 and widespread lung crackles. The pulse pressure is not wide.",
      prompt: "What has happened to his heart?",
      keyPoints: ["Infective endocarditis destroying the aortic valve", "Acute regurgitation into a ventricle that has not dilated", "Pulmonary oedema without the chronic peripheral signs", "Emergency surgical referral"],
      model: "Acute severe aortic regurgitation from infective endocarditis. The ventricle has had no time to dilate, so its diastolic pressure rises sharply and causes pulmonary oedema; the murmur is short and the classic collapsing pulse may be absent. He needs blood cultures, antibiotics, urgent echocardiography and emergency surgical review.",
      answerLabel: "Acute aortic regurgitation from endocarditis",
      rule: "Acute regurgitation looks like pulmonary oedema, not like the textbook signs.",
    },
    q3: {
      kind: "investigation",
      stem: "A 72-year-old man has an ejection systolic murmur radiating to the carotids and exertional chest tightness.",
      lead: "Which investigation is most appropriate to confirm the cause of the murmur?",
      options: [
        { text: "Transthoracic echocardiography", why: "Correct. It confirms and grades valve disease and assesses the ventricle." },
        { text: "Exercise ECG", why: "Exercise testing is avoided in symptomatic severe aortic stenosis.", errorType: "application" },
        { text: "Chest radiograph", why: "May show calcification but cannot grade the valve.", errorType: "knowledge" },
        { text: "24-hour ECG monitoring", why: "Looks for arrhythmia, not valve disease.", errorType: "discrimination" },
        { text: "Coronary angiography first", why: "Done when planning intervention, after the valve lesion is defined.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A symptomatic murmur needs echocardiography before anything else.",
      rule: "Murmur plus symptoms: echo.",
    },
    q4: {
      kind: "management",
      stem: "An 82-year-old woman has severe calcific aortic stenosis with exertional syncope. She is frail and judged high risk for open heart surgery.",
      lead: "Which is the most appropriate definitive treatment?",
      options: [
        { text: "Transcatheter aortic valve implantation", why: "Correct. A valve delivered by catheter suits people at high surgical risk." },
        { text: "A statin to slow calcification", why: "Statins do not slow progression of aortic stenosis.", errorType: "knowledge" },
        { text: "Glyceryl trinitrate before exertion", why: "Vasodilatation with a fixed output can cause collapse.", errorType: "mechanism" },
        { text: "Echocardiography in one year", why: "Symptomatic severe stenosis needs intervention, not surveillance.", errorType: "sequencing" },
        { text: "Balloon valvuloplasty as lasting treatment", why: "Restenosis is rapid in calcific disease; it is at most a bridge.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Symptoms in severe stenosis are the indication to replace the valve; the route depends on risk and anatomy.",
      rule: "Symptomatic severe stenosis: replace the valve.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old man has a blood pressure of 164/52 mmHg, a bounding pulse that falls away quickly, and a murmur.",
      lead: "Which murmur is most likely?",
      options: [
        { text: "Early diastolic murmur at the left sternal edge", why: "Correct. A wide pulse pressure and collapsing pulse indicate aortic regurgitation." },
        { text: "Ejection systolic murmur radiating to the carotids", why: "Aortic stenosis gives a narrow pulse pressure and slow-rising pulse.", errorType: "discrimination" },
        { text: "Pansystolic murmur radiating to the axilla", why: "Mitral regurgitation does not widen the pulse pressure.", errorType: "discrimination" },
        { text: "Mid-diastolic rumble at the apex", why: "Mitral stenosis; pulse volume is small.", errorType: "knowledge" },
        { text: "Continuous murmur below the left clavicle", why: "A patent ductus can widen pulse pressure but is far less likely in this adult.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The pulse tells you the lesion before the stethoscope does.",
      rule: "Collapsing pulse: aortic regurgitation.",
    },
  },
  levels: {
    "Calcification, bicuspid valve, rheumatic disease, endocarditis or root dilatation": { beginner: "Wear, a two-flap valve, infection or a stretched artery" },
    "Stenosis: narrowed valve, pressure overload": { beginner: "The valve is stiff and narrow" },
    "Concentric left ventricular hypertrophy": { beginner: "The heart muscle thickens" },
    "Exertional breathlessness, angina and syncope": { beginner: "Breathless, tight chest or faint on effort" },
    "Ejection systolic murmur, slow-rising pulse": { beginner: "A harsh murmur and a slow pulse" },
    "Regurgitation: diastolic backflow, volume overload": { beginner: "The valve leaks backwards" },
    "Early diastolic murmur, collapsing pulse, wide pulse pressure": { beginner: "A blowing murmur and a bounding pulse" },
    "Echocardiography: gradient, valve area or regurgitant jet": { beginner: "A heart scan shows the faulty valve" },
    "Left ventricular failure, arrhythmia and sudden death": { beginner: "The pump weakens; rhythm can fail" },
  },
  enquiry: {
    opening: "A calcified aortic valve looks under the microscope rather like an atherosclerotic artery, so lowering cholesterol ought to slow it. It does not.",
    questions: [
      {
        question: "Why do statins not slow aortic stenosis when its early lesion resembles atherosclerosis?",
        status: "emerging",
        answer: {
          beginner: "The valve seems to start stiffening for the same reasons arteries fur up, but later it turns to bone-like material by a different process that cholesterol tablets do not touch.",
          student: "Early leaflet lesions show lipid and inflammation, and the risk factors overlap with atherosclerosis. Randomised trials of statins in established stenosis did not slow progression. The leading explanation is that once calcification begins it is driven by valve cells behaving like bone-forming cells, and calcium itself increases mechanical stress and further calcification.",
          advanced: "The two-phase model, an initiation phase resembling atherosclerosis and a propagation phase of self-perpetuating osteogenic calcification, fits the trial results, since participants already had calcified valves. Lipoprotein(a) and pathways of mineralisation are being studied as targets, and whether treatment before calcification would work is untested.",
        },
        discriminate: "A treatment that lowered a proposed driver in people with early, non-calcified valve thickening and reduced later stenosis would support the two-phase model.",
        limits: "Such a trial would need many years and very large numbers; at present valve replacement is the only treatment that changes outcome.",
        claims: ["CV-AV-010"],
      },
    ],
  },
  sources: [S.ng208, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-AV-010", text: "Causes of aortic stenosis and regurgitation, pressure and volume overload, concentric and eccentric hypertrophy, the mechanisms of angina, syncope and breathlessness, physical signs of both lesions, echocardiographic criteria for severe stenosis, the difference between acute and chronic regurgitation, and the failure of statins to slow stenosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-AV-001", text: "Echocardiography referral and urgent (2 week) specialist assessment criteria; specialist referral for moderate or severe disease or any bicuspid valve; intervention for symptomatic severe disease; intervention criteria in asymptomatic severe aortic stenosis and regurgitation; surgery first line at low or intermediate risk, TAVI at high risk; review every 6 to 12 months in asymptomatic severe disease and 3 to 5 yearly echo for mild stenosis; no anticoagulation after biological valves without another reason; aspirin or clopidogrel after TAVI.", source: "nice-ng208", locator: "Recommendations 1.1.2 to 1.1.5, 1.3.1 to 1.3.6, 1.4.1, 1.4.2, 1.5.3, 1.5.4, 1.7.1, 1.7.2", review: "unreviewed" },
    { id: "CV-AV-020", text: "Pre-intervention coronary and CT assessment; emergency surgery for acute severe aortic regurgitation; blood pressure treatment and vasodilators in regurgitation; root replacement for a dilated aorta; warfarin for mechanical valves; palliative heart failure care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
