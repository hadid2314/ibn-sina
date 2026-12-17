import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ischaemic heart disease, centred on stable angina. Teaching draft, not clinically reviewed.
 * NICE CG126 read in full 2026-12-17. Diagnosis (NICE CG95) was not read, so the diagnostic pathway is
 * flagged textbook teaching. Acute coronary syndromes have their own page.
 */
export const ischaemicHeartDisease: TopicPage = {
  slug: "ischaemic-heart-disease",
  vignette: {
    text:
      "A 63-year-old man who smokes describes a tight, heavy feeling across his chest when he walks uphill to the bus stop. It eases within a few minutes of standing still and never comes at rest. It is worse on cold mornings. His resting ECG is normal.",
    question: "Why does the discomfort come only with effort, and why does rest relieve it?",
    reveal:
      "Stable angina. A fixed narrowing in a coronary artery lets enough blood through at rest but cannot increase flow when the heart works harder, so the muscle beyond it runs short of oxygen. Stopping lowers heart rate and demand, and the pain settles. Offer a short-acting nitrate for episodes, a beta-blocker or calcium-channel blocker to prevent them, and treatment to prevent heart attack and stroke.",
  },
  summary: {
    beginner:
      "The heart muscle has its own arteries. When fatty patches narrow them, the muscle cannot get extra blood during effort and complains with a tight chest pain called angina. Rest or a spray under the tongue relieves it. Treatment eases the pain and lowers the chance of a heart attack.",
    student:
      "Stable angina: constricting chest discomfort brought on by exertion and relieved by rest or glyceryl trinitrate (GTN) within minutes. Offer a short-acting nitrate; first-line anti-anginal is a beta-blocker or a calcium-channel blocker; if uncontrolled, switch or combine (with a dihydropyridine). Other agents (long-acting nitrate, ivabradine, nicorandil, ranolazine) if these are not tolerated or contraindicated. Secondary prevention: consider aspirin 75 mg daily, offer a statin, treat hypertension, consider an ACE inhibitor in diabetes. Angiography and revascularisation (PCI or CABG) if symptoms are not controlled on optimal medical treatment.",
    advanced:
      "Ischaemia reflects supply-demand mismatch: coronary flow reserve is exhausted once an epicardial stenosis exceeds the capacity of arteriolar dilatation to compensate, and the subendocardium fails first because it is perfused in diastole against the highest wall stress. In stable disease revascularisation chiefly relieves symptoms; a survival advantage of CABG is confined to subgroups such as left main stem or proximal three-vessel disease.",
  },
  normal: {
    beginner: "The coronary arteries feed the heart muscle. During exercise they widen so that several times more blood can flow.",
    student:
      "Myocardial oxygen extraction is near maximal at rest, so extra demand is met only by more flow. Coronary flow occurs mainly in diastole and is matched to demand by arteriolar dilatation.",
    advanced: "Demand tracks heart rate, wall tension and contractility; supply depends on diastolic time, perfusion pressure and resistance.",
  },
  keyPoints: [
    "Exertional chest tightness relieved by rest within minutes: stable angina.",
    "Short-acting nitrate for episodes; repeat after 5 minutes, call an ambulance if pain persists 5 minutes after the second dose.",
    "First line: a beta-blocker or a calcium-channel blocker.",
    "Combine a beta-blocker only with a dihydropyridine calcium-channel blocker.",
    "Pain at rest or rapidly worsening: think acute coronary syndrome.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Smoking, lipids, hypertension, diabetes, age",
      why: {
        beginner: "These damage the artery lining over many years.",
        student: "Endothelial injury and LDL entry into the intima; family history and male sex add risk.",
      },
      claims: ["CV-IHD-010"],
    },
    {
      id: "plaque",
      kind: "process",
      label: "Atherosclerotic plaque narrows a coronary artery",
      from: [{ id: "risk", verb: "over years build", type: "causes" }],
      why: {
        beginner: "A fatty patch grows in the artery wall and narrows the channel.",
        student: "Lipid core, foam cells and a fibrous cap; a stable plaque has a thick cap and a fixed stenosis.",
      },
      claims: ["CV-IHD-010"],
    },
    {
      id: "reserve",
      kind: "process",
      label: "Flow cannot rise with demand",
      from: [{ id: "plaque", verb: "uses up the reserve, so", type: "causes" }],
      predict: "The artery supplies enough at rest. What happens when heart rate doubles?",
      why: {
        beginner: "At rest enough blood gets past. During effort the heart needs more and the narrowing will not let it through.",
        student: "Downstream arterioles are already dilated at rest to compensate, so there is no reserve for exercise.",
      },
      claims: ["CV-IHD-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Myocardial ischaemia on exertion",
      from: [{ id: "reserve", verb: "during effort causes", type: "causes" }],
      why: "Oxygen demand exceeds supply; the subendocardium is affected first. Reversible when demand falls.",
      claims: ["CV-IHD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Exertional chest tightness",
      from: [{ id: "ischaemia", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A tight or heavy feeling in the chest, sometimes in the arm, jaw or neck, brought on by effort, cold, stress or a heavy meal.",
        student: "Provoked by exertion, emotional stress, cold or a heavy meal; relieved by rest or GTN.",
      },
      claims: ["CV-IHD-001"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "Normal resting ECG, ischaemia on testing",
      from: [{ id: "ischaemia", verb: "is shown by", type: "reveals" }],
      why: "The resting ECG is often normal; anatomical (CT coronary angiography) or functional tests show the disease (diagnostic pathway not checked against NICE here).",
      claims: ["CV-IHD-010"],
    },
    {
      id: "acs",
      kind: "complication",
      label: "Plaque rupture: acute coronary syndrome",
      from: [{ id: "plaque", verb: "can rupture, causing", type: "risk" }],
      why: "Thrombus on a ruptured plaque causes pain at rest. Secondary prevention aims to lower this risk.",
      claims: ["CV-IHD-002"],
    },
    {
      id: "hf",
      kind: "complication",
      label: "Heart failure and arrhythmia",
      from: [{ id: "ischaemia", verb: "if repeated or prolonged leads to", type: "risk" }],
      why: "Scar and hibernating muscle weaken the ventricle and disturb conduction.",
      claims: ["CV-IHD-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Hypertension", "Raised LDL cholesterol", "Diabetes", "Family history", "Age"] },
    { label: "Provokers", items: ["Exertion", "Emotional stress", "Cold", "Heavy meal"] },
    { label: "Anti-anginals", items: ["Short-acting nitrate", "Beta-blocker", "Calcium-channel blocker", "Long-acting nitrate", "Ivabradine", "Nicorandil", "Ranolazine"] },
    { label: "Prevention", items: ["Aspirin", "Statin", "Blood pressure control", "ACE inhibitor in diabetes", "Stopping smoking"] },
    { label: "Revascularisation", items: ["PCI", "CABG"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tight or heavy chest discomfort on exertion, relieved by rest", node: "pain", presents: ["chest-pain"], claims: ["CV-IHD-001"] },
      { text: "Breathlessness on exertion", node: "ischaemia", presents: ["breathlessness"] },
      { text: "Pain at rest or suddenly more frequent: suspect acute coronary syndrome", node: "acs", claims: ["CV-IHD-001"] },
    ],
    signs: [
      { text: "Often no signs", node: "pain" },
      { text: "Signs of risk factors or other vascular disease (raised blood pressure, absent pulses, bruits)", node: "risk", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Resting ECG often normal", node: "ecg" },
      { text: "Lipids, HbA1c and full blood count (anaemia worsens angina)", node: "risk" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment and resting 12-lead ECG",
        shows: {
          beginner: "The story is the main clue. The heart tracing at rest is often normal.",
          student: "Typical angina is defined by its character, provocation and relief. A normal ECG does not exclude it.",
        },
        node: "pain",
        claims: ["CV-IHD-010"],
      },
      { test: "FBC, lipids, HbA1c, renal function", shows: "Anaemia and modifiable risk.", node: "risk", claims: ["CV-IHD-010"] },
    ],
    confirmatory: [
      { test: "CT coronary angiography or functional imaging", shows: "Coronary narrowing or inducible ischaemia. The choice of first test follows NICE CG95, which was not read for this page.", node: "ecg", claims: ["CV-IHD-010"] },
    ],
    definitive: [
      { test: "Invasive coronary angiography", shows: "Offered to guide treatment when symptoms are not controlled on optimal medical treatment.", node: "plaque", claims: ["CV-IHD-004"] },
    ],
  },
  management: {
    immediate: [
      { action: "Short-acting nitrate for episodes and before planned exertion; repeat after 5 minutes; emergency ambulance if pain persists 5 minutes after the second dose", claims: ["CV-IHD-001"] },
    ],
    firstLine: [
      { action: "A beta-blocker or a calcium-channel blocker, chosen by comorbidities, contraindications and preference; review at 2 to 4 weeks", claims: ["CV-IHD-003"] },
      { action: "Secondary prevention: consider aspirin 75 mg daily, offer a statin, treat hypertension, consider an ACE inhibitor if diabetic; lifestyle advice", claims: ["CV-IHD-002"] },
    ],
    definitive: [
      { action: "If not controlled: switch to the other class or combine a beta-blocker with a dihydropyridine calcium-channel blocker", claims: ["CV-IHD-003"] },
      { action: "If neither is tolerated or both contraindicated: a long-acting nitrate, ivabradine, nicorandil or ranolazine", claims: ["CV-IHD-003"] },
    ],
    escalation: [
      { action: "Symptoms not controlled on optimal medical treatment: coronary angiography and consider revascularisation (PCI or CABG); a third anti-anginal only while awaiting it or if it is not appropriate", claims: ["CV-IHD-003", "CV-IHD-004"] },
    ],
  },
  reasoning: [
    { answer: "The heart extracts nearly all the oxygen it can, so more work needs more flow." },
    { answer: "A fixed plaque uses up the flow reserve at rest." },
    { answer: "Effort raises demand beyond supply; the inner muscle layer becomes ischaemic and recovers with rest." },
    { answer: "Predictable exertional tightness relieved within minutes by rest or GTN." },
    { answer: "Acute coronary syndrome, aortic stenosis, anaemia, reflux, musculoskeletal pain, pulmonary embolism." },
    { answer: "Pain at rest, or a sudden change in frequency or severity, is unstable until proven otherwise." },
    { answer: "Relieve episodes, prevent them with one or two anti-anginals, and prevent events with secondary prevention." },
    { answer: "If symptoms persist on optimal medical treatment, image the arteries and consider revascularisation." },
  ],
  twist: {
    change: "Over two weeks the same man gets pain walking across a room, and last night it woke him from sleep for 20 minutes.",
    consequence: "The pattern is no longer stable: this suggests plaque rupture with thrombus (unstable angina or NSTEMI) and needs same-day assessment as an acute coronary syndrome.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a coronary stenosis causes pain on exertion but not at rest.",
      prompt: "What has happened to the flow reserve?",
      keyPoints: ["Oxygen extraction already near maximal", "Arterioles dilate at rest to compensate", "No reserve left for exercise", "Demand exceeds supply, causing reversible ischaemia"],
      model: "The heart can only meet extra demand by increasing flow. Beyond a stenosis the arterioles are already dilated at rest to maintain flow, so on exertion flow cannot rise further, demand outstrips supply and the muscle becomes ischaemic until demand falls again.",
      rule: "Fixed supply, variable demand.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with stable angina uses her GTN spray; the pain is still there 5 minutes after a second dose.",
      prompt: "What should she do?",
      keyPoints: ["First dose", "Repeat after 5 minutes", "Still pain 5 minutes after second dose", "Call an emergency ambulance"],
      model: "Call an emergency ambulance: pain that persists 5 minutes after a second dose may be an acute coronary syndrome.",
      answerLabel: "Call an ambulance",
      rule: "Two doses, then 999.",
    },
    q3: {
      kind: "management",
      stem: "A 60-year-old with newly diagnosed stable angina has no contraindications to any medicine. He has a short-acting nitrate.",
      lead: "Which regular anti-anginal is first line?",
      options: [
        { text: "A beta-blocker or a calcium-channel blocker", why: "Correct. CG126 1.4.7." },
        { text: "Long-acting nitrate", why: "Used when first-line drugs are not tolerated or contraindicated.", errorType: "sequencing" },
        { text: "Ranolazine", why: "Not routinely first line.", errorType: "sequencing" },
        { text: "Nicorandil", why: "Not routinely first line.", errorType: "sequencing" },
        { text: "Fish oil supplement", why: "Do not offer for stable angina.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Either class first, chosen by comorbidity, contraindications and preference.",
      rule: "Beta-blocker or CCB first.",
    },
    q4: {
      kind: "management",
      stem: "A man on bisoprolol still has angina. A calcium-channel blocker is to be added.",
      lead: "Which is appropriate?",
      options: [
        { text: "Amlodipine", why: "Correct. A dihydropyridine is used with a beta-blocker (CG126 1.4.9)." },
        { text: "Verapamil", why: "Rate-limiting; the guideline specifies a dihydropyridine in combination (the risk of heart block is textbook teaching).", errorType: "mechanism" },
        { text: "Diltiazem", why: "Rate-limiting; not the specified combination.", errorType: "mechanism" },
        { text: "A second beta-blocker", why: "No added benefit.", errorType: "knowledge" },
        { text: "Stop bisoprolol and give aspirin alone", why: "Aspirin does not relieve angina.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Combining a beta-blocker with a calcium-channel blocker: use slow-release nifedipine, amlodipine or felodipine.",
      rule: "Beta-blocker plus dihydropyridine.",
    },
    q5: {
      kind: "discrimination",
      stem: "In stable angina with multivessel disease where either procedure is suitable, which feature favours CABG over PCI for survival?",
      lead: "Choose one.",
      options: [
        { text: "Diabetes", why: "Correct. CG126 1.5.6 (also age over 65 and complex three-vessel disease)." },
        { text: "Age under 50", why: "The guideline names age over 65.", errorType: "threshold" },
        { text: "Single-vessel disease", why: "The advantage is in multivessel disease.", errorType: "discrimination" },
        { text: "A wish for a shorter hospital stay", why: "Favours PCI.", errorType: "application" },
        { text: "A normal resting ECG", why: "Not relevant to the choice.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Potential survival advantage of CABG with diabetes, age over 65 or anatomically complex three-vessel disease.",
      rule: "Diabetes or complex disease: think CABG.",
    },
  },
  levels: {
    "Smoking, lipids, hypertension, diabetes, age": { beginner: "Smoking, cholesterol, pressure, sugar, age" },
    "Atherosclerotic plaque narrows a coronary artery": { beginner: "A fatty patch narrows a heart artery" },
    "Flow cannot rise with demand": { beginner: "No extra blood can get through" },
    "Myocardial ischaemia on exertion": { beginner: "Heart muscle runs short of oxygen" },
    "Exertional chest tightness": { beginner: "Tight chest on effort" },
    "Normal resting ECG, ischaemia on testing": { beginner: "Tests show the narrowing" },
    "Plaque rupture: acute coronary syndrome": { beginner: "A patch can burst and cause a heart attack" },
    "Heart failure and arrhythmia": { beginner: "The heart can weaken or beat unevenly" },
  },
  enquiry: {
    opening: "If a stent opens a narrowed artery, you might expect fewer heart attacks. In stable angina the trials did not show that.",
    questions: [
      {
        question: "Why does opening a stable narrowing relieve pain but not clearly prevent heart attacks?",
        status: "emerging",
        answer: {
          beginner: "Heart attacks often start from smaller patches that were not causing pain, so fixing the tight one does not remove the risk.",
          student: "Events often arise from rupture of non-flow-limiting plaques elsewhere; medical therapy treats the whole arterial tree. NICE states the main purpose of revascularisation in stable angina is symptom relief.",
          advanced: "Large strategy trials found no clear reduction in death or infarction from routine revascularisation added to medical therapy in stable disease, outside high-risk anatomy. Sham-controlled data question how much symptom benefit is procedural.",
        },
        discriminate: "Would imaging that identifies rupture-prone plaques predict events better than the degree of stenosis?",
        limits: "Trials excluded left main stem disease and many highly symptomatic people.",
        claims: ["CV-IHD-004", "CV-IHD-010"],
      },
    ],
  },
  sources: [S.cg126, S.textbook],
  claims: [
    { id: "CV-IHD-001", text: "Angina is provoked by exertion, emotional stress, cold and heavy meals; seek help if sudden worsening in frequency or severity. Offer a short-acting nitrate for preventing and treating episodes; repeat after 5 minutes if pain persists; call an emergency ambulance if pain has not gone 5 minutes after the second dose.", source: "nice-cg126", locator: "Recommendations 1.2.1, 1.2.4, 1.3.3, 1.3.4", review: "unreviewed" },
    { id: "CV-IHD-002", text: "Consider aspirin 75 mg daily; consider ACE inhibitors for stable angina with diabetes; offer statin and treatment for high blood pressure in line with the relevant NICE guidelines; do not offer vitamin or fish oil supplements; assess need for lifestyle advice.", source: "nice-cg126", locator: "Recommendations 1.2.6, 1.3.5 to 1.3.9", review: "unreviewed" },
    { id: "CV-IHD-003", text: "Optimal drug treatment is one or two anti-anginals plus secondary prevention; review 2 to 4 weeks after starting or changing; offer a beta-blocker or calcium-channel blocker first line; switch or combine if uncontrolled, using a dihydropyridine CCB with a beta-blocker; if both not tolerated or contraindicated consider long-acting nitrate, ivabradine, nicorandil or ranolazine; third drug only if uncontrolled on two and awaiting or unsuitable for revascularisation.", source: "nice-cg126", locator: "Recommendations 1.4.1, 1.4.5, 1.4.7 to 1.4.14", review: "unreviewed" },
    { id: "CV-IHD-004", text: "Consider revascularisation and offer coronary angiography when symptoms are not controlled on optimal medical treatment; potential survival advantage of CABG over PCI in multivessel disease with diabetes, age over 65 or anatomically complex three-vessel disease; main purpose of revascularisation is symptom relief; consider CABG for left main stem or proximal three-vessel disease even if symptoms controlled.", source: "nice-cg126", locator: "Recommendations 1.5.1, 1.5.2, 1.5.6, 1.5.9, 1.5.14", review: "unreviewed" },
    { id: "CV-IHD-010", text: "Atherosclerosis, coronary flow reserve, supply-demand ischaemia, features of typical angina, the diagnostic pathway (NICE CG95 not read), reasons to avoid a beta-blocker with verapamil or diltiazem, and trial evidence on revascularisation in stable disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
