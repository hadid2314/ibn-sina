import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * COVID-19 (infection with SARS-CoV-2). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Guidance for this condition changes often and must be checked before any clinical use.
 */
export const covid19: TopicPage = {
  slug: "covid-19",
  vignette: {
    text:
      "A 71-year-old man with type 2 diabetes and obesity has had fever, a dry cough, aching muscles and loss of taste for eight days. He was improving until yesterday, when he became breathless walking to the bathroom. He is talking in full sentences and says he feels 'not too bad'. Respiratory rate 26 per minute, oxygen saturation 87% on air, temperature 38.4 °C. A chest radiograph shows patchy shadowing at the edges of both lower zones. Lymphocytes are low and C-reactive protein is 142 mg/L.",
    question: "Why has he worsened in the second week, just as the virus should be clearing?",
    reveal:
      "COVID-19 pneumonitis. The first week is driven by viral replication in the airways. In a minority, the second week brings an excessive inflammatory response in the lungs that floods and damages the air sacs, so oxygen falls, sometimes with surprisingly little distress. Because this phase is the body's response rather than the virus itself, controlled oxygen and dexamethasone help; he also needs clot prevention and close monitoring for escalation.",
  },
  summary: {
    beginner:
      "COVID-19 is an infection caused by a coronavirus that spreads through the air when people breathe, talk and cough. For most people, especially those who are vaccinated, it is like a cold or flu: fever, cough, sore throat, tiredness, sometimes loss of smell or taste. In some older or medically vulnerable people the lungs become inflamed about a week in and oxygen levels fall. Vaccination prevents most severe illness. Hospital treatment is oxygen and a steroid that calms the inflammation.",
    student:
      "Coronavirus disease 2019 (COVID-19) is caused by severe acute respiratory syndrome coronavirus 2 (SARS-CoV-2), an enveloped RNA virus spread by respiratory droplets and aerosols. The spike protein binds angiotensin-converting enzyme 2 (ACE2) on respiratory epithelium. Most illness is mild: fever, cough, sore throat, coryza, myalgia, fatigue, headache, anosmia or altered taste, sometimes diarrhoea. Risk of severe disease rises with age, immunosuppression, obesity, diabetes, chronic heart, lung or kidney disease, pregnancy and being unvaccinated. Deterioration, typically in the second week, is a viral pneumonitis with hypoxaemia that can progress to acute respiratory distress syndrome (ARDS), with a raised risk of venous and arterial thrombosis. Diagnosis is by polymerase chain reaction (PCR) or lateral flow antigen test. Management: supportive care for mild illness; antivirals early for people at highest risk; in hospital, oxygen to target saturations, dexamethasone for those who need supplemental oxygen, venous thromboembolism (VTE) prophylaxis, and immunomodulators (an interleukin-6 inhibitor or baricitinib) and respiratory support for severe disease. Antibiotics only if bacterial infection is suspected.",
    advanced:
      "Severity reflects host response as much as viral load: delayed or impaired type I interferon signalling permits early replication and is followed by a dysregulated myeloid inflammatory phase, endothelial injury and immunothrombosis. This two-phase model explains why antivirals work early and immunosuppression works late, and why corticosteroids do not help, and may harm, patients who do not need oxygen. The picture is shifting: population immunity and later variants have made lower respiratory tract disease much less common, so thresholds and benefits established early in the pandemic may not transfer directly. Persistent symptoms after infection (long COVID) have no single agreed mechanism.",
  },
  normal: {
    beginner: "Air reaches millions of tiny thin-walled sacs in the lungs, where oxygen crosses into the blood. The nose and airways trap and clear most viruses before they get that far.",
    student:
      "Gas exchange needs ventilated alveoli matched to perfused capillaries across a thin barrier of type I pneumocytes and endothelium; type II pneumocytes make surfactant. Mucociliary clearance, interferons and later antibody and T cells clear respiratory viruses. ACE2 normally degrades angiotensin II.",
    advanced: "Hypoxic pulmonary vasoconstriction diverts blood from poorly ventilated units; its failure contributes to hypoxaemia that is out of proportion to lung stiffness early in COVID-19 pneumonitis.",
  },
  keyPoints: [
    "Mostly a mild upper respiratory illness; vaccination protects against severe disease.",
    "Watch the second week: new breathlessness or falling saturations means pneumonitis.",
    "Saturations can be low with little distress: measure them.",
    "Dexamethasone only for patients who need supplemental oxygen.",
    "Raised clot risk: VTE prophylaxis in hospital; think pulmonary embolism if hypoxia is out of proportion.",
    "Early antivirals are for people at highest risk, started within days of symptoms.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Inhaled SARS-CoV-2 in a susceptible person",
      why: {
        beginner: "The virus is breathed in from the air around an infected person, more easily indoors and close up.",
        student: "Droplet and aerosol spread, including from people before symptoms start. Severe disease risk: older age, immunosuppression, comorbidity, pregnancy and no vaccination.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Spike protein binds ACE2; virus replicates in the upper airway",
      from: [{ id: "exposure", verb: "allows", type: "causes" }],
      why: {
        beginner: "A spike on the virus fits a lock on cells in the nose and throat. The virus gets in and copies itself.",
        student: "Entry needs ACE2 and priming of spike by host proteases such as TMPRSS2. Viral load peaks around symptom onset, which is why people are most infectious early.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "urti",
      kind: "symptom",
      label: "Fever, cough, sore throat, myalgia, loss of smell or taste",
      from: [{ id: "entry", verb: "and the interferon response cause", type: "causes" }],
      why: {
        beginner: "Most of the early symptoms are the body's alarm chemicals working. Smell goes because the supporting cells around the smell nerves are infected.",
        student: "Cytokines give fever and myalgia. Anosmia follows infection of sustentacular cells of the olfactory epithelium rather than neurons, and was more common with early variants.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Positive PCR or lateral flow antigen test",
      from: [{ id: "entry", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "A nose or throat swab finds the virus's genetic material (PCR) or its proteins (lateral flow).",
        student: "PCR is more sensitive and stays positive longer; antigen tests are positive when viral load is high and so track infectiousness. Lymphopenia is common in more severe illness.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Second week: spread to alveoli and a dysregulated inflammatory response",
      from: [{ id: "entry", verb: "in a minority progresses to", type: "causes" }],
      predict: "By day 8 the amount of virus is falling, yet this patient is getting worse. What is now doing the damage, and what kind of drug might help?",
      why: {
        beginner: "In some people the immune system over-reacts in the lungs about a week in. The damage now comes more from the reaction than from the virus.",
        student: "Infected type II pneumocytes and activated macrophages drive interleukin-6 and other cytokines; CRP, ferritin and D-dimer rise. This phase responds to immunosuppression, not antivirals.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "hypoxia",
      kind: "sign",
      label: "Hypoxaemia with bilateral peripheral infiltrates",
      from: [{ id: "inflam", verb: "floods and damages alveoli, causing", type: "causes" }],
      why: {
        beginner: "Fluid and inflammation fill the air sacs, so less oxygen reaches the blood. Some people do not feel as breathless as their numbers suggest.",
        student: "Diffuse alveolar damage with oedema and hyaline membranes; shunt and ventilation-perfusion mismatch. Early lung compliance can be near normal, so the work of breathing, and distress, lag behind the fall in saturation.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Endothelial injury and thrombosis: VTE, stroke, myocardial injury",
      from: [{ id: "inflam", verb: "activates endothelium and coagulation, causing", type: "risk" }],
      why: {
        beginner: "The inflammation makes the blood stickier and irritates vessel linings, so clots form more easily.",
        student: "Immunothrombosis: pulmonary microthrombi and macrovascular deep vein thrombosis and pulmonary embolism, with raised D-dimer. Sudden worsening of hypoxia should prompt a search for pulmonary embolism.",
      },
      claims: ["INF-COV-010"],
    },
    {
      id: "ards",
      kind: "complication",
      label: "ARDS, respiratory failure and multi-organ failure",
      from: [{ id: "hypoxia", verb: "can progress to", type: "risk" }],
      why: "Worsening diffuse alveolar damage needs escalating respiratory support. Acute kidney injury, secondary bacterial or fungal infection and shock add to mortality.",
      claims: ["INF-COV-010"],
    },
    {
      id: "long",
      kind: "complication",
      label: "Persistent symptoms after infection (long COVID)",
      from: [{ id: "entry", verb: "is followed in some by", type: "risk" }],
      why: {
        beginner: "Some people have tiredness, breathlessness or poor concentration for months afterwards. Why is not fully understood.",
        student: "Fatigue, breathlessness, cognitive difficulty, palpitations and post-exertional symptom worsening, also after mild infection. Proposed mechanisms include viral persistence, immune dysregulation, microvascular and autonomic dysfunction.",
      },
      uncertain: true,
      claims: ["INF-COV-010"],
    },
  ],
  mindMap: [
    { label: "Risk of severe disease", items: ["Older age", "Immunosuppression", "Obesity and diabetes", "Chronic heart, lung, kidney disease", "Pregnancy", "Unvaccinated"] },
    { label: "Symptoms", items: ["Fever", "Cough", "Sore throat and coryza", "Myalgia and fatigue", "Anosmia, altered taste", "Diarrhoea", "Breathlessness (later)"] },
    { label: "Markers of severity", items: ["Low oxygen saturation", "Raised respiratory rate", "Lymphopenia", "High CRP, ferritin, D-dimer", "Bilateral infiltrates"] },
    { label: "Treatment", items: ["Supportive care", "Early antivirals if high risk", "Oxygen", "Dexamethasone", "Interleukin-6 inhibitor or baricitinib", "VTE prophylaxis", "Respiratory support"] },
    { label: "Complications", items: ["ARDS", "Pulmonary embolism", "Myocarditis", "Acute kidney injury", "Secondary infection", "Long COVID", "Paediatric inflammatory multisystem syndrome"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, cough, sore throat and runny nose", node: "urti", presents: ["fever", "cough", "sore-throat"] },
      { text: "Aching muscles, headache and marked tiredness", node: "urti", presents: ["muscle-pain-myalgia", "fatigue", "headache"] },
      { text: "Loss or change of smell and taste", node: "urti", presents: ["anosmia"] },
      { text: "Breathlessness developing around the second week", node: "hypoxia", presents: ["breathlessness"] },
      { text: "Older or frail people: new confusion, falls or reduced mobility without fever", node: "hypoxia", presents: ["confusion-acute-and-chronic"] },
      { text: "Pleuritic chest pain or a swollen calf", node: "clot", presents: ["pain-on-inspiration", "swollen-limb-s"] },
    ],
    signs: [
      { text: "Low oxygen saturation, sometimes with little distress; raised respiratory rate", node: "hypoxia", presents: ["deteriorating-patient"] },
      { text: "Fine bilateral crackles, or a chest that sounds normal", node: "hypoxia" },
      { text: "Exhaustion, cyanosis, inability to complete sentences: impending respiratory failure", node: "ards", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Positive PCR or antigen test", node: "test" },
      { text: "Lymphopenia; raised CRP, ferritin, lactate dehydrogenase and D-dimer in severe disease", node: "inflam" },
      { text: "Chest radiograph: bilateral, peripheral, lower-zone opacities", node: "hypoxia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations with pulse oximetry, and a clinical assessment of risk",
        shows: {
          beginner: "The oxygen reading is the most important number. It can be low even when the person looks comfortable.",
          student: "Saturation and respiratory rate define severity and the need for admission. Pulse oximeters may overestimate saturation in people with darker skin, so act on trends and the whole picture.",
        },
        node: "hypoxia",
        claims: ["INF-COV-020"],
      },
      { test: "SARS-CoV-2 PCR or lateral flow antigen test (with influenza and other respiratory virus testing where it changes management)", shows: "Confirms infection; needed before antiviral or immunomodulator treatment.", node: "test", claims: ["INF-COV-020"] },
    ],
    confirmatory: [
      { test: "In hospital: FBC, renal and liver function, CRP, glucose, and a chest radiograph", shows: "Lymphopenia and raised inflammatory markers with bilateral infiltrates support pneumonitis; baseline organ function guides drug choice.", node: "inflam", claims: ["INF-COV-020"] },
      { test: "Arterial blood gas if saturations are low or the patient is tiring", shows: "Degree of hypoxaemia and whether carbon dioxide is rising.", node: "hypoxia", claims: ["INF-COV-020"] },
    ],
    definitive: [
      { test: "CT pulmonary angiography if hypoxia is out of proportion or worsens suddenly", shows: "Pulmonary embolism; the same scan shows ground-glass change. D-dimer is often raised by the infection alone, so it does not rule embolism in.", node: "clot", claims: ["INF-COV-020"] },
      { test: "Blood and sputum cultures, procalcitonin where used, ECG and troponin as indicated", shows: "Secondary bacterial infection and cardiac involvement. Bacterial co-infection at presentation is uncommon.", node: "ards", claims: ["INF-COV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Hypoxaemic patient: controlled oxygen titrated to target saturations, senior review, and infection prevention precautions (isolation or cohorting, appropriate protective equipment)", claims: ["INF-COV-020"] },
      { action: "Agree a treatment escalation plan early with the patient and family", claims: ["INF-COV-020"] },
    ],
    firstLine: [
      { action: "Mild illness at home: rest, fluids, paracetamol or ibuprofen for symptoms, stay away from vulnerable people, and clear advice to seek help for breathlessness or worsening after the first week", claims: ["INF-COV-020"] },
      { action: "People at highest risk of progression who do not need oxygen: an antiviral started within days of symptom onset (nirmatrelvir with ritonavir is the usual first choice; check drug interactions)", claims: ["INF-COV-001", "INF-COV-020"] },
      { action: "Needing supplemental oxygen: dexamethasone 6 mg once a day, by mouth where possible, for up to 10 days (prednisolone 40 mg or intravenous hydrocortisone 50 mg 8-hourly if dexamethasone cannot be used); do not give corticosteroids for COVID-19 to patients who do not need oxygen", claims: ["INF-COV-001"] },
      { action: "Inpatients needing oxygen, CPAP, non-invasive or mechanical ventilation: a standard prophylactic dose of low molecular weight heparin within 14 hours of admission unless bleeding risk is increased", claims: ["INF-COV-001"] },
    ],
    definitive: [
      { action: "Needing oxygen or ventilation while on a corticosteroid: tocilizumab (an interleukin-6 inhibitor) is an option in adults; consider baricitinib from age 2 if tocilizumab cannot be used, or added if deteriorating on it", claims: ["INF-COV-001"] },
      { action: "Prevention: vaccination offered by age and clinical risk group", claims: ["INF-COV-020"] },
    ],
    escalation: [
      { action: "Rising oxygen requirement: awake prone positioning, high-flow nasal oxygen or continuous positive airway pressure, and early critical care referral for those suitable for ventilation", claims: ["INF-COV-020"] },
      { action: "Antibiotics only when there is clinical or microbiological evidence of bacterial infection", claims: ["INF-COV-001"] },
      { action: "Symptoms lasting beyond 12 weeks: assess for other causes and refer for multidisciplinary rehabilitation", claims: ["INF-COV-020"] },
    ],
  },
  reasoning: [
    { answer: "Airway defences and interferons clear most respiratory viruses in the upper tract; alveoli exchange gas across a thin, dry barrier." },
    { answer: "SARS-CoV-2 enters cells through ACE2, replicates in the upper airway and, in a minority, reaches the alveoli and triggers an excessive inflammatory response." },
    { answer: "Diffuse alveolar damage causes hypoxaemia and can progress to ARDS; endothelial activation causes thrombosis; other organs may fail." },
    { answer: "A flu-like upper respiratory illness in most; new breathlessness and low saturations in the second week in those who deteriorate; confusion or falls in frail people." },
    { answer: "Influenza and other viral infections, bacterial pneumonia, pulmonary embolism, heart failure, exacerbation of asthma or COPD, and other causes of sepsis." },
    { answer: "Saturations below target, rising respiratory rate, exhaustion, confusion, chest pain or sudden worsening that suggests pulmonary embolism." },
    { answer: "Match the treatment to the phase: antivirals early for those at high risk, oxygen and immunosuppression for the inflammatory phase, and anticoagulant prophylaxis throughout admission." },
    { answer: "Need for oxygen (start a steroid), immunosuppression (prolonged infection, earlier antivirals), pregnancy, drug interactions with ritonavir, and the ceiling of care agreed with the patient." },
  ],
  twist: {
    change: "The same man has saturations of 96% on air on day 8 and feels a little better.",
    consequence: "He does not need oxygen, so dexamethasone is not indicated and may do harm. He is managed at home with safety-net advice, and should be considered for an antiviral only if within the treatment window and in a highest-risk group.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why dexamethasone benefits a patient with COVID-19 who needs oxygen in the second week but not one with mild illness on day 2.",
      prompt: "What is driving the illness in each phase?",
      keyPoints: ["Early phase: viral replication, controlled by interferon and adaptive immunity", "Late phase: dysregulated host inflammation in the lungs", "Steroids suppress the damaging inflammation", "Given early they blunt antiviral immunity with no inflammation to treat"],
      model: "Early illness is driven by viral replication, and the host immune response is what contains it; a corticosteroid at this point suppresses helpful immunity. In those who deteriorate, lung injury in the second week is driven mainly by an excessive inflammatory response, when viral load is already falling, so dampening that response with a corticosteroid reduces lung damage and death.",
      rule: "Antivirals early, steroids late and only on oxygen.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman on day 9 of a confirmed viral respiratory infection says she feels 'a bit puffed'. She is chatting comfortably. Saturation is 88% on air and respiratory rate 24 per minute.",
      prompt: "What is happening and what should you do?",
      keyPoints: ["Second-week pneumonitis", "Hypoxaemia out of proportion to distress", "Needs hospital assessment and oxygen", "Corticosteroid now indicated; consider pulmonary embolism"],
      model: "She has hypoxaemic pneumonitis despite looking well. She needs urgent hospital assessment, controlled oxygen, a chest radiograph and bloods, dexamethasone because she needs oxygen, VTE prophylaxis and consideration of pulmonary embolism.",
      answerLabel: "Hypoxaemic COVID-19 pneumonitis",
      rule: "Trust the oximeter, not the smile.",
    },
    q3: {
      kind: "management",
      stem: "A 74-year-old man admitted with COVID-19 has saturations of 89% on air, corrected to 94% on 2 L/min of oxygen. CRP is 110 mg/L and the chest radiograph shows bilateral infiltrates.",
      lead: "Which medicine has the best evidence for reducing his risk of death?",
      options: [
        { text: "Dexamethasone", why: "Correct. A corticosteroid reduces mortality in patients who need supplemental oxygen." },
        { text: "Co-amoxiclav", why: "Antibiotics do not treat viral pneumonitis; bacterial co-infection is uncommon at presentation.", errorType: "mechanism" },
        { text: "Hydroxychloroquine", why: "Shown to be ineffective.", errorType: "knowledge" },
        { text: "Treatment-dose anticoagulation for all", why: "Prophylactic dosing is standard; treatment doses are for confirmed or strongly suspected thrombosis.", errorType: "threshold" },
        { text: "Nebulised salbutamol", why: "There is no bronchospasm to treat.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Need for oxygen marks the inflammatory phase, where a corticosteroid lowers mortality. He also needs VTE prophylaxis and monitoring for escalation.",
      rule: "On oxygen: give the steroid.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 58-year-old woman in hospital with COVID-19 pneumonitis was stable on 2 L/min of oxygen. On day 5 of admission she suddenly needs 10 L/min, with pleuritic chest pain and a heart rate of 124. Her chest radiograph is unchanged.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Pulmonary embolism", why: "Correct. Sudden deterioration with pleuritic pain, tachycardia and an unchanged radiograph in a prothrombotic illness." },
        { text: "Progression of pneumonitis", why: "Usually gradual with worsening infiltrates.", errorType: "discrimination" },
        { text: "Hospital-acquired pneumonia", why: "Would bring new consolidation, purulent sputum and fever over a day or more.", errorType: "discrimination" },
        { text: "Anxiety", why: "Does not cause a large new oxygen requirement.", errorType: "reading" },
        { text: "Pulmonary oedema from fluid overload", why: "Would show on the radiograph and does not cause pleuritic pain.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "COVID-19 raises thrombotic risk. Abrupt worsening without radiographic change calls for CT pulmonary angiography; D-dimer alone is not discriminating.",
      rule: "Sudden hypoxia, same radiograph: think embolism.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old kidney transplant recipient has two days of fever and cough with a positive antigen test. Saturation is 98% on air and she is otherwise well.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent assessment for early antiviral treatment", why: "Correct. She is at highest risk and within the treatment window; ritonavir interactions with her immunosuppressants need specialist checking." },
        { text: "Dexamethasone", why: "Not indicated without an oxygen requirement.", errorType: "threshold" },
        { text: "Reassure and review only if she becomes breathless", why: "Misses the window in which antivirals prevent progression.", errorType: "sequencing" },
        { text: "Oral amoxicillin", why: "No evidence of bacterial infection.", errorType: "mechanism" },
        { text: "Stop all her immunosuppressants", why: "Risks rejection; changes are made by the transplant team.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Immunosuppressed patients clear the virus poorly and benefit most from early antivirals. Nirmatrelvir with ritonavir interacts strongly with calcineurin inhibitors, so the choice of agent needs specialist advice.",
      rule: "High risk and early: think antiviral, check interactions.",
    },
  },
  levels: {
    "Inhaled SARS-CoV-2 in a susceptible person": { beginner: "The virus is breathed in" },
    "Spike protein binds ACE2; virus replicates in the upper airway": { beginner: "It enters nose and throat cells and copies itself" },
    "Fever, cough, sore throat, myalgia, loss of smell or taste": { beginner: "Fever, cough, aches, lost smell" },
    "Positive PCR or lateral flow antigen test": { beginner: "A swab test is positive" },
    "Second week: spread to alveoli and a dysregulated inflammatory response": { beginner: "In week two the lungs can over-react" },
    "Hypoxaemia with bilateral peripheral infiltrates": { beginner: "Low oxygen and shadows on both lungs" },
    "Endothelial injury and thrombosis: VTE, stroke, myocardial injury": { beginner: "Blood clots form more easily" },
    "ARDS, respiratory failure and multi-organ failure": { beginner: "The lungs and other organs can fail" },
    "Persistent symptoms after infection (long COVID)": { beginner: "Some stay unwell for months" },
  },
  enquiry: {
    opening: "Millions of people have had symptoms for months after an infection that, for many of them, was mild. Medicine can describe this far better than it can explain it.",
    questions: [
      {
        question: "What causes long COVID?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. Ideas include small amounts of virus lingering, the immune system staying switched on, and problems with tiny blood vessels or the nerves that control heart rate. It may be several different conditions with similar symptoms.",
          student: "Proposed mechanisms include persistence of virus or viral antigen in tissues, ongoing immune activation and autoimmunity, reactivation of latent herpesviruses, microvascular and endothelial dysfunction, and autonomic dysfunction. Organ damage from severe acute illness and deconditioning account for some cases but not for the many that follow mild infection. Vaccination before infection appears to lower the risk.",
          advanced: "The syndrome is heterogeneous and defined by symptoms, so cohorts mix distinct processes; reported biomarker differences are group-level and have not produced a diagnostic test. Overlap with other post-infectious syndromes and with myalgic encephalomyelitis suggests a shared, older biology that was under-studied before the pandemic. No disease-modifying treatment has been established.",
        },
        discriminate: "If viral persistence is central, antiviral treatment in established long COVID should improve symptoms in trials; if immune dysregulation is central, it should not, and immunomodulation might.",
        limits: "Definitions vary between studies, control groups are often poorly matched, and most mechanistic studies are small and cross-sectional.",
        claims: ["INF-COV-010"],
      },
    ],
  },
  sources: [S.ng191, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-COV-010", text: "SARS-CoV-2 transmission and ACE2-mediated entry; viral kinetics and the two-phase model of early viral replication and later host-driven inflammation; mechanisms of anosmia, hypoxaemia with preserved compliance, diffuse alveolar damage and immunothrombosis; clinical features, risk factors for severe disease and laboratory and radiographic findings; complications including ARDS, thrombosis, secondary infection and long COVID with its proposed mechanisms; differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-COV-001", text: "NICE NG191: nirmatrelvir plus ritonavir is an option for adults who do not need oxygen and are at increased risk of progression (molnupiravir only if it is unsuitable; remdesivir in hospital for high-risk adults); offer dexamethasone (6 mg once daily for up to 10 days; prednisolone or hydrocortisone if unavailable) to people who need supplemental oxygen, and do not use corticosteroids for COVID-19 in people who do not; tocilizumab is an option for adults on corticosteroids needing oxygen or ventilation; consider baricitinib from age 2 in hospital on oxygen after or with corticosteroids; no antibiotics unless bacterial co-infection is suspected; do not use azithromycin, colchicine, doxycycline (community), ivermectin or vitamin D to treat COVID-19; standard prophylactic LMWH within 14 hours of admission for those needing oxygen or ventilatory support without increased bleeding risk; troponin, NT-proBNP and ECG if myocardial injury is suspected.", source: "nice-ng191", locator: "Recommendations 4.1.1-4.12.1, 5.1.1-5.3.2", review: "unreviewed" },
    { id: "INF-COV-020", text: "Pulse oximetry and risk assessment, testing, hospital bloods, chest radiograph, blood gas, CT pulmonary angiography, oxygen targets, infection prevention, escalation plans, home care advice, awake prone positioning, high-flow oxygen and CPAP, vaccination and post-COVID-19 syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
