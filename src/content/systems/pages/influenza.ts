import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Influenza: seasonal illness, antigenic drift and shift, complications, antivirals and vaccination.
 * Teaching draft, not clinically reviewed. Fast pass: investigation and management are general UK
 * teaching and are not yet checked against UK guidance.
 */
export const influenza: TopicPage = {
  slug: "influenza",
  vignette: {
    text:
      "In January a 71-year-old man with chronic obstructive pulmonary disease became ill over a few hours with shivering, a temperature of 39 °C, a pounding headache, aching in every muscle and a dry cough. His grandchildren had been off school unwell the week before. He began to pick up on day four, but on day six the fever has returned, he is bringing up thick rusty sputum and he is breathless at rest, with crackles at the right base.",
    question: "What was the first illness, and why has he worsened again just as he seemed to be recovering?",
    reveal:
      "Influenza followed by secondary bacterial pneumonia. The virus strips the ciliated lining of the airways, so bacteria carried in the nose and throat reach the lungs and are not cleared. A second fever after initial improvement is the classic pattern. He needs assessment of severity, a chest X-ray, oxygen as required and antibiotics that cover Streptococcus pneumoniae and Staphylococcus aureus, with admission likely given his lung disease.",
  },
  summary: {
    beginner:
      "Flu is a winter infection of the nose, throat and lungs caused by the influenza virus. It comes on suddenly with high fever, aching muscles, headache and a dry cough, and is much more severe than a cold. Most people recover in about a week with rest and fluids. Older people, pregnant women and those with long-term illnesses can develop pneumonia, so they are offered a vaccine every autumn.",
    student:
      "Influenza A and B are RNA viruses spread by respiratory droplets, with an incubation period of 1 to 4 days. Surface haemagglutinin (H) mediates entry and neuraminidase (N) release. Small mutations (antigenic drift) cause yearly epidemics and require an annual vaccine; reassortment of gene segments in influenza A (antigenic shift) causes pandemics. The illness is abrupt fever, myalgia, headache, dry cough and prostration. Diagnosis is clinical in the community when influenza is circulating, with polymerase chain reaction (PCR) on a respiratory swab in hospital. Complications: primary viral and secondary bacterial pneumonia, exacerbations of asthma and chronic obstructive pulmonary disease (COPD), otitis media, myocarditis and encephalitis. Treatment is supportive, with a neuraminidase inhibitor (oseltamivir, or inhaled zanamivir) for people in at-risk groups or with severe illness, started within 48 hours of onset. Prevention is annual vaccination of those at risk.",
    advanced:
      "Systemic symptoms reflect interferon and cytokine release, not viraemia. Severity is bimodal by host: extremes of age, pregnancy and chronic disease dominate seasonal deaths, whereas some pandemic strains have caused severe disease in young adults. Vaccine effectiveness varies from year to year with the match between vaccine and circulating strains and is lower in older people, which is the reason for adjuvanted or high-dose vaccines in that group and for vaccinating children, who drive transmission.",
  },
  normal: {
    beginner: "The airways are lined with cells that carry tiny moving hairs. These sweep a layer of sticky mucus, with trapped germs and dust, up and out of the lungs.",
    student:
      "Ciliated respiratory epithelium and mucus form the mucociliary escalator. Secretory IgA, interferons and alveolar macrophages provide early defence, and neutralising antibody against a virus's surface proteins gives strain-specific protection.",
    advanced: "Human influenza viruses bind sialic acid with an alpha-2,6 linkage, abundant in the upper airway; avian strains prefer alpha-2,3 linkages found deeper in the human lung, which limits their transmission but not their severity.",
  },
  keyPoints: [
    "Abrupt fever, myalgia, headache and dry cough in winter: influenza, not a cold.",
    "Improving, then a second fever with purulent sputum: secondary bacterial pneumonia.",
    "Antivirals are for at-risk or severely ill patients and work best within 48 hours of onset.",
    "Drift gives yearly epidemics; shift gives pandemics.",
    "Annual vaccination for those aged 65 and over, clinical risk groups, pregnant women, children and health workers.",
  ],
  mechanism: [
    {
      id: "droplet",
      kind: "trigger",
      label: "Inhaled droplets carrying a drifted influenza strain",
      why: {
        beginner: "The virus spreads in coughs and sneezes and on hands. It changes a little every year, so last year's immunity only partly works.",
        student: "Droplet, aerosol and contact spread. Antigenic drift in H and N lets the virus evade existing antibody; people are infectious from about a day before symptoms.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "entry",
      kind: "process",
      label: "Haemagglutinin binds airway cells; virus replicates and is released by neuraminidase",
      from: [{ id: "droplet", verb: "deliver virus, whose", type: "causes" }],
      why: {
        beginner: "One protein on the virus lets it latch on and get into airway cells. Another cuts the new viruses free so they can spread to the next cells.",
        student: "H binds sialic acid on respiratory epithelium and mediates fusion; the segmented RNA genome replicates in the nucleus; N cleaves sialic acid to release progeny. Neuraminidase inhibitors block this release.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "cytokines",
      kind: "process",
      label: "Interferon and cytokine response",
      from: [{ id: "entry", verb: "triggers an", type: "causes" }],
      why: {
        beginner: "The body releases alarm chemicals to fight the virus. These cause the fever and the aches.",
        student: "Type I interferons, interleukin-6 and tumour necrosis factor limit replication and produce fever, myalgia and prostration.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Abrupt fever, myalgia, headache, dry cough and exhaustion",
      from: [{ id: "cytokines", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The person can often name the hour they became ill, and usually takes to bed.",
        student: "Sudden onset with fever, rigors, myalgia, headache, dry cough, sore throat and marked malaise. Fever lasts about 3 to 5 days; cough and fatigue may last weeks.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "epithelium",
      kind: "process",
      label: "Death of ciliated epithelium and loss of mucociliary clearance",
      from: [{ id: "entry", verb: "kills infected cells, causing", type: "causes" }],
      predict: "The airway's sweeping mechanism is out of action for a week or two. Which organisms, already living in the nose and throat, can take advantage?",
      why: {
        beginner: "The virus kills the cells with the sweeping hairs, so mucus and bacteria are no longer cleared from the lungs.",
        student: "Epithelial necrosis and desquamation expose the basement membrane, impair clearance and increase bacterial adherence. Regeneration takes weeks.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "pcr",
      kind: "lab",
      label: "Influenza RNA on PCR of a nose and throat swab",
      from: [{ id: "entry", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "A swab from the nose or throat can confirm flu, which matters most for patients in hospital.",
        student: "PCR identifies type and subtype and supports isolation and antiviral decisions. White cell count is often normal or low and C-reactive protein modest in uncomplicated illness.",
      },
      claims: ["INF-FLU-020"],
    },
    {
      id: "bacterial",
      kind: "complication",
      label: "Secondary bacterial pneumonia",
      from: [{ id: "epithelium", verb: "allows", type: "risk" }],
      why: {
        beginner: "Bacteria move into the damaged lungs and cause pneumonia, often just as the flu seemed to be settling.",
        student: "Streptococcus pneumoniae, Staphylococcus aureus and Haemophilus influenzae. Recurrent fever, purulent sputum and focal consolidation after initial improvement; staphylococcal pneumonia may cavitate and is severe.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "viral",
      kind: "complication",
      label: "Viral pneumonia, exacerbation of chronic disease and rarer organ involvement",
      from: [
        { id: "epithelium", verb: "extending to the alveoli causes", type: "risk" },
        { id: "cytokines", verb: "in vulnerable hosts leads to", type: "worsens" },
      ],
      why: {
        beginner: "The virus itself can inflame the lungs, flare up asthma or other chest disease, strain a weak heart and, rarely, affect the brain or heart muscle.",
        student: "Primary viral pneumonia with progressive hypoxia and bilateral infiltrates; exacerbations of asthma, COPD and heart failure; otitis media and febrile convulsions in children; myocarditis, myositis and encephalitis are rare.",
      },
      claims: ["INF-FLU-010"],
    },
    {
      id: "crackles",
      kind: "sign",
      label: "Tachypnoea, hypoxia and focal crackles",
      from: [
        { id: "bacterial", verb: "is found on examination as", type: "reveals" },
        { id: "viral", verb: "is found on examination as", type: "reveals" },
      ],
      why: {
        beginner: "Fast breathing, low oxygen levels and crackling sounds in the chest show that the lungs are now involved.",
        student: "Uncomplicated influenza has a clear chest. Raised respiratory rate, low oxygen saturation, new confusion or focal signs indicate a complication.",
      },
      claims: ["INF-FLU-010"],
    },
  ],
  mindMap: [
    { label: "Virus", items: ["Influenza A and B", "Haemagglutinin", "Neuraminidase", "Antigenic drift", "Antigenic shift", "Segmented RNA genome"] },
    { label: "At-risk groups", items: ["Age 65 and over", "Pregnancy", "Chronic lung, heart, kidney, liver or neurological disease", "Diabetes", "Immunosuppression", "Severe obesity", "Infants under 6 months"] },
    { label: "Complications", items: ["Secondary bacterial pneumonia", "Viral pneumonia", "Asthma or COPD exacerbation", "Otitis media", "Febrile convulsion", "Myocarditis", "Encephalitis"] },
    { label: "Treatment", items: ["Rest and fluids", "Paracetamol or ibuprofen", "Oseltamivir", "Zanamivir", "Antibiotics for bacterial pneumonia", "Oxygen"] },
    { label: "Prevention", items: ["Annual inactivated vaccine", "Live nasal vaccine for children", "Hand and respiratory hygiene", "Staying at home when ill", "Isolation in hospital"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden high fever with shivering", node: "symptoms", presents: ["fever"], claims: ["INF-FLU-010"] },
      { text: "Aching muscles and headache", node: "symptoms", presents: ["muscle-pain-myalgia", "headache"] },
      { text: "Dry cough and sore throat", node: "symptoms", presents: ["cough", "sore-throat"] },
      { text: "Exhaustion that keeps the person in bed; tiredness lingering for weeks", node: "cytokines", presents: ["fatigue"] },
      { text: "Second fever, purulent sputum, breathlessness or pleuritic pain after initial improvement", node: "bacterial", presents: ["breathlessness", "pain-on-inspiration"], claims: ["INF-FLU-010"] },
    ],
    signs: [
      { text: "Fever, flushed face, tachycardia, clear chest in uncomplicated illness", node: "symptoms" },
      { text: "Raised respiratory rate, low oxygen saturation, focal crackles or bronchial breathing", node: "crackles", presents: ["deteriorating-patient"] },
      { text: "Wheeze in a person with asthma or COPD", node: "viral", presents: ["wheeze"] },
      { text: "Infant or young child: fever, poor feeding, drowsiness, sometimes a febrile convulsion", node: "viral", presents: ["the-sick-child"] },
    ],
    labs: [
      { text: "Influenza A or B RNA on respiratory PCR", node: "pcr", claims: ["INF-FLU-020"] },
      { text: "Neutrophilia and a high C-reactive protein with consolidation on X-ray suggest bacterial pneumonia", node: "bacterial" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis, with assessment of severity and risk group",
        shows: {
          beginner: "In flu season the pattern of sudden fever, aches and cough is enough to make the diagnosis.",
          student: "No test is needed for an otherwise well person in the community when influenza is known to be circulating. Record temperature, pulse, blood pressure, respiratory rate, oxygen saturation and mental state, and whether the person is in an at-risk group.",
        },
        node: "symptoms",
        claims: ["INF-FLU-001", "INF-FLU-020"],
      },
    ],
    confirmatory: [
      { test: "Nose and throat swab for respiratory virus PCR in patients admitted to hospital or in outbreaks", shows: "Influenza A or B, and alternative viruses such as respiratory syncytial virus or SARS-CoV-2.", node: "pcr", claims: ["INF-FLU-020"] },
    ],
    definitive: [
      { test: "Chest X-ray, full blood count, C-reactive protein, renal function and, if septic, blood cultures and lactate when a complication is suspected", shows: "Lobar consolidation or cavitation in bacterial pneumonia; bilateral infiltrates in viral pneumonia; severity for decisions about admission.", node: "crackles", claims: ["INF-FLU-020"] },
      { test: "Sputum culture, and arterial blood gas if hypoxic", shows: "The secondary organism and the degree of respiratory failure.", node: "bacterial", claims: ["INF-FLU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Recognise the severely ill: hypoxia, respiratory distress, confusion, hypotension or sepsis need oxygen, hospital admission and isolation with droplet precautions", claims: ["INF-FLU-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated illness in a previously healthy person: rest, fluids, paracetamol or ibuprofen, staying at home while symptomatic, and advice on when to seek help. No antibiotic and usually no antiviral", claims: ["INF-FLU-020"] },
      { action: "At-risk group or severe illness, when influenza is circulating: a neuraminidase inhibitor (oral oseltamivir, or inhaled zanamivir), started within 48 hours of onset where possible; in hospital it is started without waiting for the swab result", claims: ["INF-FLU-001", "INF-FLU-020"] },
    ],
    definitive: [
      { action: "Secondary bacterial pneumonia: antibiotics by local policy, including cover for Staphylococcus aureus, with severity assessment as for community-acquired pneumonia", claims: ["INF-FLU-020"] },
      { action: "Prevention: annual vaccination for people aged 65 and over, clinical risk groups, pregnant women, carers, health and social care workers, and children (live attenuated nasal spray)", claims: ["INF-FLU-020"] },
    ],
    escalation: [
      { action: "Progressive respiratory failure: critical care referral for respiratory support", claims: ["INF-FLU-020"] },
      { action: "Post-exposure antiviral prophylaxis may be offered to unvaccinated at-risk contacts and in care home outbreaks, on public health advice", claims: ["INF-FLU-001", "INF-FLU-020"] },
      { action: "Do not give aspirin to children under 16 because of the association with Reye syndrome", claims: ["INF-FLU-020"] },
    ],
  },
  reasoning: [
    { answer: "Ciliated epithelium and mucus clear the airways; strain-specific antibody to surface proteins prevents infection." },
    { answer: "A drifted virus evades antibody, enters airway cells by haemagglutinin, replicates and spreads using neuraminidase." },
    { answer: "Cytokines cause the systemic illness, and loss of ciliated epithelium opens the lungs to bacteria; vulnerable hosts decompensate." },
    { answer: "Abrupt fever, myalgia, headache and dry cough during the winter season, with a clear chest." },
    { answer: "Common cold, COVID-19, respiratory syncytial virus, bacterial pneumonia, and in a returned traveller malaria; meningitis and sepsis when the patient is very unwell." },
    { answer: "Breathlessness, hypoxia, chest pain, confusion, a second fever after improvement, or any illness in an at-risk person." },
    { answer: "Most people need only supportive care; antivirals are targeted at those at risk of complications, and bacterial pneumonia is treated promptly." },
    { answer: "Risk group, time since onset, severity and evidence of pneumonia decide between home care, antivirals, antibiotics and admission." },
  ],
  twist: {
    change: "The same sudden illness occurs in a 30-year-old woman who is 28 weeks pregnant and otherwise well. She phones on the first day of symptoms.",
    consequence: "Pregnancy places her in an at-risk group for severe influenza, with risks to the baby as well. She should be assessed promptly and offered a neuraminidase inhibitor within the 48-hour window rather than advised to wait, and offered vaccination in future pregnancies.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a new influenza vaccine is needed every year, and how a pandemic strain arises.",
      prompt: "Distinguish drift from shift.",
      keyPoints: ["Antibody targets haemagglutinin and neuraminidase", "Drift: point mutations, both A and B, yearly epidemics", "Shift: reassortment of gene segments in influenza A", "New subtype meets a population with no immunity"],
      model: "Protection depends on antibody to haemagglutinin and neuraminidase. Point mutations gradually change these proteins (antigenic drift), so immunity from earlier infection or vaccination fits less well and the vaccine is updated yearly. Because the genome is segmented, two influenza A viruses infecting one host can exchange segments (antigenic shift), producing a new subtype to which almost nobody is immune: a pandemic.",
      rule: "Drift: epidemics. Shift: pandemics.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman recovering from a week of flu becomes feverish again with a cough producing purulent sputum. Chest X-ray shows consolidation with cavities.",
      prompt: "What complication is this, and which organism is suggested?",
      keyPoints: ["Improvement then relapse", "Purulent sputum", "Cavitating consolidation", "Staphylococcus aureus"],
      model: "Secondary bacterial pneumonia after influenza. Cavitation suggests Staphylococcus aureus, which is severe and needs hospital treatment with antibiotics that cover it.",
      answerLabel: "Post-influenza staphylococcal pneumonia",
      rule: "Flu, better, then worse: bacterial pneumonia.",
    },
    q3: {
      kind: "management",
      stem: "During a period when influenza is circulating, a 58-year-old man with type 2 diabetes and heart failure has had fever, myalgia and a dry cough for 24 hours. Observations and chest examination are satisfactory.",
      lead: "What is the most appropriate treatment in addition to supportive care?",
      options: [
        { text: "Oral oseltamivir", why: "Correct. He is in an at-risk group and within 48 hours of onset." },
        { text: "Oral amoxicillin", why: "There is no evidence of bacterial infection.", errorType: "mechanism" },
        { text: "Supportive care alone", why: "Appropriate for healthy adults, but he is at risk of complications.", errorType: "threshold" },
        { text: "Influenza vaccination today", why: "Vaccination does not treat current infection and is deferred while acutely febrile.", errorType: "sequencing" },
        { text: "Oral aciclovir", why: "Has no activity against influenza.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Neuraminidase inhibitors are targeted at people in at-risk groups presenting early while influenza is circulating.",
      rule: "At risk and under 48 hours: antiviral.",
    },
    q4: {
      kind: "management",
      stem: "A 4-year-old with severe combined immunodeficiency is due for seasonal influenza vaccination.",
      lead: "Which is the most appropriate vaccine?",
      options: [
        { text: "Inactivated influenza vaccine by injection", why: "Correct. Live vaccines are avoided in severe immunodeficiency." },
        { text: "Live attenuated intranasal vaccine", why: "The usual choice for healthy children, but contraindicated in severe immunodeficiency.", errorType: "application" },
        { text: "No vaccine; rely on vaccinating the household", why: "She is at high risk and should be protected directly as well.", errorType: "threshold" },
        { text: "Oral oseltamivir throughout the winter instead of vaccination", why: "Not a substitute for vaccination.", errorType: "sequencing" },
        { text: "Pneumococcal vaccine instead", why: "A different organism; it does not prevent influenza.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Healthy children receive the live attenuated nasal spray; those who are severely immunocompromised receive an inactivated vaccine.",
      rule: "Live vaccine: not in severe immunodeficiency.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old has had three days of a runny nose, sneezing, a mild sore throat and a temperature of 37.6 °C. She has been at work throughout.",
      lead: "Which feature most strongly points to a common cold rather than influenza?",
      options: [
        { text: "Gradual onset with prominent nasal symptoms and little systemic upset", why: "Correct. Influenza is abrupt with high fever, myalgia and prostration." },
        { text: "Occurrence in winter", why: "Both are commoner in winter.", errorType: "discrimination" },
        { text: "The presence of a sore throat", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Her age", why: "Both affect all ages.", errorType: "reading" },
        { text: "The presence of a cough", why: "Cough occurs in both.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The tempo and the degree of systemic illness separate the two: a cold creeps on and stays in the nose; influenza strikes suddenly and affects the whole body.",
      rule: "Colds creep; flu strikes.",
    },
  },
  levels: {
    "Inhaled droplets carrying a drifted influenza strain": { beginner: "Breathing in this year's flu virus" },
    "Haemagglutinin binds airway cells; virus replicates and is released by neuraminidase": { beginner: "Virus enters airway cells and multiplies" },
    "Interferon and cytokine response": { beginner: "The body's alarm chemicals are released" },
    "Abrupt fever, myalgia, headache, dry cough and exhaustion": { beginner: "Sudden fever, aches, cough" },
    "Death of ciliated epithelium and loss of mucociliary clearance": { beginner: "The airway's cleaning lining is stripped" },
    "Influenza RNA on PCR of a nose and throat swab": { beginner: "Swab test confirms flu" },
    "Secondary bacterial pneumonia": { beginner: "Bacteria cause pneumonia" },
    "Viral pneumonia, exacerbation of chronic disease and rarer organ involvement": { beginner: "Lung, heart or brain complications" },
    "Tachypnoea, hypoxia and focal crackles": { beginner: "Fast breathing, low oxygen, chest crackles" },
  },
  enquiry: {
    opening: "Antiviral drugs for influenza have been stockpiled by governments in very large quantities. How much good they do has been argued over for years.",
    questions: [
      {
        question: "How much do neuraminidase inhibitors actually help people with influenza?",
        status: "debated",
        answer: {
          beginner: "For a healthy adult these medicines shorten flu by roughly a day at most. Whether they prevent serious problems such as pneumonia or save lives in people at higher risk is less certain.",
          student: "Randomised trials, mostly in otherwise healthy outpatients, show a modest shortening of symptoms when treatment starts early, at the cost of nausea and vomiting with oseltamivir. Evidence that they reduce hospital admission or death comes largely from observational studies in hospitalised patients, which are open to bias.",
          advanced: "The disagreement turns on how to weigh trial evidence in low-risk groups against observational evidence in the high-risk and severely ill groups, where trials with a placebo arm are hard to justify. Policy therefore targets treatment at those with most to lose, accepting uncertain benefit.",
        },
        discriminate: "An adequately powered randomised trial in hospitalised or high-risk patients, with admission and death as outcomes, would settle it.",
        limits: "Trial populations differ from those treated in practice, and benefit is likely to depend on how early treatment starts and on the circulating strain.",
        claims: ["INF-FLU-010", "INF-FLU-020"],
      },
    ],
  },
  sources: [S.ta168, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-FLU-010", text: "Influenza A and B virology, haemagglutinin and neuraminidase function, antigenic drift and shift, droplet transmission and incubation of 1 to 4 days, cytokine-mediated systemic symptoms, destruction of ciliated epithelium, clinical features and course, secondary bacterial pneumonia and its organisms, viral pneumonia and other complications, at-risk groups, and the state of evidence for neuraminidase inhibitors. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-FLU-001", text: "NICE TA168: oseltamivir or zanamivir are recommended for influenza in adults and children when national surveillance shows influenza A or B is circulating, the person is in an at-risk group, and treatment can start within 48 hours of symptom onset (36 hours for zanamivir in children). At-risk means chronic respiratory (including asthma and COPD), heart, kidney, liver or neurological disease, diabetes, age 65 or over, or possible immunosuppression. Choose between them with the patient, taking the cheaper if all else is equal. In localised outbreaks outside circulating periods they may be offered to at-risk care home residents when influenza is virologically likely. Amantadine is not recommended.", source: "nice-ta168", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "INF-FLU-020", text: "Clinical diagnosis in the community when influenza is circulating; respiratory PCR for hospital patients and outbreaks; investigations for suspected pneumonia; supportive care for uncomplicated illness; oseltamivir or zanamivir for at-risk or severely ill patients started within 48 hours of onset where possible; antibiotics with staphylococcal cover for secondary pneumonia; isolation with droplet precautions; annual vaccination groups and live attenuated nasal vaccine for children with inactivated vaccine for the severely immunocompromised; post-exposure prophylaxis on public health advice; avoiding aspirin under 16. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
