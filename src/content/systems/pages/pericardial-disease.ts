import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pericardial disease: acute pericarditis, pericardial effusion and cardiac tamponade, with constrictive
 * pericarditis as the late complication. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const pericardialDisease: TopicPage = {
  slug: "pericardial-disease",
  vignette: {
    text:
      "A 27-year-old man has had sharp central chest pain for two days that catches when he breathes in and is worse lying flat. Sitting up and leaning forward eases it. He had a cold last week. Temperature 37.9 °C, pulse 96 beats per minute, blood pressure 124/76 mmHg with no change on breathing in. With him leaning forward and holding his breath out, a scratchy, to-and-fro sound is heard at the left sternal edge. The ECG shows concave ST elevation in almost every lead with depression of the PR segment.",
    question: "Why does his position change the pain, and why does the ECG change appear in nearly every lead?",
    reveal:
      "Acute pericarditis, probably viral. The two layers of the sac around the heart are inflamed and rub against each other and the lining of the lung, so the pain changes with breathing and posture. Because the inflammation surrounds the whole heart, the ECG changes are widespread and do not follow one coronary artery. He needs an echocardiogram to look for fluid, a non-steroidal anti-inflammatory drug with colchicine, and rest from strenuous exercise.",
  },
  summary: {
    beginner:
      "The heart sits in a thin two-layered bag called the pericardium. When the bag is inflamed it causes a sharp chest pain that is worse lying down and better leaning forward. Fluid can collect in the bag; if it builds up quickly it squeezes the heart so that it cannot fill, which is an emergency treated by draining the fluid with a needle. Most inflammation settles with anti-inflammatory tablets.",
    student:
      "Acute pericarditis is inflammation of the pericardium, most often viral or idiopathic; other causes include myocardial infarction (early, and later Dressler syndrome), uraemia, tuberculosis, bacterial infection, autoimmune disease, malignancy, radiotherapy, and cardiac surgery or trauma. Diagnosis needs two of: pleuritic chest pain eased by sitting forward, a pericardial friction rub, widespread saddle-shaped ST elevation with PR depression on the electrocardiogram (ECG), and a new pericardial effusion. Treatment is a non-steroidal anti-inflammatory drug (NSAID) with colchicine. A pericardial effusion may complicate any cause. Cardiac tamponade occurs when pericardial pressure impairs filling: hypotension, raised jugular venous pressure (JVP) and quiet heart sounds (Beck's triad), with pulsus paradoxus. It is treated by urgent pericardiocentesis. Constrictive pericarditis is a late fibrotic complication causing right heart failure.",
    advanced:
      "Tamponade depends on the rate of accumulation more than on volume: the pericardium has a steep pressure-volume curve, so a small rapid effusion can be fatal while a slowly accumulated large one is tolerated because the sac stretches. Tamponade and constriction both fix total cardiac volume and exaggerate ventricular interdependence, but differ in when filling is restricted: throughout diastole in tamponade, only after early rapid filling in constriction. That accounts for the absent y descent and pulsus paradoxus of tamponade and the steep y descent and Kussmaul's sign of constriction.",
  },
  normal: {
    beginner: "The pericardium is a smooth bag with a few teaspoons of fluid inside, so the heart can move without friction. It also stops the heart overstretching.",
    student:
      "The pericardium has a fibrous outer layer and a serous inner layer with parietal and visceral surfaces, separated by a small volume of lubricating fluid. It anchors the heart, limits acute dilatation and couples the filling of the two ventricles. Pericardial pressure is normally about the same as pleural pressure.",
    advanced: "Sensory fibres run with the phrenic nerve, which explains referral of pericardial pain to the trapezius ridge.",
  },
  keyPoints: [
    "Pericarditis: sharp pleuritic pain, worse lying flat, eased by sitting forward.",
    "ECG: widespread saddle-shaped ST elevation with PR depression.",
    "Treat with an NSAID plus colchicine; colchicine reduces recurrence.",
    "Tamponade: low blood pressure, raised JVP, quiet heart sounds, pulsus paradoxus.",
    "Tamponade is a clinical diagnosis confirmed by echo and treated by drainage.",
    "A raised troponin means the heart muscle is also inflamed.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Viral infection, infarction, uraemia, autoimmune disease, cancer or injury",
      why: {
        beginner: "A virus is the usual culprit. A heart attack, kidney failure, cancer or an operation can also inflame the bag.",
        student: "Idiopathic and viral causes dominate in the UK. Others: early post-infarction pericarditis and Dressler syndrome, uraemia, tuberculosis, purulent bacterial infection, lupus and rheumatoid arthritis, malignancy (lung, breast, lymphoma), radiotherapy, hypothyroidism, cardiac surgery, trauma and aortic dissection.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "The pericardial layers become inflamed",
      from: [{ id: "cause", verb: "causes", type: "causes" }],
      why: {
        beginner: "The smooth lining becomes rough and sore.",
        student: "Fibrinous exudate coats the serosal surfaces; inflammation may extend to the adjacent pleura and the outer myocardium.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sharp chest pain, worse on breathing in and lying flat, eased by leaning forward",
      from: [{ id: "inflame", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Breathing and lying back press the sore layers together; leaning forward lets the heart fall away from them.",
        student: "Pleuritic and positional because the inflamed parietal pericardium and adjacent pleura move with respiration and posture. May radiate to the trapezius ridge through the phrenic nerve.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "rub",
      kind: "sign",
      label: "Pericardial friction rub",
      from: [{ id: "inflame", verb: "is heard as a", type: "reveals" }],
      why: "Roughened surfaces moving against each other produce a superficial scratching sound, best heard at the left sternal edge with the patient leaning forward in expiration. It comes and goes.",
      claims: ["CV-PCD-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "Widespread saddle-shaped ST elevation with PR depression",
      from: [{ id: "inflame", verb: "irritates the outer heart muscle all round, shown by", type: "reveals" }],
      why: {
        beginner: "The whole surface of the heart is irritated, so the tracing changes in nearly every lead.",
        student: "Diffuse subepicardial injury gives concave ST elevation across leads that span more than one coronary territory, without reciprocal depression except in aVR. PR depression reflects atrial involvement. Inflammatory markers are usually raised; troponin rises if the myocardium is involved.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "effusion",
      kind: "process",
      label: "Fluid collects in the pericardial space",
      from: [{ id: "inflame", verb: "leaks fluid, so", type: "causes" }],
      why: {
        beginner: "The inflamed lining weeps fluid, or blood leaks in, and the bag fills.",
        student: "Exudate, blood or, rarely, pus or chyle. Slow accumulation stretches the pericardium; heart sounds become quiet and the ECG shows low voltages.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Pericardial pressure rises and the heart cannot fill",
      from: [{ id: "effusion", verb: "if fast or large means", type: "causes" }],
      predict: "The bag cannot stretch quickly. As the pressure inside it rises, which chambers are squeezed first, and what happens to the neck veins?",
      why: {
        beginner: "The bag is stiff, so extra fluid presses on the heart. The thin-walled right side is squashed first and cannot fill.",
        student: "Once the pericardial reserve volume is used up, pressure rises steeply and exceeds right atrial and right ventricular diastolic pressures. Chambers collapse in diastole, venous return is impeded and stroke volume falls.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "tamponade",
      kind: "complication",
      label: "Cardiac tamponade: low blood pressure, raised JVP, quiet heart sounds, pulsus paradoxus",
      from: [{ id: "pressure", verb: "produces", type: "causes" }],
      why: {
        beginner: "Blood backs up in the neck veins, little is pumped forwards, and blood pressure falls. Without drainage the heart stops.",
        student: "Obstructive shock with tachycardia. Pulsus paradoxus is an exaggerated fall in systolic pressure on inspiration: the right ventricle fills at the expense of the left because total heart volume is fixed.",
      },
      claims: ["CV-PCD-010"],
    },
    {
      id: "constrict",
      kind: "complication",
      label: "Constrictive pericarditis",
      from: [{ id: "inflame", verb: "can heal with thick scar, leading to", type: "risk" }],
      why: {
        beginner: "The bag heals as a stiff shell that stops the heart relaxing fully.",
        student: "Fibrosis and calcification, classically after tuberculosis, surgery or radiotherapy, limit late diastolic filling. Presents as right heart failure with ascites, a JVP that rises on inspiration (Kussmaul's sign) and a pericardial knock.",
      },
      claims: ["CV-PCD-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Viral or idiopathic", "After myocardial infarction", "Uraemia", "Tuberculosis", "Bacterial infection", "Lupus and rheumatoid arthritis", "Malignancy", "Radiotherapy", "Cardiac surgery or trauma", "Hypothyroidism"] },
    { label: "Pericarditis: two of four", items: ["Typical chest pain", "Friction rub", "Typical ECG changes", "New pericardial effusion"] },
    { label: "Tamponade", items: ["Hypotension", "Raised jugular venous pressure", "Quiet heart sounds", "Pulsus paradoxus", "Tachycardia"] },
    { label: "Constriction", items: ["Ascites and oedema", "Kussmaul's sign", "Pericardial knock", "Pericardial calcification"] },
    { label: "Treatment", items: ["NSAID with gastric protection", "Colchicine", "Exercise restriction", "Pericardiocentesis", "Pericardial window", "Pericardiectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sharp central chest pain, worse on inspiration and lying flat, relieved by sitting forward", node: "pain", presents: ["chest-pain", "pain-on-inspiration"] },
      { text: "Fever and a recent viral illness", node: "cause", presents: ["fever"] },
      { text: "Breathlessness, worse lying flat, with a large effusion", node: "effusion", presents: ["breathlessness"] },
      { text: "Faintness, restlessness or collapse in tamponade", node: "tamponade", presents: ["deteriorating-patient"] },
      { text: "Abdominal swelling and ankle oedema in constriction", node: "constrict", presents: ["abdominal-distension", "peripheral-oedema-and-ankle-swelling"] },
    ],
    signs: [
      { text: "Pericardial friction rub", node: "rub" },
      { text: "Quiet heart sounds", node: "effusion" },
      { text: "Hypotension, tachycardia and raised JVP", node: "tamponade", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Pulsus paradoxus", node: "tamponade" },
      { text: "JVP that rises on inspiration, ascites and hepatomegaly", node: "constrict", presents: ["organomegaly"] },
    ],
    labs: [
      { text: "ECG: widespread concave ST elevation and PR depression", node: "ecg" },
      { text: "ECG: low-voltage complexes or beat-to-beat variation in QRS height with a large effusion", node: "effusion" },
      { text: "Raised CRP and white cell count; troponin raised if the myocardium is involved", node: "ecg" },
      { text: "Chest X-ray: large globular heart with a big effusion", node: "effusion" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG",
        shows: {
          beginner: "A pattern across nearly all leads points to the bag around the heart and away from a single blocked artery.",
          student: "Widespread concave ST elevation with PR depression in pericarditis. Low voltages and electrical alternans suggest a large effusion. Localised convex ST elevation with reciprocal change suggests infarction instead.",
        },
        node: "ecg",
        claims: ["CV-PCD-020"],
      },
      { test: "Troponin, CRP, FBC, U&E", shows: "Myocardial involvement, the degree of inflammation (also used to guide the length of treatment) and uraemia as a cause.", node: "ecg", claims: ["CV-PCD-020"] },
      { test: "Chest X-ray", shows: "Often normal. A large effusion enlarges the cardiac outline; may show a lung cause such as tumour or tuberculosis.", node: "effusion", claims: ["CV-PCD-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Presence and size of an effusion and signs of tamponade: diastolic collapse of the right-sided chambers and a dilated inferior vena cava. Also ventricular function.", node: "pressure", claims: ["CV-PCD-020"] },
    ],
    definitive: [
      { test: "Analysis of pericardial fluid when drained: microscopy, culture, cytology, tests for tuberculosis", shows: "The cause when it is not evident, particularly infection and malignancy.", node: "effusion", claims: ["CV-PCD-020"] },
      { test: "CT or cardiac MRI; further tests guided by the history (autoimmune screen, thyroid function, HIV, tuberculosis)", shows: "Pericardial thickening, calcification and inflammation in suspected constriction or recurrent disease; an underlying cause.", node: "constrict", claims: ["CV-PCD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Cardiac tamponade: urgent pericardiocentesis, with echocardiographic guidance where possible; give intravenous fluid as a bridge and call senior help", claims: ["CV-PCD-020"] },
      { action: "Exclude the dangerous mimics of chest pain: myocardial infarction, aortic dissection and pulmonary embolism", claims: ["CV-PCD-001", "CV-PCD-020"] },
    ],
    firstLine: [
      { action: "Acute pericarditis: an NSAID (or aspirin) with gastric protection until symptoms and inflammatory markers settle, then taper", claims: ["CV-PCD-020"] },
      { action: "Add colchicine for several weeks to shorten the illness and reduce recurrence", claims: ["CV-PCD-020"] },
      { action: "Avoid strenuous exercise until symptoms and inflammatory markers have resolved", claims: ["CV-PCD-020"] },
    ],
    definitive: [
      { action: "Treat the cause: dialysis for uraemic pericarditis, antituberculous therapy, antibiotics and drainage for purulent pericarditis, treatment of malignancy or autoimmune disease", claims: ["CV-PCD-020"] },
      { action: "Admit those with high-risk features: fever, large effusion, tamponade, raised troponin, immunosuppression, anticoagulation, trauma or no response to treatment", claims: ["CV-PCD-020"] },
    ],
    escalation: [
      { action: "Recurrent pericarditis: repeat NSAID and a longer course of colchicine; low-dose corticosteroids only as a later option under specialist advice", claims: ["CV-PCD-020"] },
      { action: "Recurrent effusion: surgical pericardial window. Constrictive pericarditis: pericardiectomy", claims: ["CV-PCD-020"] },
    ],
  },
  reasoning: [
    { answer: "The pericardium lubricates the heart's movement and limits its volume, at a pressure close to zero." },
    { answer: "Its layers become inflamed, fluid collects between them, or they scar." },
    { answer: "Inflammation causes pain; fluid under pressure prevents filling and causes obstructive shock; scar prevents filling and causes right heart failure." },
    { answer: "Sharp positional chest pain with a rub and widespread ST elevation; or shock with distended neck veins; or unexplained ascites and oedema." },
    { answer: "Myocardial infarction, pulmonary embolism, aortic dissection, pneumonia with pleurisy, pneumothorax, musculoskeletal pain, myocarditis." },
    { answer: "Hypotension with a raised JVP, pulsus paradoxus, fever with a large effusion, raised troponin, and pain suggesting dissection." },
    { answer: "Settle inflammation with an NSAID and colchicine, look for and treat the cause, and drain fluid that is compromising the circulation." },
    { answer: "Haemodynamic state, the size of the effusion, the cause, myocardial involvement and whether this is a recurrence." },
  ],
  twist: {
    change: "The same man returns four days later breathless and faint. Pulse 128 beats per minute, blood pressure 84/60 mmHg, falling further each time he breathes in. His neck veins are distended to the jaw and his heart sounds are hard to hear.",
    consequence: "The effusion has accumulated under pressure and he is in cardiac tamponade. Anti-inflammatory tablets are no longer the treatment: he needs urgent echocardiography and pericardiocentesis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why 200 mL of blood in the pericardium after a stab wound can be fatal, while a litre of fluid that built up over months may cause few symptoms.",
      prompt: "Think about how the pericardium responds to stretch over time.",
      keyPoints: ["The pericardium is stiff in the short term", "Small reserve volume, then pressure rises steeply", "Slow accumulation allows the sac to stretch", "Tamponade depends on pressure, not volume"],
      model: "The fibrous pericardium cannot stretch quickly, so once its small reserve volume is filled, each extra millilitre raises pressure steeply until it exceeds right heart filling pressure and filling stops. When fluid accumulates slowly the pericardium remodels and enlarges, so a much larger volume is held at low pressure. It is the pressure, set by the rate of accumulation, that determines tamponade.",
      rule: "Rate, not volume, causes tamponade.",
    },
    q2: {
      kind: "recognition",
      stem: "Two hours after coronary artery bypass surgery a woman becomes hypotensive and tachycardic. Chest drain output has stopped. Her JVP is raised and heart sounds are muffled.",
      prompt: "What is the diagnosis and the name of the classic triad?",
      keyPoints: ["Bleeding into the pericardium after surgery", "Hypotension, raised JVP, muffled heart sounds", "Beck's triad", "Cardiac tamponade needing urgent drainage"],
      model: "Cardiac tamponade from bleeding into the pericardium, with the drains blocked by clot. Hypotension, raised jugular venous pressure and muffled heart sounds form Beck's triad. She needs immediate surgical review for re-exploration.",
      answerLabel: "Cardiac tamponade",
      rule: "Low pressure, full veins, quiet heart: tamponade.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has chest pain. His ECG shows ST elevation.",
      lead: "Which ECG feature most favours acute pericarditis over ST elevation myocardial infarction?",
      options: [
        { text: "Concave ST elevation in most leads with PR depression", why: "Correct. Diffuse change across territories with PR depression is typical of pericarditis." },
        { text: "ST elevation in leads II, III and aVF with ST depression in I and aVL", why: "A single territory with reciprocal change indicates inferior infarction.", errorType: "discrimination" },
        { text: "New pathological Q waves", why: "Indicate infarction.", errorType: "knowledge" },
        { text: "Convex ST elevation in V1 to V4 only", why: "Localised to the anterior territory: infarction.", errorType: "reading" },
        { text: "New left bundle branch block", why: "Raises concern for infarction, not pericarditis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pericarditis affects the whole epicardial surface. Infarction follows a coronary territory and shows reciprocal changes.",
      rule: "Everywhere and concave with PR depression: pericarditis.",
    },
    q4: {
      kind: "management",
      stem: "A previously well 25-year-old woman has a first episode of acute viral pericarditis with a trivial effusion, normal troponin and normal observations.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "An NSAID with colchicine", why: "Correct. First-line treatment; colchicine lowers the chance of recurrence." },
        { text: "Prednisolone", why: "Not first line: corticosteroids are linked with more recurrences.", errorType: "sequencing" },
        { text: "Pericardiocentesis", why: "A trivial effusion without compromise does not need draining.", errorType: "threshold" },
        { text: "Antibiotics", why: "Viral pericarditis does not respond to antibiotics.", errorType: "mechanism" },
        { text: "Dual antiplatelet therapy and urgent coronary angiography", why: "Treatment for an acute coronary syndrome, which this is not.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Uncomplicated acute pericarditis is treated with an anti-inflammatory and colchicine, with exercise restriction.",
      rule: "Pericarditis: NSAID plus colchicine.",
    },
    q5: {
      kind: "investigation",
      stem: "A man with lung cancer is breathless with a blood pressure of 88/64 mmHg, a pulse of 122 beats per minute and a JVP raised to the earlobes. Systolic pressure falls by 20 mmHg on inspiration.",
      lead: "Which investigation should be arranged immediately?",
      options: [
        { text: "Bedside echocardiography", why: "Correct. It confirms an effusion with chamber collapse and guides drainage." },
        { text: "CT pulmonary angiogram", why: "Pulmonary embolism is in the differential, but pulsus paradoxus and his cancer point to tamponade, and he is too unstable for the scanner first.", errorType: "sequencing" },
        { text: "Troponin", why: "Does not diagnose or exclude tamponade.", errorType: "application" },
        { text: "Chest X-ray", why: "May show a large heart but cannot show haemodynamic effect and delays treatment.", errorType: "knowledge" },
        { text: "Cardiac MRI", why: "Slow and unsuitable for an unstable patient.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Obstructive shock with raised JVP and pulsus paradoxus in a patient with malignancy suggests tamponade. Echo confirms it at the bedside and drainage follows.",
      rule: "Suspected tamponade: echo at the bedside, then drain.",
      safetyCritical: true,
    },
  },
  levels: {
    "Viral infection, infarction, uraemia, autoimmune disease, cancer or injury": { beginner: "A virus, heart attack, kidney failure, cancer or injury" },
    "The pericardial layers become inflamed": { beginner: "The bag around the heart is inflamed" },
    "Sharp chest pain, worse on breathing in and lying flat, eased by leaning forward": { beginner: "Sharp chest pain, better leaning forward" },
    "Pericardial friction rub": { beginner: "A scratchy sound over the heart" },
    "Widespread saddle-shaped ST elevation with PR depression": { beginner: "The heart tracing changes in nearly every lead" },
    "Fluid collects in the pericardial space": { beginner: "Fluid builds up in the bag" },
    "Pericardial pressure rises and the heart cannot fill": { beginner: "The fluid squeezes the heart" },
    "Cardiac tamponade: low blood pressure, raised JVP, quiet heart sounds, pulsus paradoxus": { beginner: "Blood pressure falls and neck veins bulge" },
    "Constrictive pericarditis": { beginner: "The bag heals as a stiff shell" },
  },
  enquiry: {
    opening: "In tamponade the pulse at the wrist can fade with every breath in, a sign named a paradox although it exaggerates something normal.",
    questions: [
      {
        question: "Why does systolic blood pressure fall so much on inspiration in cardiac tamponade?",
        status: "established",
        answer: {
          beginner: "Breathing in draws more blood into the right side of the heart. Inside a tight bag there is no spare room, so the right side can only fill by pushing into the left, which then pumps less.",
          student: "Inspiration lowers intrathoracic pressure and increases right heart filling. Normally the pericardium accommodates this. In tamponade total cardiac volume is fixed, so the septum shifts leftwards and left ventricular filling and stroke volume fall: ventricular interdependence. Reduced pulmonary venous return to the left atrium during inspiration adds to it.",
          advanced: "The sign needs the ventricles to compete for a fixed space, so it may be absent when left ventricular diastolic pressure is high, with an atrial septal defect, or in severe aortic regurgitation. It is also seen without tamponade in severe asthma, where large swings in pleural pressure are responsible.",
        },
        discriminate: "The sign was called a paradox because heart sounds could be heard on beats when the radial pulse disappeared; it is an exaggeration of the small normal inspiratory fall rather than a reversal.",
        limits: "The relative contribution of septal shift and pulmonary venous pooling varies with the clinical setting.",
        claims: ["CV-PCD-010"],
      },
      {
        question: "Why does colchicine, a medicine for gout, reduce recurrences of pericarditis?",
        status: "emerging",
        answer: {
          beginner: "Colchicine calms a type of white cell that drives the inflammation. Recurrent pericarditis seems to be the body's own inflammation continuing after the original trigger has gone.",
          student: "Colchicine disrupts microtubules in neutrophils, reducing their migration and activation, and interferes with inflammasome signalling. This fits the view that recurrent pericarditis is largely an autoinflammatory process rather than persistent infection.",
          advanced: "The response of refractory cases to blockade of interleukin-1 supports that model, but why some people enter a recurrent course and others do not is not understood.",
        },
        discriminate: "If recurrence were due to persisting virus, damping innate immunity would be expected to worsen it rather than prevent it.",
        limits: "Mechanistic evidence in human pericardial tissue is limited; no trial results are quoted here.",
        claims: ["CV-PCD-010"],
      },
    ],
  },
  sources: [S.cksChestPain, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-PCD-010", text: "Structure and function of the pericardium; causes of pericarditis; mechanism of pleuritic positional pain, friction rub and diffuse ECG changes; diagnostic features of acute pericarditis; pericardial effusion and the pressure-volume behaviour of the pericardium; haemodynamics of tamponade, Beck's triad and pulsus paradoxus; constrictive pericarditis and Kussmaul's sign; proposed action of colchicine. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-PCD-001", text: "Chest pain causes: cardiac (ACS, stable angina, dissection, pericarditis, tamponade, myocarditis, heart failure, arrhythmia), respiratory (PE, pneumothorax, pneumonia, asthma, effusion), gastrointestinal (pancreatitis, oesophageal rupture, peptic ulcer, reflux, spasm), musculoskeletal, herpes zoster, cancer and non-specific pain (about 16% in primary care). Emergency admission for RR over 30, HR over 130, systolic under 90 or diastolic under 60 mmHg, SpO2 under 92% or cyanosis, altered consciousness or temperature over 38.5 C, and for suspected ACS with current pain, complications, or pain in the last 12 hours with an abnormal or unavailable ECG. Same-day assessment for suspected ACS with pain in the last 12 hours and a normal ECG, or pain 12 to 72 hours ago, without complications; urgent (within 2 weeks) for pain over 72 hours ago without complications, such as a rapid access chest pain clinic; routine referral for unexplained or persistent pain.", source: "nice-cks-chest-pain", locator: "Summary", review: "unreviewed" },
    { id: "CV-PCD-020", text: "ECG, troponin, inflammatory markers and chest X-ray as first tests; echocardiography for effusion and tamponade; pericardial fluid analysis and cross-sectional imaging in selected cases; urgent pericardiocentesis for tamponade; exclusion of infarction, dissection and embolism; NSAID or aspirin with gastric protection plus colchicine; exercise restriction; treatment of the cause; high-risk features prompting admission; corticosteroids as a later option in recurrence; pericardial window and pericardiectomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
