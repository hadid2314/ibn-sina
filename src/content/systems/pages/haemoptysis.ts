import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Haemoptysis (presentation). Teaching draft, not clinically reviewed.
 * Assessment, referral and management points are general UK teaching and have not been checked
 * against NICE, British Thoracic Society or other UK guidance.
 */
export const haemoptysis: TopicPage = {
  slug: "haemoptysis",
  vignette: {
    text:
      "A 63-year-old woman sees her GP because she has coughed up streaks of bright red blood in her sputum on several mornings over the past two weeks. She has smoked for 45 years, feels more tired than usual and her trousers are looser. She has no fever. Her observations are normal, her fingers are clubbed and there is a hard, fixed lymph node above her right clavicle.",
    question: "What is causing her haemoptysis, and what do you do first?",
    reveal:
      "Haemoptysis with weight loss, clubbing and a supraclavicular node in a long-term smoker points strongly to lung cancer. She is stable, so the priority is speed of diagnosis: an urgent chest radiograph and referral on the suspected lung cancer pathway, which leads to contrast-enhanced CT of the chest and upper abdomen and tissue diagnosis (the node may offer an easy biopsy target).",
  },
  summary: {
    beginner:
      "Haemoptysis means coughing up blood from the lungs or airways. A small streak in phlegm during a chest infection is common and usually settles, but blood can also be the first sign of lung cancer, tuberculosis or a clot in the lung. Coughing up a large amount of blood is an emergency because blood can fill the airways.",
    student:
      "Haemoptysis is expectoration of blood from below the vocal cords. Distinguish it from haematemesis (dark, acidic, with food, after vomiting) and from bleeding in the nose or mouth. Common causes: acute bronchitis and pneumonia, bronchiectasis, lung cancer, tuberculosis (TB), pulmonary embolism (PE), and less often pulmonary oedema (pink frothy sputum), mitral stenosis, vasculitis (granulomatosis with polyangiitis, anti-glomerular basement membrane disease), aspergilloma, arteriovenous malformation, anticoagulation and trauma. Unexplained haemoptysis in a person aged 40 or over needs referral on the suspected lung cancer pathway. Massive haemoptysis kills by asphyxiation rather than blood loss: protect the airway, lie the patient with the bleeding side down, and arrange bronchial artery embolisation or bronchoscopy.",
    advanced:
      "Most life-threatening haemoptysis comes from the bronchial arteries, which carry blood at systemic pressure and become enlarged and tortuous around chronic inflammation (bronchiectasis, TB cavities, aspergilloma); this is why embolising the bronchial arteries rather than pulmonary arteries usually controls it. The volume that defines massive haemoptysis varies between sources, so the practical definition is any bleeding that threatens the airway, gas exchange or circulation. A substantial minority of patients have no cause found after CT and bronchoscopy, and most of these have a good prognosis.",
  },
  normal: {
    beginner: "The lungs have two blood supplies, one to pick up oxygen and one to feed the lung tissue itself. Neither normally leaks into the airways.",
    student:
      "The pulmonary circulation carries the whole cardiac output at low pressure for gas exchange. The bronchial arteries, branches of the aorta, supply the airways and supporting tissue at systemic pressure. Intact mucosa and capillary walls keep blood out of the airway lumen.",
    advanced: "Bronchial and pulmonary circulations anastomose; when pulmonary arterial flow is reduced, bronchial collaterals enlarge and become the usual source of serious bleeding.",
  },
  keyPoints: [
    "First confirm the blood is from the lungs, not the stomach, nose or mouth.",
    "Smoker, aged 40 or over, weight loss or clubbing: suspected lung cancer pathway.",
    "Consider TB, PE and vasculitis in every case; check the urine for blood.",
    "Massive haemoptysis kills by drowning: bleeding side down, protect the airway.",
    "Bronchial arteries, at systemic pressure, are the usual source of serious bleeding.",
  ],
  mechanism: [
    {
      id: "supply",
      kind: "trigger",
      label: "Two circulations supply the lungs",
      why: {
        beginner: "Bleeding happens when a disease damages the lining of the airways or the blood vessels next to them.",
        student: "Bleeding comes from the high-pressure bronchial arteries (most serious bleeds) or the low-pressure pulmonary circulation, through mucosal inflammation, tissue destruction, vessel invasion or raised pulmonary pressure.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "mucosa",
      kind: "process",
      label: "Inflamed airway mucosa bleeds",
      from: [{ id: "supply", verb: "if the airway lining is inflamed, then", type: "causes" }],
      why: {
        beginner: "Infection makes the airway lining sore and fragile, so streaks of blood appear in phlegm.",
        student: "Acute bronchitis, pneumonia and exacerbations of COPD cause small-volume streaking. In bronchiectasis, chronic inflammation enlarges bronchial vessels, so bleeding can be large.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "A tumour erodes airway vessels",
      from: [{ id: "supply", verb: "if a tumour grows into the airway, then", type: "causes" }],
      why: {
        beginner: "A lung cancer has fragile blood vessels and can grow into larger ones.",
        student: "Central tumours, especially squamous cell carcinoma, grow into bronchi and bleed from friable tumour vessels; occasionally they erode a large artery.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "destruct",
      kind: "process",
      label: "Infection destroys lung tissue",
      from: [{ id: "supply", verb: "if infection breaks down lung tissue, then", type: "causes" }],
      why: {
        beginner: "Some infections, especially TB, eat holes in the lung and damage blood vessels in the walls of those holes.",
        student: "Tuberculosis, lung abscess and necrotising pneumonia form cavities whose walls contain exposed vessels; a fungal ball (aspergilloma) in an old cavity can cause recurrent bleeding.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Infarction, high pressure or vasculitis",
      from: [{ id: "supply", verb: "if the pulmonary vessels are damaged, then", type: "causes" }],
      why: {
        beginner: "A clot can kill a patch of lung, raised pressure from the heart can force blood into the air sacs, and inflamed vessels can leak.",
        student: "Pulmonary embolism with infarction; raised pulmonary venous pressure in mitral stenosis or pulmonary oedema; capillaritis in granulomatosis with polyangiitis or anti-GBM disease, which may also affect the kidneys (pulmonary-renal syndrome).",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "blood",
      kind: "symptom",
      label: "Coughing up blood: streaks or frank blood",
      from: [
        { id: "mucosa", verb: "causes", type: "causes" },
        { id: "tumour", verb: "causes", type: "causes" },
        { id: "destruct", verb: "causes", type: "causes" },
        { id: "vascular", verb: "causes", type: "causes" },
      ],
      predict: "How would you tell blood coughed from the lungs from blood vomited from the stomach?",
      why: {
        beginner: "Blood from the lungs is bright red and frothy and comes with coughing. Blood from the stomach is dark and comes with vomiting.",
        student: "Haemoptysis: coughed, bright red, frothy, alkaline, mixed with sputum. Haematemesis: vomited, dark or coffee-ground, acidic, with food. Ask about volume, duration, fever, weight loss, chest pain, breathlessness, anticoagulants and TB exposure.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Clubbing, lymph nodes or a swollen calf",
      from: [
        { id: "tumour", verb: "may show as clubbing or nodes", type: "reveals" },
        { id: "vascular", verb: "may show as a swollen calf or rash", type: "reveals" },
      ],
      why: {
        beginner: "Examining the hands, neck, legs and skin can point to cancer, a clot or an inflammatory disease.",
        student: "Clubbing and supraclavicular nodes: lung cancer. Unilateral calf swelling and tachycardia: PE. Saddle nose, purpuric rash, haematuria: vasculitis. Coarse crackles: bronchiectasis. Mitral facies and a diastolic murmur: mitral stenosis.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Chest radiograph: mass, cavity or a normal film",
      from: [
        { id: "tumour", verb: "may show as a mass on", type: "reveals" },
        { id: "destruct", verb: "may show as a cavity on", type: "reveals" },
      ],
      why: {
        beginner: "An X-ray can show a growth or a hole in the lung, but can be normal even when there is a serious cause.",
        student: "Mass, hilar enlargement or collapse: cancer. Upper lobe cavitation: TB. Air-crescent sign: aspergilloma. Diffuse shadowing: alveolar haemorrhage or oedema. A normal film does not exclude cancer or PE, so CT is needed when suspicion persists.",
      },
      claims: ["RSP-HMP-010"],
    },
    {
      id: "massive",
      kind: "complication",
      label: "Massive haemoptysis: airway flooding",
      from: [{ id: "blood", verb: "if heavy, leads to", type: "risk" }],
      why: {
        beginner: "A large bleed can fill the airways with blood, so the patient cannot breathe, even before much blood has been lost.",
        student: "The airways hold only a small volume, so a bleed that would be trivial elsewhere can flood them, causing asphyxiation and hypoxic arrest. Blood can also spill into the healthy lung.",
      },
      claims: ["RSP-HMP-010"],
    },
  ],
  mindMap: [
    { label: "Infection and inflammation", items: ["Acute bronchitis", "Pneumonia", "Bronchiectasis", "Tuberculosis", "Lung abscess", "Aspergilloma"] },
    { label: "Neoplasm", items: ["Lung cancer", "Bronchial carcinoid", "Metastases"] },
    { label: "Vascular", items: ["Pulmonary embolism", "Mitral stenosis", "Pulmonary oedema", "Arteriovenous malformation"] },
    { label: "Vasculitis and immune", items: ["Granulomatosis with polyangiitis", "Anti-GBM disease", "Systemic lupus erythematosus"] },
    { label: "Other", items: ["Anticoagulation or clotting disorder", "Trauma or procedures", "Inhaled foreign body"] },
    { label: "Mimics", items: ["Haematemesis", "Epistaxis", "Bleeding gums"] },
    { label: "Key tests", items: ["Chest radiograph", "FBC and clotting", "Urinalysis and renal function", "Sputum for acid-fast bacilli", "CT of the chest or CT pulmonary angiography", "Bronchoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Volume and character: streaks, clots, frank blood or pink froth", node: "blood" },
      { text: "Weight loss, night sweats, fever", node: "tumour", presents: ["weight-loss", "night-sweats", "fever"] },
      { text: "Sudden breathlessness and pleuritic chest pain", node: "vascular", presents: ["breathlessness", "pain-on-inspiration"] },
      { text: "Chronic cough with large volumes of purulent sputum", node: "mucosa", presents: ["cough"] },
      { text: "Nosebleeds, joint pains, rash or blood in the urine", node: "vascular", presents: ["epistaxis-presentation", "haematuria"] },
    ],
    signs: [
      { text: "Finger clubbing", node: "signs", presents: ["nail-abnormalities"] },
      { text: "Supraclavicular or cervical lymphadenopathy", node: "signs", presents: ["lymphadenopathy"] },
      { text: "Unilateral calf swelling, tachycardia, hypoxia", node: "signs", presents: ["swollen-limb-s"] },
      { text: "Coarse crackles or focal signs", node: "mucosa" },
    ],
    labs: [
      { text: "Chest radiograph: mass, cavity, consolidation or normal", node: "film" },
      { text: "Haematuria with a rising creatinine", node: "vascular" },
      { text: "Falling haemoglobin and hypoxaemia in a large bleed", node: "massive" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest radiograph", shows: "Mass, cavity, consolidation or diffuse shadowing; may be normal.", node: "film", claims: ["RSP-HMP-001", "RSP-HMP-020"] },
      { test: "Bloods: FBC, clotting, group and save, U&E, CRP", shows: "Blood loss, coagulopathy or anticoagulant effect, renal involvement, infection.", node: "massive", claims: ["RSP-HMP-020"] },
      { test: "Urinalysis", shows: "Blood and protein suggest a pulmonary-renal syndrome.", node: "vascular", claims: ["RSP-HMP-020"] },
      { test: "Oxygen saturation and, if unwell, arterial blood gas", shows: "Severity of gas exchange impairment.", node: "massive", claims: ["RSP-HMP-020"] },
    ],
    confirmatory: [
      {
        test: "Contrast-enhanced CT of the chest, or CT pulmonary angiography if PE is suspected",
        shows: {
          beginner: "A detailed scan finds growths, clots, damaged airways and bleeding vessels.",
          student: "Tumour and staging, bronchiectasis, cavities, PE, arteriovenous malformations and the bleeding site; CT angiography maps bronchial arteries before embolisation.",
        },
        node: "film",
        claims: ["RSP-HMP-020"],
      },
      { test: "Sputum for acid-fast bacilli, culture and TB molecular testing", shows: "Tuberculosis, for diagnosis and infection control.", node: "destruct", claims: ["RSP-HMP-020"] },
    ],
    definitive: [
      { test: "Bronchoscopy", shows: "Endobronchial tumour, the bleeding site, samples for histology and microbiology.", node: "tumour", claims: ["RSP-HMP-020"] },
      { test: "ANCA and anti-GBM antibodies", shows: "Vasculitis when alveolar haemorrhage or renal involvement is suspected.", node: "vascular", claims: ["RSP-HMP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Massive haemoptysis: ABCDE, call for senior, respiratory, anaesthetic and interventional radiology help; lie the patient with the bleeding side down; high-flow oxygen; large-bore access; crossmatch", claims: ["RSP-HMP-020"] },
      { action: "Stop anticoagulants and correct clotting; tranexamic acid is commonly used", claims: ["RSP-HMP-020"] },
    ],
    firstLine: [
      { action: "Stable patient aged 40 or over with unexplained haemoptysis, or with cancer risk factors: refer on the suspected lung cancer pathway", claims: ["RSP-HMP-001", "RSP-HMP-020"] },
      { action: "Treat the cause: antibiotics for infection, anticoagulation for PE once bleeding is judged acceptable, anti-tuberculous therapy with isolation for TB", claims: ["RSP-HMP-020"] },
    ],
    definitive: [
      { action: "Bronchial artery embolisation for significant or recurrent bleeding", claims: ["RSP-HMP-020"] },
      { action: "Treat the underlying disease: cancer treatment, immunosuppression for vasculitis, surgery for a localised source", claims: ["RSP-HMP-020"] },
    ],
    escalation: [
      { action: "Threatened airway: intubation, ideally with a large tube or isolation of the bleeding lung, by an experienced anaesthetist; bronchoscopy to control or localise; surgical resection if other measures fail", claims: ["RSP-HMP-020"] },
    ],
  },
  reasoning: [
    { answer: "The lungs have a low-pressure pulmonary circulation for gas exchange and a high-pressure bronchial supply for the airways; intact walls keep blood out of the airways." },
    { answer: "Mucosal inflammation, tumour invasion, tissue destruction by infection, or pulmonary vascular damage lets blood into the airways." },
    { answer: "Small bleeds signal disease; large bleeds flood the airways and cause asphyxiation before significant blood loss." },
    { answer: "Coughed bright red blood or streaked sputum, with clues such as weight loss, fever, pleuritic pain, calf swelling or haematuria." },
    { answer: "Most likely: acute bronchitis or pneumonia, bronchiectasis. Most dangerous: lung cancer, PE, TB, vasculitis with alveolar haemorrhage, massive haemoptysis from any cause." },
    { answer: "Large volumes, breathlessness or hypoxia, haemodynamic instability, anticoagulation, weight loss, smoking with age 40 or over, haematuria." },
    { answer: "Confirm the source is the lung, judge the volume and stability, protect the airway if needed, then find the cause with radiograph, CT and bronchoscopy." },
    { answer: "Volume of bleeding, age and smoking (cancer pathway), TB risk (isolation), renal involvement (vasculitis), and anticoagulation." },
  ],
  twist: {
    change: "A 28-year-old man has had a week of haemoptysis, worsening breathlessness and nosebleeds. His urine dipstick shows blood and protein, and his creatinine has doubled in a week.",
    consequence: "This is a pulmonary-renal syndrome, such as granulomatosis with polyangiitis or anti-GBM disease. It needs urgent ANCA and anti-GBM testing and same-day specialist renal and respiratory input, because the kidneys and lungs can fail quickly.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why massive haemoptysis is usually from the bronchial arteries, and why it kills by asphyxiation rather than blood loss.",
      prompt: "Compare the two circulations, then think about airway volume.",
      keyPoints: ["Bronchial arteries arise from the aorta at systemic pressure", "Chronic inflammation enlarges them", "Pulmonary circulation is low pressure", "The airways hold a small volume, so blood floods them"],
      model: "Bronchial arteries carry blood at systemic pressure and enlarge around chronic inflammation such as bronchiectasis and TB cavities, so their rupture bleeds briskly. The pulmonary circulation is low pressure. The conducting airways hold only a small volume, so a bleed far too small to cause shock can fill them and stop gas exchange.",
      rule: "Haemoptysis kills by drowning.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old man with known bronchiectasis coughs up several cupfuls of bright red blood in an hour. He is breathless with saturations of 88%.",
      prompt: "What is the immediate danger, and how should he be positioned?",
      keyPoints: ["Massive haemoptysis", "Risk of airway flooding and asphyxiation", "Lie with the bleeding side down", "Senior, anaesthetic and interventional radiology help"],
      model: "Massive haemoptysis threatening his airway. Lie him with the bleeding side down to protect the other lung, give high-flow oxygen, get large-bore access and crossmatch, and call senior, anaesthetic and interventional radiology help for airway protection and bronchial artery embolisation.",
      answerLabel: "Massive haemoptysis",
      rule: "Bleeding lung down.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old man recently arrived from a country with a high TB prevalence. He has two months of cough with blood-streaked sputum, night sweats and weight loss. His chest radiograph shows right upper lobe cavitation.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Pulmonary tuberculosis", why: "Correct. Upper lobe cavitation with systemic symptoms and an epidemiological risk." },
        { text: "Pulmonary embolism", why: "Sudden onset, pleuritic pain, no cavitation over months.", errorType: "discrimination" },
        { text: "Acute bronchitis", why: "Self-limiting within weeks and no cavitation.", errorType: "discrimination" },
        { text: "Mitral stenosis", why: "Would cause pulmonary congestion, not cavitation.", errorType: "knowledge" },
        { text: "Granulomatosis with polyangiitis", why: "Can cause cavitating nodules, but the setting and upper lobe cavity favour TB.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Night sweats, weight loss and upper lobe cavitation point to TB. Isolate and send sputum for acid-fast bacilli and molecular testing.",
      rule: "Cavity, sweats, risk: TB until proved otherwise.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old smoker has had two episodes of blood-streaked sputum. He is well, examination is normal and a chest radiograph is reported as normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "CT of the chest under the suspected cancer pathway", why: "Correct. A normal radiograph does not exclude cancer when suspicion is high." },
        { text: "Reassure and discharge", why: "A smoker over 40 with haemoptysis needs further imaging.", errorType: "threshold" },
        { text: "Repeat chest radiograph in six months", why: "Delays a possible cancer diagnosis.", errorType: "sequencing" },
        { text: "Spirometry", why: "Does not investigate the bleeding.", errorType: "knowledge" },
        { text: "Empirical antibiotics only", why: "No evidence of infection; risks missing cancer.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Central tumours can hide behind the heart or hila on a plain film. Persistent suspicion needs CT and often bronchoscopy.",
      rule: "Normal film, high suspicion: CT.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old with massive haemoptysis from a known left lower lobe tumour is becoming hypoxic.",
      lead: "What is the best immediate position for the patient?",
      options: [
        { text: "Lying on the left side", why: "Correct. Bleeding side down keeps blood out of the good lung." },
        { text: "Lying on the right side", why: "Lets blood run into the healthy right lung.", errorType: "mechanism" },
        { text: "Flat on the back", why: "Blood can spread to both lungs and the patient may aspirate.", errorType: "application" },
        { text: "Head down tilt", why: "Not a recognised position for haemoptysis.", errorType: "knowledge" },
        { text: "Sitting bolt upright without side positioning", why: "Does not protect the healthy lung.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Positioning the bleeding lung dependent uses gravity to protect the other lung while definitive control is arranged.",
      rule: "Bleeding side down.",
      safetyCritical: true,
    },
  },
  levels: {
    "Two circulations supply the lungs": { beginner: "The lungs have two blood supplies" },
    "Inflamed airway mucosa bleeds": { beginner: "A sore airway lining bleeds" },
    "A tumour erodes airway vessels": { beginner: "A cancer bleeds into the airway" },
    "Infection destroys lung tissue": { beginner: "Infection makes holes in the lung" },
    "Infarction, high pressure or vasculitis": { beginner: "Clots, back pressure or inflamed vessels" },
    "Coughing up blood: streaks or frank blood": { beginner: "Coughing up blood" },
    "Clubbing, lymph nodes or a swollen calf": { beginner: "Clues in the hands, neck and legs" },
    "Chest radiograph: mass, cavity or a normal film": { beginner: "A chest X-ray may show the cause" },
    "Massive haemoptysis: airway flooding": { beginner: "A large bleed floods the airways" },
  },
  enquiry: {
    opening: "A good number of people who cough up blood have no cause found, even after a scan and a camera test.",
    questions: [
      {
        question: "What does it mean when haemoptysis is labelled cryptogenic after full investigation?",
        status: "debated",
        answer: {
          beginner: "Sometimes no cause is found. Most of these people do well, but some need to be checked again if the bleeding comes back.",
          student: "After normal CT and bronchoscopy, many patients have no further bleeding and a good outlook. Possible explanations include minor mucosal bleeding from infection that has healed, small vascular abnormalities, or a cause not visible on imaging.",
          advanced: "How long to follow patients with cryptogenic haemoptysis, and whether repeat imaging finds cancers missed the first time, is debated; smoking history and recurrent bleeding raise concern. Bronchial artery abnormalities seen on CT angiography in some patients suggest that a proportion have a vascular source.",
        },
        discriminate: "Follow-up cohorts recording later diagnoses, stratified by smoking history and imaging technique, would show how often a cause emerges.",
        limits: "Older studies used less sensitive imaging, so rates of later diagnosis may not apply to modern CT.",
        claims: ["RSP-HMP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-HMP-010", text: "Bronchial and pulmonary circulations; mucosal, neoplastic, destructive, vascular and immune mechanisms of haemoptysis; distinguishing haemoptysis from haematemesis; examination clues; chest radiograph findings and limitations; massive haemoptysis and asphyxiation; cryptogenic haemoptysis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-HMP-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for lung cancer if the chest X-ray suggests lung cancer or the person is 40 or over with unexplained haemoptysis; offer an urgent direct access chest X-ray at 40 and over with 2 or more unexplained symptoms (cough, fatigue, breathlessness, chest pain, weight loss, appetite loss), or 1 or more if they have ever smoked; consider one at 40 and over for persistent or recurrent chest infection, clubbing, supraclavicular or persistent cervical lymphadenopathy, chest signs of lung cancer or thrombocytosis.", source: "nice-ng12", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "RSP-HMP-020", text: "Chest radiograph, bloods, urinalysis and oxygen assessment; contrast CT or CT pulmonary angiography; sputum testing for TB; bronchoscopy; ANCA and anti-GBM testing; suspected lung cancer pathway referral for unexplained haemoptysis at age 40 or over; massive haemoptysis care with bleeding side down, oxygen, access, crossmatch, reversal of anticoagulation and tranexamic acid; treating the cause; bronchial artery embolisation; airway protection, bronchoscopy and surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
