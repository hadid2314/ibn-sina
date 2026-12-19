import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pulmonary hypertension. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const pulmonaryHypertension: TopicPage = {
  slug: "pulmonary-hypertension",
  vignette: {
    text:
      "A 41-year-old woman with limited cutaneous systemic sclerosis has become steadily more breathless on stairs over a year and recently felt faint while hurrying for a train. Her lungs are clear. She has a left parasternal heave, a loud second heart sound at the upper left sternal edge, a raised jugular venous pressure and mild ankle oedema. Spirometry is normal but her gas transfer is markedly reduced.",
    question: "Her lungs sound clear and her spirometry is normal, so why is she breathless, and what do the heart signs mean?",
    reveal:
      "Pulmonary arterial hypertension associated with connective tissue disease. The small lung arteries have narrowed, so the right ventricle must generate a high pressure to push blood through them and cannot raise output on exertion. The heave is the labouring right ventricle and the loud second sound is the pulmonary valve closing under high pressure. Echocardiography is the first test; right heart catheterisation in a specialist centre confirms it.",
  },
  summary: {
    beginner:
      "Blood normally flows through the lungs at low pressure. In pulmonary hypertension the pressure in the lung arteries is high, usually because of heart disease, lung disease, old clots or narrowing of the small arteries themselves. The right side of the heart has to work much harder, grows thick, and eventually fails. People notice breathlessness, tiredness, faintness on effort and swollen ankles.",
    student:
      "Pulmonary hypertension (PH) is a raised mean pulmonary artery pressure at rest, confirmed by right heart catheterisation (above 20 mmHg in current definitions). Five groups: 1 pulmonary arterial hypertension (PAH: idiopathic, heritable, drugs, connective tissue disease, HIV, portal hypertension, congenital heart disease); 2 left heart disease (the commonest); 3 lung disease or hypoxia; 4 chronic thromboembolic pulmonary hypertension (CTEPH); 5 unclear or multifactorial. Signs are a loud P2, right ventricular heave, tricuspid regurgitation and right heart failure. Screen with echocardiography; treat the cause; refer suspected PAH and CTEPH to a specialist centre for targeted vasodilators or pulmonary endarterectomy.",
    advanced:
      "Haemodynamics separate pre-capillary PH (normal wedge pressure, raised pulmonary vascular resistance: groups 1, 3 and 4) from post-capillary PH (raised wedge pressure: group 2). The distinction matters because pulmonary vasodilators given in post-capillary PH can increase flow into a stiff left heart and cause pulmonary oedema. Prognosis follows right ventricular function more closely than the pressure itself, and pressure may fall as the ventricle fails.",
  },
  normal: {
    beginner: "The right side of the heart pumps blood through the lungs. The lung arteries are wide and stretchy, so this takes only a gentle push.",
    student:
      "The pulmonary circulation is a low-pressure, low-resistance circuit that carries the whole cardiac output. On exercise, vessels distend and unused vessels are recruited, so pressure rises little as flow increases. Hypoxia constricts pulmonary arterioles to divert blood to better-ventilated lung.",
    advanced: "Pressure equals flow multiplied by resistance plus downstream (left atrial) pressure; each term corresponds to a mechanism of PH.",
  },
  keyPoints: [
    "Left heart disease and chronic lung disease cause most pulmonary hypertension.",
    "Unexplained exertional breathlessness with clear lungs and a loud P2: think PH.",
    "Echocardiography screens; right heart catheterisation confirms and classifies.",
    "Always look for chronic thromboembolic disease because it is potentially curable by surgery.",
    "Exertional syncope and right heart failure are signs of advanced disease.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Left heart disease, lung disease, clots or arteriopathy",
      why: {
        beginner: "Pressure rises because blood backs up from the left heart, because diseased or low-oxygen lungs squeeze their vessels, because old clots block them, or because the small arteries themselves narrow.",
        student: "Raised left atrial pressure transmitted backwards (group 2); hypoxic vasoconstriction and loss of vascular bed (group 3); organised thrombus (group 4); primary disease of small pulmonary arteries (group 1).",
      },
      claims: ["CV-PH-010"],
    },
    {
      id: "pvr",
      kind: "process",
      label: "Pulmonary arteries narrow and stiffen",
      from: [{ id: "cause", verb: "over time causes", type: "causes" }],
      why: {
        beginner: "The walls of the small lung arteries thicken and the channel gets smaller.",
        student: "Vasoconstriction, medial hypertrophy, intimal proliferation and in-situ thrombosis raise pulmonary vascular resistance. In PAH there is too little nitric oxide and prostacyclin and too much endothelin.",
      },
      claims: ["CV-PH-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Pulmonary artery pressure rises",
      from: [{ id: "pvr", verb: "raises resistance, so", type: "causes" }],
      why: "The same flow through a higher resistance needs a higher driving pressure.",
      claims: ["CV-PH-010"],
    },
    {
      id: "rvh",
      kind: "compensation",
      label: "Right ventricle hypertrophies",
      from: [{ id: "pressure", verb: "loads the right ventricle, which", type: "compensates" }],
      predict: "The right ventricle is now thick and pumping against high pressure. What might you feel and hear on the chest?",
      why: {
        beginner: "The right side of the heart builds muscle to cope with the harder work.",
        student: "Hypertrophy maintains output for a time. It gives a left parasternal heave and, with forceful closure of the pulmonary valve, a loud P2.",
      },
      claims: ["CV-PH-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Loud P2, parasternal heave",
      from: [{ id: "rvh", verb: "is detected as", type: "reveals" }],
      why: "High pulmonary pressure slams the pulmonary valve shut. Later a pansystolic murmur of tricuspid regurgitation and an early diastolic murmur of pulmonary regurgitation may appear.",
      claims: ["CV-PH-010"],
    },
    {
      id: "output",
      kind: "symptom",
      label: "Exertional breathlessness, fatigue, syncope",
      from: [{ id: "pressure", verb: "limits the rise in cardiac output, causing", type: "causes" }],
      why: {
        beginner: "The heart cannot push extra blood through the lungs during effort, so the person tires, gets breathless and may faint.",
        student: "Fixed pulmonary resistance caps cardiac output on exercise. Exertional syncope or chest pain (right ventricular ischaemia) signals severe disease.",
      },
      claims: ["CV-PH-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Raised estimated pressure on echocardiography",
      from: [{ id: "pressure", verb: "is estimated by", type: "reveals" }],
      why: "The velocity of the tricuspid regurgitant jet estimates right ventricular systolic pressure; the right heart may be dilated or hypertrophied. ECG may show right axis deviation and right ventricular hypertrophy.",
      claims: ["CV-PH-020"],
    },
    {
      id: "rvf",
      kind: "complication",
      label: "Right heart failure (cor pulmonale)",
      from: [{ id: "rvh", verb: "eventually dilates and fails, giving", type: "risk" }],
      why: {
        beginner: "The overworked right side stretches and weakens. Blood backs up into the veins, swelling the legs and abdomen.",
        student: "Dilatation causes functional tricuspid regurgitation, raised JVP, hepatomegaly, ascites and oedema. Cor pulmonale is right heart failure from lung disease. Arrhythmia and sudden death can follow.",
      },
      claims: ["CV-PH-010"],
    },
  ],
  mindMap: [
    { label: "Group 1: PAH", items: ["Idiopathic", "Heritable", "Connective tissue disease", "Congenital heart disease", "HIV", "Portal hypertension", "Drugs and toxins"] },
    { label: "Group 2: left heart", items: ["Left ventricular failure", "Mitral valve disease", "Aortic valve disease"] },
    { label: "Group 3: lung or hypoxia", items: ["COPD", "Interstitial lung disease", "Obstructive sleep apnoea", "Obesity hypoventilation", "High altitude"] },
    { label: "Group 4", items: ["Chronic thromboembolic pulmonary hypertension"] },
    { label: "Group 5", items: ["Sarcoidosis", "Haematological disorders", "Other multifactorial causes"] },
    { label: "Signs", items: ["Loud P2", "Right ventricular heave", "Raised JVP", "Tricuspid regurgitation", "Peripheral oedema"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual exertional breathlessness", node: "output", presents: ["breathlessness"] },
      { text: "Fatigue and reduced exercise tolerance", node: "output", presents: ["fatigue"] },
      { text: "Faintness or blackout on exertion", node: "output", presents: ["blackouts-and-faints"] },
      { text: "Exertional chest pain", node: "output", presents: ["chest-pain"] },
      { text: "Ankle swelling and abdominal distension", node: "rvf", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    signs: [
      { text: "Loud pulmonary component of the second heart sound", node: "signs" },
      { text: "Left parasternal heave", node: "signs" },
      { text: "Pansystolic murmur of tricuspid regurgitation", node: "rvf", presents: ["heart-murmurs"] },
      { text: "Raised JVP, hepatomegaly, ascites, oedema", node: "rvf" },
      { text: "Signs of the cause: connective tissue disease, chronic lung disease, left heart disease", node: "cause" },
    ],
    labs: [
      { text: "ECG: right axis deviation, right ventricular hypertrophy, right bundle branch block", node: "echo" },
      { text: "Chest X-ray: enlarged pulmonary arteries, enlarged right heart", node: "pressure" },
      { text: "Reduced gas transfer with normal spirometry in pulmonary vascular disease", node: "pvr" },
      { text: "Raised BNP or NT-proBNP", node: "rvf" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ECG, chest X-ray, BNP or NT-proBNP, oxygen saturation",
        shows: {
          beginner: "Clues that the right side of the heart is under strain.",
          student: "Right heart strain and enlarged pulmonary arteries support the suspicion; normal results do not exclude PH.",
        },
        node: "echo",
        claims: ["CV-PH-020"],
      },
      { test: "Transthoracic echocardiography", shows: "Estimates pulmonary artery pressure, shows right ventricular size and function, and detects left heart or valve disease.", node: "echo", claims: ["CV-PH-020"] },
    ],
    confirmatory: [
      { test: "Lung function with gas transfer, high-resolution CT, sleep study if indicated", shows: "Lung disease or hypoxia as the cause.", node: "cause", claims: ["CV-PH-020"] },
      { test: "V/Q scan or CT pulmonary angiography", shows: "Chronic thromboembolic disease. V/Q scanning is the usual screening test for it.", node: "cause", claims: ["CV-PH-020"] },
      { test: "Autoantibodies, HIV test, liver function, thyroid function", shows: "Conditions associated with PAH.", node: "cause", claims: ["CV-PH-020"] },
    ],
    definitive: [
      { test: "Right heart catheterisation in a specialist centre", shows: "Confirms the pressure, measures wedge pressure and resistance to separate pre-capillary from post-capillary PH, and allows vasoreactivity testing in selected PAH.", node: "pressure", claims: ["CV-PH-001", "CV-PH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Decompensated right heart failure: oxygen, careful diuresis, treat triggers such as infection or arrhythmia, early specialist advice", claims: ["CV-PH-020"] },
    ],
    firstLine: [
      { action: "Treat the underlying cause: optimise left heart failure or valve disease, treat lung disease, CPAP for sleep apnoea, long-term oxygen therapy for chronic hypoxaemia", claims: ["CV-PH-020"] },
      { action: "Supportive care: diuretics for fluid overload, vaccination, supervised exercise, contraception advice because pregnancy carries a high risk", claims: ["CV-PH-020"] },
      { action: "Refer suspected PAH or CTEPH to a designated specialist pulmonary hypertension centre", claims: ["CV-PH-001", "CV-PH-020"] },
    ],
    definitive: [
      { action: "PAH, specialist-initiated: endothelin receptor antagonists (for example ambrisentan), phosphodiesterase-5 inhibitors (for example sildenafil), prostacyclin analogues, often in combination; calcium-channel blockers only for the few who respond to vasoreactivity testing", claims: ["CV-PH-001", "CV-PH-020"] },
      { action: "CTEPH: lifelong anticoagulation and assessment for pulmonary endarterectomy; balloon angioplasty or riociguat when surgery is not possible", claims: ["CV-PH-020"] },
    ],
    escalation: [
      { action: "Progressive disease despite treatment: intravenous prostacyclin, referral for lung transplantation, and palliative care alongside", claims: ["CV-PH-020"] },
    ],
  },
  reasoning: [
    { answer: "The lung circulation takes the whole cardiac output at low pressure and low resistance." },
    { answer: "Back pressure from the left heart, hypoxic or destroyed lung vessels, organised clot or a primary arteriopathy raises pulmonary artery pressure." },
    { answer: "The right ventricle hypertrophies, cannot raise output on effort, then dilates and fails." },
    { answer: "Progressive exertional breathlessness and fatigue with clear lungs, a loud P2 and a parasternal heave; later syncope and oedema." },
    { answer: "Left heart failure, chronic lung disease, anaemia, deconditioning, and recurrent acute pulmonary emboli." },
    { answer: "Exertional syncope, chest pain, rapidly worsening breathlessness and signs of right heart failure; pregnancy in a woman with PAH." },
    { answer: "Find the group, treat the cause, support the right ventricle, and use targeted vasodilators or surgery only for the groups shown to benefit." },
    { answer: "A raised wedge pressure points to the left heart and away from pulmonary vasodilators; perfusion defects point to CTEPH and possible surgery." },
  ],
  twist: {
    change: "The same symptoms and signs are found in a 58-year-old man who had a large pulmonary embolus two years ago, and his V/Q scan shows several unmatched perfusion defects.",
    consequence: "This is chronic thromboembolic pulmonary hypertension. He needs lifelong anticoagulation and referral for pulmonary endarterectomy, which can be curative, unlike other forms of pulmonary hypertension.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with severe pulmonary hypertension may faint on exertion.",
      prompt: "What should cardiac output do during exercise, and why can it not?",
      keyPoints: ["Exercise dilates systemic muscle vessels", "Cardiac output must rise to maintain blood pressure", "Fixed high pulmonary resistance caps right ventricular output", "Blood pressure and cerebral perfusion fall"],
      model: "During exercise the vessels in working muscle dilate, and blood pressure is kept up only if cardiac output rises. All of that output must cross the lungs. When pulmonary vascular resistance is high and fixed, the right ventricle cannot increase flow, so left ventricular filling and output stay low, systemic pressure falls and the brain is under-perfused.",
      rule: "Fixed output plus vasodilatation equals syncope.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with severe COPD and chronic hypoxaemia has ankle oedema, a raised JVP, a parasternal heave and a loud P2. His left ventricular function on echocardiography is normal.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Chronic lung disease with hypoxia", "Signs of pulmonary hypertension", "Right heart failure", "Normal left ventricle"],
      model: "Cor pulmonale: right heart failure caused by pulmonary hypertension from chronic lung disease and hypoxic vasoconstriction (group 3).",
      answerLabel: "Cor pulmonale",
      rule: "Lung disease plus right heart failure: cor pulmonale.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old woman with systemic sclerosis has exertional breathlessness, clear lungs and a loud P2.",
      lead: "Which is the most appropriate first investigation for suspected pulmonary hypertension?",
      options: [
        { text: "Transthoracic echocardiography", why: "Correct. The non-invasive screening test that estimates pulmonary pressure and assesses the right heart." },
        { text: "Right heart catheterisation", why: "Confirms the diagnosis but follows echocardiography.", errorType: "sequencing" },
        { text: "Coronary angiography", why: "Looks at coronary arteries, not pulmonary pressure.", errorType: "knowledge" },
        { text: "Peak expiratory flow diary", why: "Tests for variable airflow obstruction, which the history does not suggest.", errorType: "reading" },
        { text: "D-dimer", why: "For suspected acute thromboembolism with low probability, not chronic progressive breathlessness.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Echocardiography screens; catheterisation confirms and classifies.",
      rule: "Suspect PH: echo first.",
    },
    q4: {
      kind: "management",
      stem: "A woman is found to have pulmonary hypertension due to severe mitral stenosis. Her wedge pressure is high.",
      lead: "Which is the most appropriate approach to her pulmonary hypertension?",
      options: [
        { text: "Treat the mitral valve disease", why: "Correct. Post-capillary PH is managed by treating the left heart cause." },
        { text: "Start sildenafil", why: "Pulmonary vasodilators can increase flow into an obstructed left heart and cause pulmonary oedema.", errorType: "mechanism" },
        { text: "Start an endothelin receptor antagonist", why: "Targeted PAH therapy is not used for left heart disease.", errorType: "application" },
        { text: "Pulmonary endarterectomy", why: "This is the operation for chronic thromboembolic disease.", errorType: "discrimination" },
        { text: "High-dose calcium-channel blocker", why: "Only for the small group of PAH patients with a positive vasoreactivity test.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Group 2 PH is back pressure; lowering left atrial pressure treats it.",
      rule: "High wedge: fix the left heart.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient with pulmonary hypertension has normal left heart function, normal lung function apart from low gas transfer, a normal high-resolution CT and multiple unmatched perfusion defects on V/Q scan.",
      lead: "Which group of pulmonary hypertension is most likely?",
      options: [
        { text: "Chronic thromboembolic pulmonary hypertension", why: "Correct. Unmatched perfusion defects indicate obstructed arteries with ventilated lung." },
        { text: "Idiopathic pulmonary arterial hypertension", why: "The V/Q scan is typically normal or shows patchy, non-segmental changes.", errorType: "discrimination" },
        { text: "Pulmonary hypertension due to left heart disease", why: "Left heart function is normal.", errorType: "reading" },
        { text: "Pulmonary hypertension due to lung disease", why: "Spirometry and CT are normal.", errorType: "reading" },
        { text: "Pulmonary hypertension due to sarcoidosis", why: "Would usually show parenchymal or nodal disease on CT.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A normal V/Q scan effectively excludes CTEPH; segmental mismatched defects suggest it.",
      rule: "Every PH work-up asks: is this old clot?",
    },
  },
  levels: {
    "Left heart disease, lung disease, clots or arteriopathy": { beginner: "Heart disease, lung disease, old clots or narrowed lung arteries" },
    "Pulmonary arteries narrow and stiffen": { beginner: "The lung arteries narrow" },
    "Pulmonary artery pressure rises": { beginner: "Pressure in the lung arteries goes up" },
    "Right ventricle hypertrophies": { beginner: "The right side of the heart thickens" },
    "Loud P2, parasternal heave": { beginner: "A loud heart sound and a lifting chest wall" },
    "Exertional breathlessness, fatigue, syncope": { beginner: "Breathless, tired or faint on effort" },
    "Raised estimated pressure on echocardiography": { beginner: "A heart scan shows high lung pressure" },
    "Right heart failure (cor pulmonale)": { beginner: "The right side of the heart fails" },
  },
  enquiry: {
    opening: "Constricting vessels in a poorly ventilated patch of lung is useful. Constricting them everywhere is not.",
    questions: [
      {
        question: "Why do lung arteries constrict when oxygen is low, when arteries elsewhere in the body dilate?",
        status: "established",
        answer: {
          beginner: "In the lungs it makes sense to send blood away from parts that are not getting air. So lung vessels close down where oxygen is low, which is the opposite of vessels in muscle.",
          student: "Hypoxic pulmonary vasoconstriction diverts blood from poorly ventilated alveoli to better ones and so preserves ventilation-perfusion matching. When hypoxia is global, as in COPD or at altitude, constriction is generalised and pulmonary artery pressure rises; chronic hypoxia then causes structural remodelling.",
          advanced: "The response is intrinsic to pulmonary arterial smooth muscle and involves oxygen-sensitive ion channels and calcium entry; the precise oxygen sensor is still debated. Remodelling explains why long-standing hypoxic PH is only partly reversed by oxygen.",
        },
        discriminate: "PH that falls promptly with oxygen is mainly vasoconstriction; PH that persists reflects structural change.",
        limits: "The identity of the cellular oxygen sensor is not settled.",
        claims: ["CV-PH-010"],
      },
    ],
  },
  sources: [S.bsrSsc2024, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-PH-010", text: "The low-pressure pulmonary circulation, the five clinical groups, vascular remodelling and mediator imbalance in PAH, hypoxic pulmonary vasoconstriction, pre-capillary versus post-capillary haemodynamics, right ventricular hypertrophy and failure, clinical signs, and the mechanism of exertional syncope. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-PH-001", text: "BSR 2024 systemic sclerosis (executive summary): use classification criteria, skin and autoantibody subsets to stratify risk, and nailfold capillaroscopy at first assessment. Consider mycophenolate (or methotrexate) for early diffuse skin disease, with specialist-centre assessment. Screen everyone for ILD with baseline HRCT and lung function (repeat lung function every 3 to 6 months in the first years); mycophenolate first line for SSc-ILD, nintedanib for progressive fibrosis. Screen annually for pulmonary arterial hypertension (lung function, echocardiography, NT-proBNP, DETECT tool) and for primary heart involvement (ECG, echo, troponin, NT-proBNP); PAH is confirmed by right heart catheterisation and treated through a designated pulmonary hypertension centre (PDE5 inhibitors, endothelin receptor antagonists, prostanoids, selexipag, riociguat; never riociguat with a PDE5 inhibitor; no warfarin). New digital necrosis or critical ischaemia is an emergency (assess within 48 hours); sildenafil or tadalafil first line for digital ulcers, IV prostanoids considered. For Raynaud consider calcium channel blockers, then PDE5 inhibitors or IV prostanoids. Reflux: PPI or H2 blocker, prokinetics. Renal crisis: start or continue an ACE inhibitor and titrate to maximum, add other antihypertensives as needed; minimise glucocorticoids in adults because of renal crisis risk.", source: "bsr-ssc-2024", locator: "Executive summary, sections I to III", review: "unreviewed" },
    { id: "CV-PH-020", text: "Haemodynamic definition by right heart catheterisation; echocardiography as the screening test; tests to find the cause including V/Q scanning for chronic thromboembolic disease; treating the underlying cause, oxygen and diuretics; referral of PAH and CTEPH to specialist centres; targeted PAH therapies and vasoreactivity testing; anticoagulation and pulmonary endarterectomy for CTEPH; transplantation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
