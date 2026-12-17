import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute coronary syndromes. Teaching draft, not clinically reviewed.
 * NICE NG185 read 2026-12-17 (recommendations 1.1 to 1.8). Diagnosis of acute chest pain (CG95) not yet read:
 * troponin interpretation is textbook teaching (check pending).
 */
export const acuteCoronarySyndromes: TopicPage = {
  slug: "acute-coronary-syndromes",
  vignette: {
    text:
      "A 58-year-old man who smokes and has type 2 diabetes develops crushing central chest pain while shovelling snow. It spreads to his jaw and left arm, he is sweaty and nauseated, and it has lasted 40 minutes. His ECG shows ST elevation in leads II, III and aVF.",
    question: "Why does a sudden blockage in one coronary artery change only some ECG leads, and why does every minute matter?",
    reveal:
      "Inferior ST-elevation myocardial infarction. A cholesterol plaque in the right coronary artery has ruptured and a clot has blocked it completely. The muscle it supplies is starved of oxygen, and the leads facing that wall show ST elevation. Muscle dies progressively from the inside out while the artery stays shut, so reperfusion (primary PCI or fibrinolysis) must happen as fast as possible. Give aspirin 300 mg and assess for reperfusion immediately.",
  },
  summary: {
    beginner:
      "An acute coronary syndrome happens when a blood clot suddenly narrows or blocks an artery feeding the heart muscle. It causes chest pain, and if blood flow is not restored, part of the heart muscle dies (a heart attack). Fast treatment to open the artery saves muscle and lives.",
    student:
      "ACS includes unstable angina, NSTEMI and STEMI. Mechanism: atherosclerotic plaque rupture or erosion, platelet aggregation and thrombus. STEMI (complete occlusion): immediately assess for reperfusion; primary PCI if within 12 hours and deliverable within 120 minutes of when fibrinolysis could be given, otherwise fibrinolysis. Aspirin 300 mg loading dose. NSTEMI or unstable angina: aspirin, fondaparinux unless high bleeding risk or immediate angiography, risk assessment (for example GRACE), angiography within 72 hours if predicted 6-month mortality above 3.0%. Secondary prevention: ACE inhibitor, dual antiplatelet therapy, beta-blocker and statin; cardiac rehabilitation.",
    advanced:
      "Necrosis spreads as a wavefront from subendocardium to epicardium over hours. Troponin release lags symptom onset, so early samples can be normal; serial testing is used. Mechanical complications (papillary muscle rupture, septal and free wall rupture) and arrhythmias cause early deaths.",
  },
  normal: {
    beginner: "The heart muscle has its own arteries, the coronary arteries, which bring oxygen-rich blood.",
    student:
      "The left main artery divides into the left anterior descending and circumflex arteries; the right coronary artery usually supplies the inferior wall and the AV node. Coronary flow occurs mostly in diastole.",
    advanced: "Myocardial oxygen extraction is near maximal at rest, so increased demand must be met by increased flow.",
  },
  keyPoints: [
    "Plaque rupture plus thrombus: unstable angina, NSTEMI or STEMI.",
    "STEMI: assess for reperfusion immediately; primary PCI within 12 hours if deliverable within 120 minutes of when fibrinolysis could be given.",
    "Aspirin 300 mg loading dose as soon as possible unless allergic.",
    "NSTEMI: risk score; angiography within 72 hours if 6-month mortality above 3.0%.",
    "After MI: ACE inhibitor, dual antiplatelet therapy, beta-blocker, statin, cardiac rehabilitation.",
  ],
  mechanism: [
    {
      id: "plaque",
      kind: "trigger",
      label: "Atherosclerotic plaque ruptures",
      why: {
        beginner: "A fatty bump in the artery wall cracks open.",
        student: "Rupture or erosion exposes thrombogenic core; risks include smoking, diabetes, hypertension, raised cholesterol, family history.",
      },
      claims: ["CV-ACS-010"],
    },
    {
      id: "thrombus",
      kind: "process",
      label: "Platelets and clot narrow or block the artery",
      from: [{ id: "plaque", verb: "activates platelets and clotting, forming", type: "causes" }],
      predict: "What is the difference between a partly and a completely blocked artery for the heart muscle downstream?",
      why: "Partial occlusion: unstable angina or NSTEMI; complete occlusion: STEMI.",
      claims: ["CV-ACS-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Myocardial ischaemia",
      from: [{ id: "thrombus", verb: "reduces oxygen supply, causing", type: "causes" }],
      why: "Muscle switches to anaerobic metabolism; contraction fails.",
      claims: ["CV-ACS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Central chest pain, sweating, nausea",
      from: [{ id: "ischaemia", verb: "triggers", type: "causes" }],
      why: "Pain may spread to the arm, jaw or back; atypical in older people and those with diabetes.",
      claims: ["CV-ACS-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ST changes in the leads facing the territory",
      from: [{ id: "ischaemia", verb: "alters repolarisation, shown as", type: "reveals" }],
      why: "ST elevation in STEMI; ST depression or T wave inversion, or normal, in NSTEMI.",
      claims: ["CV-ACS-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Myocardial necrosis",
      from: [{ id: "ischaemia", verb: "if prolonged causes", type: "worsens" }],
      why: "Spreads from inside out over hours; reperfusion limits it.",
      claims: ["CV-ACS-001", "CV-ACS-010"],
    },
    {
      id: "troponin",
      kind: "lab",
      label: "Raised troponin",
      from: [{ id: "necrosis", verb: "releases", type: "reveals" }],
      why: "Rises after hours; distinguishes NSTEMI from unstable angina.",
      claims: ["CV-ACS-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Arrhythmia, heart failure, shock, rupture",
      from: [{ id: "necrosis", verb: "can cause", type: "risk" }],
      why: "Ventricular fibrillation causes early deaths; later heart failure.",
      claims: ["CV-ACS-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Unstable angina", "NSTEMI", "STEMI"] },
    { label: "Risks", items: ["Smoking", "Diabetes", "Hypertension", "Raised cholesterol", "Family history", "Age, male sex"] },
    { label: "Tests", items: ["12-lead ECG", "Troponin", "GRACE risk score", "Echocardiography", "Coronary angiography"] },
    { label: "Treatment", items: ["Aspirin 300 mg", "Primary PCI or fibrinolysis", "Fondaparinux", "Dual antiplatelet therapy", "Secondary prevention", "Cardiac rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Central crushing chest pain, may spread to arm or jaw", node: "pain", presents: ["chest-pain"], claims: ["CV-ACS-010"] },
      { text: "Sweating, nausea, breathlessness", node: "pain", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Pale, sweaty; may be hypotensive or in shock", node: "complications", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Arrhythmia or cardiac arrest", node: "complications", presents: ["cardiorespiratory-arrest", "palpitations"] },
    ],
    labs: [
      { text: "ST elevation or depression on ECG", node: "ecg", claims: ["CV-ACS-010"] },
      { text: "Rising troponin", node: "troponin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG",
        shows: {
          beginner: "A heart tracing shows whether an artery is fully blocked.",
          student: "ST elevation in contiguous leads defines STEMI; NSTEMI may show ST depression, T wave inversion or a normal ECG.",
        },
        node: "ecg",
        claims: ["CV-ACS-010"],
      },
      { test: "Troponin, creatinine, glucose, haemoglobin", shows: "Myocardial necrosis; inputs to risk assessment.", node: "troponin", claims: ["CV-ACS-002"] },
    ],
    confirmatory: [
      { test: "Formal risk score (for example GRACE)", shows: "Predicted 6-month mortality guides angiography timing in NSTEMI.", node: "thrombus", claims: ["CV-ACS-002"] },
    ],
    definitive: [
      { test: "Coronary angiography", shows: "Culprit lesion; allows PCI.", node: "thrombus", claims: ["CV-ACS-001", "CV-ACS-002"] },
      { test: "Assessment of left ventricular function", shows: "Guides secondary prevention and devices.", node: "complications", claims: ["CV-ACS-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Aspirin 300 mg loading dose as soon as possible unless allergic", claims: ["CV-ACS-001"] },
      { action: "STEMI: assess for reperfusion immediately; primary PCI if within 12 hours and deliverable within 120 minutes of when fibrinolysis could be given, otherwise fibrinolysis", claims: ["CV-ACS-001"] },
    ],
    firstLine: [
      { action: "NSTEMI or unstable angina: fondaparinux unless high bleeding risk or immediate angiography; formal risk assessment", claims: ["CV-ACS-002"] },
      { action: "NSTEMI: immediate angiography if unstable; consider within 72 hours if predicted 6-month mortality above 3.0%", claims: ["CV-ACS-002"] },
    ],
    definitive: [
      { action: "Secondary prevention: ACE inhibitor, dual antiplatelet therapy (up to 12 months), beta-blocker, statin", claims: ["CV-ACS-003"] },
      { action: "Cardiac rehabilitation, starting before discharge and within 10 days of discharge", claims: ["CV-ACS-003"] },
    ],
    escalation: [
      { action: "Cardiogenic shock within 12 hours: coronary angiography with follow-on PCI", claims: ["CV-ACS-001"] },
    ],
  },
  reasoning: [
    { answer: "Coronary arteries supply oxygen; demand rises with exertion." },
    { answer: "Plaque rupture with thrombus narrows or blocks the artery." },
    { answer: "Ischaemia, then necrosis spreading over hours; arrhythmia and heart failure." },
    { answer: "Crushing chest pain with sweating and ST changes; rising troponin." },
    { answer: "Aortic dissection, pulmonary embolism, pericarditis, oesophageal pain." },
    { answer: "ST elevation, shock or arrhythmia need immediate action." },
    { answer: "Aspirin, reperfusion, antithrombotics, then secondary prevention and rehabilitation." },
    { answer: "A normal first troponin or ECG does not exclude ACS." },
  ],
  twist: {
    change: "A 79-year-old woman with diabetes has 2 days of breathlessness and fatigue but no chest pain. Her ECG shows new ST depression and troponin is rising.",
    consequence: "NSTEMI with an atypical presentation, common in older people and those with diabetes. Assess risk and manage as NSTEMI.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why time to reperfusion matters in STEMI.",
      prompt: "What happens to the muscle while the artery is shut?",
      keyPoints: ["Complete occlusion", "Ischaemia progresses to necrosis", "Wavefront from subendocardium outwards", "Earlier reperfusion saves more muscle"],
      model: "In STEMI the artery is completely blocked. Ischaemic muscle begins to die, spreading from the subendocardium outwards over hours. The sooner flow is restored, the more muscle is saved, reducing heart failure and death.",
      rule: "Time is muscle.",
    },
    q2: {
      kind: "recognition",
      stem: "Crushing chest pain for 1 hour with ST elevation in V1 to V4.",
      prompt: "Diagnosis and immediate plan?",
      keyPoints: ["Anterior STEMI", "Aspirin 300 mg", "Immediate reperfusion assessment", "Primary PCI if timely"],
      model: "Anterior STEMI. Give aspirin 300 mg and arrange primary PCI if it can be delivered within 120 minutes of when fibrinolysis could be given.",
      answerLabel: "Anterior STEMI",
      rule: "ST elevation: reperfuse now.",
    },
    q3: {
      kind: "investigation",
      stem: "NSTEMI with a predicted 6-month mortality of 5%.",
      lead: "What does NICE suggest?",
      options: [
        { text: "Consider angiography within 72 hours", why: "Correct. NG185 1.2.13." },
        { text: "Conservative management only", why: "For 3.0% or below.", errorType: "threshold" },
        { text: "Fibrinolysis", why: "Not for NSTEMI.", errorType: "discrimination" },
        { text: "Discharge with outpatient exercise test", why: "Undertreats.", errorType: "threshold" },
        { text: "Wait for symptoms to recur", why: "Delays treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Intermediate or higher risk: consider angiography within 72 hours.",
      rule: "Above 3%: angiogram within 72 hours.",
    },
    q4: {
      kind: "management",
      stem: "STEMI presenting at 3 hours; primary PCI cannot be delivered within 120 minutes of when fibrinolysis could be given.",
      lead: "Best option?",
      options: [
        { text: "Fibrinolysis with an antithrombin", why: "Correct. NG185 1.1.19 and 1.1.20." },
        { text: "Wait for PCI the next day", why: "Too slow.", errorType: "sequencing" },
        { text: "Aspirin alone", why: "Insufficient.", errorType: "threshold" },
        { text: "Repeat troponin first", why: "Delays reperfusion.", errorType: "sequencing" },
        { text: "Beta-blocker alone", why: "Not reperfusion.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Then ECG 60 to 90 minutes later; if ST elevation persists, immediate angiography.",
      rule: "PCI too far: lyse.",
    },
    q5: {
      kind: "discrimination",
      stem: "What separates NSTEMI from unstable angina?",
      lead: "Choose one.",
      options: [
        { text: "A rise in troponin", why: "Correct." },
        { text: "ST elevation", why: "Defines STEMI.", errorType: "discrimination" },
        { text: "Pain at rest", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Response to nitrates", why: "Not a reliable separator.", errorType: "reading" },
        { text: "Age over 65", why: "Not diagnostic.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Troponin rise means myocardial necrosis has occurred.",
      rule: "Troponin up: infarction.",
    },
  },
  levels: {
    "Atherosclerotic plaque ruptures": { beginner: "A fatty bump in the artery cracks" },
    "Platelets and clot narrow or block the artery": { beginner: "A clot forms and blocks the artery" },
    "Myocardial ischaemia": { beginner: "Heart muscle runs short of oxygen" },
    "Central chest pain, sweating, nausea": { beginner: "Crushing chest pain and sweating" },
    "ST changes in the leads facing the territory": { beginner: "The heart tracing changes" },
    "Myocardial necrosis": { beginner: "Heart muscle starts to die" },
    "Raised troponin": { beginner: "A heart-damage marker rises in the blood" },
    "Arrhythmia, heart failure, shock, rupture": { beginner: "Dangerous rhythms and pump failure" },
  },
  enquiry: {
    opening: "Some people have a heart attack with no blocked artery on the angiogram. What is going on?",
    questions: [
      {
        question: "Why do some people have myocardial infarction without obstructive coronary disease?",
        status: "emerging",
        answer: {
          beginner: "Sometimes the artery spasms, the clot dissolves, or the small vessels are the problem.",
          student: "MINOCA includes spasm, plaque disruption with clot lysis, dissection, microvascular dysfunction, and mimics such as myocarditis.",
          advanced: "Cardiac MRI and intracoronary imaging help separate causes; optimal treatment for each is still being studied.",
        },
        discriminate: "Would cardiac MRI in all such patients change the diagnosis in a substantial proportion?",
        limits: "Timing of imaging affects what is seen.",
        claims: ["CV-ACS-010"],
      },
    ],
  },
  sources: [S.ng185, S.textbook],
  claims: [
    { id: "CV-ACS-001", text: "STEMI: assess immediately for reperfusion; deliver as quickly as possible; aspirin 300 mg loading dose; primary PCI if within 12 hours and deliverable within 120 minutes of when fibrinolysis could have been given; angiography with PCI in cardiogenic shock within 12 hours; fibrinolysis with an antithrombin if PCI not timely; ECG 60 to 90 minutes after fibrinolysis; assess LV function.", source: "nice-ng185", locator: "Recommendations 1.1.1, 1.1.3, 1.1.4, 1.1.6, 1.1.7, 1.1.19 to 1.1.21, 1.1.27", review: "unreviewed" },
    { id: "CV-ACS-002", text: "NSTEMI or unstable angina: aspirin 300 mg; fondaparinux unless high bleeding risk or immediate angiography; formal risk assessment (for example GRACE) including troponin, creatinine, glucose, haemoglobin; immediate angiography if unstable; consider angiography within 72 hours if predicted 6-month mortality above 3.0%; consider conservative management at 3.0% or below.", source: "nice-ng185", locator: "Recommendations 1.2.2, 1.2.3, 1.2.7, 1.2.8, 1.2.12, 1.2.13, 1.2.20", review: "unreviewed" },
    { id: "CV-ACS-003", text: "After MI offer ACE inhibitor, dual antiplatelet therapy (up to 12 months), beta-blocker and statin; cardiac rehabilitation offered to all, starting before discharge and within 10 days of discharge.", source: "nice-ng185", locator: "Recommendations 1.4.1, 1.4.15, 1.8.1, 1.8.13", review: "unreviewed" },
    { id: "CV-ACS-010", text: "Coronary anatomy, plaque rupture and thrombosis, ischaemia and necrosis wavefront, ECG changes by territory, troponin kinetics, complications, MINOCA. Diagnosis of chest pain (NICE CG95) not yet read; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
