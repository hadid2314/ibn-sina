import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chest pain: how chest structures generate pain and how to separate the life-threatening causes (acute coronary
 * syndrome, aortic dissection, pulmonary embolism, tension pneumothorax, tamponade, oesophageal rupture) from common
 * benign ones. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const chestPain: TopicPage = {
  slug: "chest-pain",
  vignette: {
    text:
      "A 58-year-old man with type 2 diabetes who smokes is brought in by ambulance with 40 minutes of heavy central chest pain spreading to his left arm and jaw. He is sweaty and nauseated. Heart rate 96 per minute, blood pressure 138/84 mmHg in both arms, oxygen saturation 97% on air. His chest is clear and the pain did not change with breathing or pressing on the chest.",
    question: "What is the most likely cause, and what is the very first test?",
    reveal:
      "An acute coronary syndrome: a plaque in a coronary artery has ruptured and thrombus is cutting off blood to the heart muscle. The pain is visceral, poorly localised, radiates to the arm and jaw and comes with sweating and nausea. The first test is a 12-lead ECG within minutes of arrival: ST elevation means an occluded artery needing immediate reperfusion. Without ST elevation, serial high-sensitivity troponin separates myocardial infarction from unstable angina. Equal arm pressures and no tearing pain to the back make aortic dissection less likely.",
  },
  summary: {
    beginner:
      "Chest pain can come from the heart, the large artery leaving it, the lungs and their lining, the gullet or the chest wall. A few causes kill quickly: a heart attack, a tear in the main artery, a clot in the lungs and a collapsed lung under pressure. The pattern of the pain, a heart tracing (ECG) and a blood test for heart damage (troponin) separate most of them.",
    student:
      "Think of the life-threatening causes first: acute coronary syndrome (ACS), aortic dissection, pulmonary embolism (PE), tension pneumothorax, cardiac tamponade and oesophageal rupture. Visceral pain (heart, aorta, oesophagus) is dull, central and poorly localised; somatic pain (pleura, chest wall) is sharp and localised, and pleuritic pain worsens with breathing. Assess ABCDE, record a 12-lead ECG within 10 minutes, then serial high-sensitivity troponin, a chest radiograph and targeted imaging (CT pulmonary angiography for PE, CT aortography for dissection, echocardiography for tamponade). ST-elevation myocardial infarction (STEMI) needs immediate reperfusion, usually primary percutaneous coronary intervention (PCI).",
    advanced:
      "Radiation follows the dermatomes of shared spinal segments, so cardiac pain reaches the arm and jaw and oesophageal pain can mimic it; relief by glyceryl trinitrate does not distinguish them, because nitrates relax oesophageal smooth muscle too. Troponin rises in many non-coronary conditions (PE, myocarditis, sepsis, renal impairment, dissection involving a coronary ostium), so the change between samples and the clinical picture define a type 1 infarction. Women, older people and people with diabetes more often present with breathlessness or atypical pain.",
  },
  normal: {
    beginner: "The heart, gullet and big blood vessels send dull, hard-to-place pain signals; the chest wall and the lining of the lungs send sharp, easy-to-place ones.",
    student:
      "Visceral afferents from the heart, aorta and oesophagus travel with sympathetic fibres to the upper thoracic cord and converge with somatic afferents, so the pain is diffuse and referred. The parietal pleura and chest wall have somatic innervation, so their pain is sharp and localised.",
    advanced: "The visceral pleura is insensate; pleuritic pain implies parietal pleural involvement. The pericardium's lower part shares phrenic innervation, which is why pericarditis can refer to the shoulder tip.",
  },
  keyPoints: [
    "Rule out the killers first: ACS, aortic dissection, PE, tension pneumothorax, tamponade, oesophageal rupture.",
    "12-lead ECG within 10 minutes of arrival for anyone with suspected cardiac chest pain.",
    "Tearing pain to the back with a pulse or blood pressure difference between arms: think dissection.",
    "Pleuritic pain with breathlessness and tachycardia: think PE or pneumothorax.",
    "Oxygen only if saturations are low; troponin is serial, not single.",
  ],
  mechanism: [
    {
      id: "fibres",
      kind: "trigger",
      label: "Visceral and somatic pain fibres from chest structures",
      why: {
        beginner: "Many organs in the chest can send pain signals, and the brain cannot always tell which one is hurting.",
        student: "Visceral afferents (heart, aorta, oesophagus) give dull, referred pain; somatic afferents (parietal pleura, chest wall) give sharp, localised pain.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "acs",
      kind: "process",
      label: "Plaque rupture and thrombus starve the myocardium (ACS)",
      from: [{ id: "fibres", verb: "are triggered when", type: "causes" }],
      predict: "Why does heart pain often spread to the left arm and jaw?",
      why: {
        beginner: "A fatty patch in a heart artery bursts, a clot forms and the muscle beyond runs out of oxygen.",
        student: "Rupture or erosion of an atherosclerotic plaque exposes thrombogenic material; thrombus occludes (STEMI) or narrows (NSTEMI, unstable angina) the artery. Ischaemic metabolites stimulate cardiac afferents.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "aorta",
      kind: "process",
      label: "Aortic intima tears and blood splits the wall (dissection)",
      from: [{ id: "fibres", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "The inner layer of the body's main artery tears and blood forces its way along inside the wall.",
        student: "An intimal tear lets blood dissect the media, creating a false lumen that can extend along the aorta and its branches. Risk factors: hypertension, connective tissue disease (Marfan syndrome), bicuspid aortic valve, cocaine.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "pleura",
      kind: "process",
      label: "Pleura or pericardium irritated (PE, pneumothorax, pneumonia, pericarditis)",
      from: [{ id: "fibres", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "The lining of the lung or heart becomes inflamed or stretched, causing sharp pain on breathing in.",
        student: "Pulmonary infarction from PE, pneumothorax and pneumonia irritate the parietal pleura (pleuritic pain, often with breathlessness and hypoxia). Pericarditis gives sharp pain eased by sitting forward.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "gut",
      kind: "process",
      label: "Oesophagus or chest wall irritated (reflux, spasm, musculoskeletal)",
      from: [{ id: "fibres", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Acid in the gullet or a strained muscle or rib joint can hurt like the heart.",
        student: "Reflux and oesophageal spasm share visceral pathways with the heart; musculoskeletal pain is reproduced by pressure or movement. Oesophageal rupture after vomiting is a rare emergency.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "central",
      kind: "symptom",
      label: "Heavy central pain radiating to arm or jaw, with sweating",
      from: [{ id: "acs", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A heavy, tight or crushing pain in the middle of the chest, sometimes in the arm, neck or jaw, often with sweating and sickness.",
        student: "Visceral pain referred to T1 to T4 and cervical dermatomes, with autonomic features (sweating, nausea). Lasting more than about 15 minutes or occurring at rest suggests ACS rather than stable angina.",
      },
      claims: ["CVP-CPN-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG changes and a rising troponin",
      from: [{ id: "acs", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A heart tracing can show an artery is blocked, and a blood test shows if heart muscle has been damaged.",
        student: "ST elevation (or new left bundle branch block with a convincing story) means STEMI. ST depression or T inversion with a rise and fall in high-sensitivity troponin means NSTEMI; normal troponin with an ischaemic story suggests unstable angina.",
      },
      claims: ["CVP-CPN-020"],
    },
    {
      id: "dissect",
      kind: "sign",
      label: "Tearing pain to the back, unequal arm pulses or pressures",
      from: [{ id: "aorta", verb: "is suggested by", type: "reveals" }],
      why: "Abrupt, maximal-at-onset tearing pain through to the back; a pulse deficit or a blood pressure difference between arms; new aortic regurgitation murmur; neurological deficit if a branch is involved. A normal chest radiograph does not exclude it.",
      claims: ["CVP-CPN-010", "CVP-CPN-020"],
    },
    {
      id: "collapse",
      kind: "complication",
      label: "Arrhythmia, shock, tamponade or cardiac arrest",
      from: [
        { id: "acs", verb: "can cause", type: "risk" },
        { id: "aorta", verb: "can rupture, causing", type: "risk" },
      ],
      why: "Ischaemia causes VF and pump failure; a proximal dissection can rupture into the pericardium or occlude a coronary artery; a massive PE or tension pneumothorax obstructs the circulation.",
      claims: ["CVP-CPN-010"],
    },
  ],
  mindMap: [
    { label: "Cardiac", items: ["Acute coronary syndrome", "Stable angina", "Pericarditis", "Myocarditis", "Aortic stenosis"] },
    { label: "Vascular", items: ["Aortic dissection", "Pulmonary embolism"] },
    { label: "Respiratory", items: ["Pneumothorax", "Pneumonia", "Pleurisy"] },
    { label: "Gastrointestinal", items: ["Gastro-oesophageal reflux", "Oesophageal spasm", "Oesophageal rupture", "Biliary colic", "Pancreatitis"] },
    { label: "Chest wall and other", items: ["Musculoskeletal strain", "Costochondritis", "Shingles", "Anxiety (a diagnosis of exclusion)"] },
    { label: "Red flags", items: ["Pain at rest over 15 minutes", "Haemodynamic instability", "Tearing pain to the back", "Arm pressure difference", "Hypoxia", "Syncope"] },
    { label: "Key tests", items: ["12-lead ECG", "Serial high-sensitivity troponin", "Chest radiograph", "CT pulmonary angiography", "CT aortography", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heavy central pain at rest, radiating to arm or jaw, with sweating or nausea", node: "central", claims: ["CVP-CPN-001"] },
      { text: "Sudden tearing pain, maximal at onset, through to the back", node: "dissect", presents: ["back-pain"] },
      { text: "Sharp pain worse on breathing in, with breathlessness", node: "pleura", presents: ["pain-on-inspiration", "breathlessness"] },
      { text: "Coughing blood, recent immobility or a swollen calf", node: "pleura", presents: ["haemoptysis", "swollen-limb-s"] },
      { text: "Burning pain after meals or on lying flat, or pain reproduced by pressing", node: "gut" },
      { text: "Collapse or palpitations with the pain", node: "collapse", presents: ["blackouts-and-faints", "palpitations"] },
    ],
    signs: [
      { text: "Pale, sweaty, tachycardic; hypotension or crackles if pump failure", node: "central", presents: ["shock-presentation"] },
      { text: "Pulse deficit or blood pressure difference between arms; early diastolic murmur", node: "dissect", presents: ["heart-murmurs"] },
      { text: "Absent breath sounds with tracheal deviation; or pleural rub", node: "pleura" },
      { text: "Pericardial rub; or raised neck veins, muffled heart sounds and hypotension (tamponade)", node: "collapse" },
    ],
    labs: [
      { text: "ST elevation, ST depression or T-wave inversion on ECG", node: "ecg", claims: ["CVP-CPN-020"] },
      { text: "Rise and fall of high-sensitivity troponin", node: "ecg", claims: ["CVP-CPN-020"] },
      { text: "Low oxygen saturation (PE, pneumothorax, pneumonia)", node: "pleura" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment and a 12-lead ECG within 10 minutes of arrival",
        shows: {
          beginner: "Checks the person is stable and looks for a blocked heart artery straight away.",
          student: "STEMI pattern triggers the reperfusion pathway; repeat ECGs if pain persists or the first is non-diagnostic. Check both arm blood pressures.",
        },
        node: "ecg",
        claims: ["CVP-CPN-020"],
      },
      { test: "High-sensitivity troponin on arrival and repeated at a set interval", shows: "A rise or fall above the reference limit indicates myocardial injury; interpret with the story and ECG.", node: "ecg", claims: ["CVP-CPN-020"] },
      { test: "Chest radiograph; full blood count, renal function, glucose, lipids", shows: "Pneumothorax, consolidation, widened mediastinum, air under the diaphragm or in the mediastinum; anaemia and renal function before contrast.", node: "pleura", claims: ["CVP-CPN-020"] },
    ],
    confirmatory: [
      { test: "CT pulmonary angiography if PE is likely on clinical probability scoring (D-dimer first if unlikely)", shows: "Filling defect in the pulmonary arteries.", node: "pleura", claims: ["CVP-CPN-004"] },
      { test: "CT aortography if dissection is suspected", shows: "Intimal flap and false lumen; whether the ascending aorta is involved.", node: "dissect", claims: ["CVP-CPN-020"] },
      { test: "Bedside echocardiogram", shows: "Pericardial effusion and tamponade, regional wall-motion abnormality, right ventricular strain, aortic root dilatation.", node: "collapse", claims: ["CVP-CPN-020"] },
    ],
    definitive: [
      { test: "Invasive coronary angiography", shows: "The culprit lesion in ACS, treated at the same procedure when appropriate.", node: "acs", claims: ["CVP-CPN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; oxygen only if saturations are below target; IV access; analgesia (IV opioid with an antiemetic for severe pain); continuous monitoring with a defibrillator nearby", claims: ["CVP-CPN-020"] },
      { action: "Suspected ACS without contraindication: aspirin 300 mg loading dose and GTN unless hypotensive", claims: ["CVP-CPN-002"] },
    ],
    firstLine: [
      { action: "STEMI: immediate reperfusion, by primary PCI if it can be delivered within the target time, otherwise fibrinolysis", claims: ["CVP-CPN-002"] },
      { action: "NSTEMI or unstable angina: antiplatelet and anticoagulant treatment, risk scoring and angiography according to risk", claims: ["CVP-CPN-003"] },
      { action: "PE: anticoagulation; thrombolysis if haemodynamically unstable", claims: ["CVP-CPN-004", "CVP-CPN-020"] },
    ],
    definitive: [
      { action: "Aortic dissection: control heart rate and blood pressure, avoid antiplatelets and anticoagulants, urgent surgery for ascending aortic involvement", claims: ["CVP-CPN-020"] },
      { action: "Tension pneumothorax: immediate decompression, then a chest drain; tamponade: pericardiocentesis", claims: ["CVP-CPN-020"] },
      { action: "Low-risk, non-cardiac pain after the dangerous causes are excluded: treat the cause (for example reflux or musculoskeletal) and explain safety-netting", claims: ["CVP-CPN-001"] },
    ],
    escalation: [
      { action: "STEMI: activate the primary PCI pathway. Dissection: cardiothoracic or vascular surgery. Instability or arrest: resuscitation team and critical care", claims: ["CVP-CPN-020"] },
    ],
  },
  reasoning: [
    { answer: "Visceral fibres from heart, aorta and oesophagus give dull referred pain; somatic fibres from pleura and chest wall give sharp localised pain." },
    { answer: "Ischaemia, a tear in the aortic wall, pleural or pericardial irritation, or oesophageal or chest wall irritation stimulates those fibres." },
    { answer: "The underlying process can stop the heart, bleed, obstruct the circulation or cause hypoxia within minutes to hours." },
    { answer: "Character, onset, radiation, relation to breathing, posture and meals, and associated breathlessness, sweating or collapse." },
    { answer: "Common: musculoskeletal pain, reflux, stable angina. Dangerous: ACS, aortic dissection, PE, tension pneumothorax, tamponade, oesophageal rupture. Also pneumonia, pericarditis, biliary and pancreatic pain." },
    { answer: "Pain at rest over 15 minutes, haemodynamic instability, hypoxia, syncope, tearing pain to the back, a pressure difference between arms." },
    { answer: "Stabilise, ECG within 10 minutes, then targeted tests; reperfuse STEMI fast and give antithrombotic treatment for ACS only once dissection is reasonably excluded." },
    { answer: "ECG and troponin change the ACS pathway; imaging confirms PE or dissection; dissection reverses the antithrombotic plan." },
  ],
  twist: {
    change: "The same man's pain began abruptly as a tearing pain between his shoulder blades, and his blood pressure is 170/90 mmHg in the right arm and 130/80 mmHg in the left.",
    consequence: "Aortic dissection becomes the leading diagnosis. Withhold antiplatelets and anticoagulants, control heart rate and blood pressure, and arrange urgent CT aortography and surgical review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why myocardial ischaemia is felt in the arm and jaw rather than precisely over the heart.",
      prompt: "Where do cardiac afferents enter the spinal cord?",
      keyPoints: ["Cardiac afferents travel with sympathetic nerves", "Enter upper thoracic cord segments", "Converge on the same neurones as somatic afferents", "Brain attributes the pain to the somatic area", "Hence diffuse, referred pain"],
      model: "Cardiac visceral afferents run with sympathetic fibres to the upper thoracic segments, where they converge on spinal neurones that also receive input from the chest wall, inner arm and neck. The brain maps the signal to those familiar somatic areas, so the pain is diffuse and referred rather than localised.",
      rule: "Shared segments, shared pain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old tall man with long fingers and a history of hypertension has sudden severe pain in his chest radiating to his back. The left radial pulse is weaker than the right and there is an early diastolic murmur.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Abrupt tearing pain to the back", "Connective tissue features and hypertension", "Pulse deficit", "New aortic regurgitation", "Aortic dissection"],
      model: "Aortic dissection involving the ascending aorta (aortic regurgitation suggests root involvement). Urgent CT aortography, control of heart rate and blood pressure, no antithrombotic drugs, and cardiothoracic surgery.",
      answerLabel: "Aortic dissection",
      rule: "Tearing to the back plus pulse deficit: dissection.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has 3 days of sharp central chest pain, worse lying flat and eased by sitting forward, after a cold. ECG shows widespread concave ST elevation and PR depression.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Acute pericarditis", why: "Correct. Positional pain and widespread saddle-shaped ST elevation with PR depression." },
        { text: "Inferior STEMI", why: "STEMI elevation is territorial with reciprocal depression, and pain is not positional.", errorType: "reading" },
        { text: "Pulmonary embolism", why: "Pleuritic but not typically positional; ECG usually shows sinus tachycardia.", errorType: "discrimination" },
        { text: "Gastro-oesophageal reflux", why: "Does not cause ECG changes.", errorType: "discrimination" },
        { text: "Costochondritis", why: "Reproduced by pressure, with a normal ECG.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Widespread, non-territorial ST elevation with PR depression and positional pain points to pericarditis.",
      rule: "Better sitting forward, ST up everywhere: pericarditis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old woman arrives at the emergency department with 30 minutes of central chest pressure and breathlessness.",
      lead: "What is the first investigation?",
      options: [
        { text: "12-lead ECG", why: "Correct. Within 10 minutes; it identifies STEMI, which needs immediate reperfusion." },
        { text: "High-sensitivity troponin", why: "Essential, but the ECG comes first and changes management faster.", errorType: "sequencing" },
        { text: "Chest radiograph", why: "Useful but not first.", errorType: "sequencing" },
        { text: "D-dimer", why: "Only for low-probability PE after clinical scoring.", errorType: "application" },
        { text: "CT coronary angiography", why: "For stable chest pain, not acute presentations.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In any suspected ACS, the ECG decides within minutes whether the reperfusion pathway applies.",
      rule: "Chest pain: ECG in 10.",
    },
    q5: {
      kind: "management",
      stem: "A 61-year-old man has 1 hour of crushing chest pain. ECG shows ST elevation in II, III and aVF. A primary PCI centre can treat him within the target time. Both arm pressures are equal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Aspirin 300 mg and immediate transfer for primary PCI", why: "Correct. STEMI within the time window: reperfuse by primary PCI." },
        { text: "Wait for the troponin result before deciding", why: "STEMI is diagnosed on ECG; troponin delays reperfusion.", errorType: "sequencing" },
        { text: "Fibrinolysis in the emergency department", why: "Reserved for when primary PCI cannot be delivered in time.", errorType: "sequencing" },
        { text: "High-flow oxygen and observe", why: "Oxygen only for hypoxia; observation misses the reperfusion window.", errorType: "application" },
        { text: "CT pulmonary angiography", why: "The ECG shows inferior STEMI.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Time is muscle: give aspirin and activate the primary PCI pathway as soon as STEMI is recognised.",
      rule: "ST up, call the cath lab.",
      safetyCritical: true,
    },
  },
  levels: {
    "Visceral and somatic pain fibres from chest structures": { beginner: "Many chest organs can send pain" },
    "Plaque rupture and thrombus starve the myocardium (ACS)": { beginner: "A clot blocks a heart artery" },
    "Aortic intima tears and blood splits the wall (dissection)": { beginner: "The main artery tears inside" },
    "Pleura or pericardium irritated (PE, pneumothorax, pneumonia, pericarditis)": { beginner: "The lining of the lung or heart hurts" },
    "Oesophagus or chest wall irritated (reflux, spasm, musculoskeletal)": { beginner: "Gullet or chest wall pain" },
    "Heavy central pain radiating to arm or jaw, with sweating": { beginner: "Heavy chest pain into the arm or jaw" },
    "ECG changes and a rising troponin": { beginner: "Heart tracing and blood test show damage" },
    "Tearing pain to the back, unequal arm pulses or pressures": { beginner: "Tearing pain and different arm pulses" },
    "Arrhythmia, shock, tamponade or cardiac arrest": { beginner: "The heart can fail or stop" },
  },
  enquiry: {
    opening: "Two people with the same blocked artery can feel very different things: one has crushing pain, another only breathlessness or nothing at all.",
    questions: [
      {
        question: "Why do some heart attacks cause little or no chest pain?",
        status: "emerging",
        answer: {
          beginner: "In some people, such as those with long-standing diabetes or older people, the nerves that carry heart pain work less well, so the warning is quieter.",
          student: "Autonomic neuropathy in diabetes damages cardiac afferents; older age, female sex and prior infarction are associated with atypical or silent presentations. Central processing of visceral pain also varies between people.",
          advanced: "Silent ischaemia is common on ambulatory monitoring even in people who have angina on other occasions, suggesting thresholds for perception vary within one person as well as between people; the relative roles of afferent damage, endogenous opioids and central modulation are not settled.",
        },
        discriminate: "Do measures of cardiac autonomic function predict who presents without pain, independently of diabetes and age?",
        limits: "Much of the evidence is observational and depends on how pain is recorded.",
        claims: ["CVP-CPN-010"],
      },
    ],
  },
  sources: [S.ng158, S.ng185, S.cksChestPain, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-CPN-010", text: "Visceral and somatic innervation of chest structures and referred pain; mechanisms and features of acute coronary syndrome, aortic dissection, pulmonary embolism, pneumothorax, pericarditis, oesophageal and musculoskeletal pain; complications of these; and reasons for silent or atypical ischaemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-CPN-001", text: "Chest pain causes: cardiac (ACS, stable angina, dissection, pericarditis, tamponade, myocarditis, heart failure, arrhythmia), respiratory (PE, pneumothorax, pneumonia, asthma, effusion), gastrointestinal (pancreatitis, oesophageal rupture, peptic ulcer, reflux, spasm), musculoskeletal, herpes zoster, cancer and non-specific pain (about 16% in primary care). Emergency admission for RR over 30, HR over 130, systolic under 90 or diastolic under 60 mmHg, SpO2 under 92% or cyanosis, altered consciousness or temperature over 38.5 C, and for suspected ACS with current pain, complications, or pain in the last 12 hours with an abnormal or unavailable ECG. Same-day assessment for suspected ACS with pain in the last 12 hours and a normal ECG, or pain 12 to 72 hours ago, without complications; urgent (within 2 weeks) for pain over 72 hours ago without complications, such as a rapid access chest pain clinic; routine referral for unexplained or persistent pain.", source: "nice-cks-chest-pain", locator: "Summary", review: "unreviewed" },
    { id: "CVP-CPN-002", text: "STEMI: assess immediately for reperfusion; deliver as quickly as possible; aspirin 300 mg loading dose; primary PCI if within 12 hours and deliverable within 120 minutes of when fibrinolysis could have been given; angiography with PCI in cardiogenic shock within 12 hours; fibrinolysis with an antithrombin if PCI not timely; ECG 60 to 90 minutes after fibrinolysis; assess LV function.", source: "nice-ng185", locator: "Recommendations 1.1.1, 1.1.3, 1.1.4, 1.1.6, 1.1.7, 1.1.19 to 1.1.21, 1.1.27", review: "unreviewed" },
    { id: "CVP-CPN-003", text: "NSTEMI or unstable angina: aspirin 300 mg; fondaparinux unless high bleeding risk or immediate angiography; formal risk assessment (for example GRACE) including troponin, creatinine, glucose, haemoglobin; immediate angiography if unstable; consider angiography within 72 hours if predicted 6-month mortality above 3.0%; consider conservative management at 3.0% or below.", source: "nice-ng185", locator: "Recommendations 1.2.2, 1.2.3, 1.2.7, 1.2.8, 1.2.12, 1.2.13, 1.2.20", review: "unreviewed" },
    { id: "CVP-CPN-004", text: "Two-level Wells score (PE likely above 4); CTPA immediately if likely; D-dimer within 4 hours if unlikely, with an age-adjusted threshold considered over 50; V/Q SPECT if contrast allergy, creatinine clearance below 30 mL/min or high radiation risk; interim anticoagulation if tests are delayed beyond 4 hours; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; outpatient care for low-risk PE; thrombolysis and unfractionated heparin only with haemodynamic instability; at least 3 months then review; cancer and antiphospholipid syndrome choices; vena cava filters in limited cases.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, cancer, antiphospholipid syndrome, filters)", review: "unreviewed" },
    { id: "CVP-CPN-020", text: "ABCDE and a 12-lead ECG within 10 minutes; serial high-sensitivity troponin; chest radiograph and bloods; CT pulmonary angiography or D-dimer by clinical probability; CT aortography for suspected dissection; echocardiography; coronary angiography; oxygen only if saturations are low; analgesia; aspirin 300 mg loading for suspected ACS; primary PCI or fibrinolysis for STEMI; antithrombotic treatment and risk-guided angiography for NSTEMI; anticoagulation or thrombolysis for PE; rate and blood pressure control, no antithrombotics and surgery for dissection; decompression for tension pneumothorax; pericardiocentesis for tamponade; escalation pathways. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
