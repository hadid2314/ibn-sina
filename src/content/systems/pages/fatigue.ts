import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fatigue: how normal energy depends on oxygen delivery, fuel and hormones, sleep and mood, and how anaemia,
 * endocrine and metabolic disease, inflammation, infection and cancer, and sleep or mood disorders produce
 * tiredness; red flags and a targeted first set of tests. Teaching draft, not clinically reviewed. Investigation
 * and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const fatigue: TopicPage = {
  slug: "fatigue",
  vignette: {
    text:
      "A 52-year-old man sees his GP because he has felt exhausted for four months. He falls asleep in front of the television, has lost 6 kg without trying, and wakes drenched in sweat some nights. He has noticed a lump in his neck. He used to cycle at weekends but now cannot face it. His mood is low because he cannot do what he used to.",
    question: "What is the most important cause to rule out, and what should happen first?",
    reveal:
      "Fatigue with unintentional weight loss, night sweats and a neck lump has red flags for a serious cause, especially lymphoma, other cancer or chronic infection such as tuberculosis. Low mood here is likely to be a consequence, not the cause. He needs a full history and examination (all lymph node areas, liver and spleen), first-line bloods (full blood count and film, ESR or CRP, renal, liver and bone profile, thyroid function, HbA1c, ferritin) and a chest X-ray, and an urgent suspected cancer referral for the lymphadenopathy rather than waiting for results.",
  },
  summary: {
    beginner:
      "Fatigue is feeling tired or worn out in a way that rest does not fix. It is very common and usually comes from poor sleep, stress, low mood, a virus or a busy life, but sometimes it is the first sign of illness, such as a low blood count, an underactive thyroid, diabetes or cancer. The doctor asks careful questions, examines, and does a few blood tests, looking for warning signs such as weight loss, night sweats or lumps.",
    student:
      "Fatigue is a subjective lack of physical or mental energy out of proportion to activity. Causes: psychological and lifestyle (depression, anxiety, stress, poor sleep, shift work, alcohol); sleep disorders (obstructive sleep apnoea); reduced oxygen delivery (anaemia, heart failure, chronic lung disease); endocrine and metabolic (hypothyroidism, diabetes, adrenal insufficiency, hypercalcaemia, chronic kidney or liver disease, coeliac disease); inflammation, infection and cancer (post-viral, HIV (human immunodeficiency virus), tuberculosis, autoimmune disease, malignancy); medicines; and pregnancy. Myalgic encephalomyelitis/chronic fatigue syndrome (ME/CFS) is diagnosed clinically when fatigue with post-exertional symptom worsening persists for months without another explanation. Take a history that separates tiredness from sleepiness and weakness, examine fully, and use a targeted panel of first-line tests; red flags (weight loss, night sweats, lymphadenopathy, bleeding, focal signs) need urgent investigation.",
    advanced:
      "Fatigue is generated centrally as well as peripherally: inflammatory cytokines act on the brain to produce sickness behaviour, which explains fatigue in infection, autoimmune disease and cancer even when blood tests are only mildly abnormal. Abnormal results are common incidental findings and can lead to false reassurance or over-investigation, so the test panel is deliberately limited and repeated only with new features. Persistent fatigue often has several overlapping contributors.",
  },
  normal: {
    beginner: "Feeling energetic needs enough oxygen in the blood, fuel from food, working hormones, good sleep and a settled mind.",
    student:
      "Energy for activity depends on oxygen delivery (haemoglobin, cardiac output, lungs), substrate supply and hormonal control (insulin, thyroid hormone, cortisol), muscle function, and central drive regulated by sleep, circadian rhythm, mood and motivation.",
    advanced: "The brain integrates signals of energy reserve, inflammation and effort to set perceived fatigue; this central regulation means fatigue does not map directly onto any one measurable deficit.",
  },
  keyPoints: [
    "Separate fatigue (lack of energy) from sleepiness (falling asleep) and weakness (loss of power).",
    "Red flags: weight loss, night sweats, fevers, lymphadenopathy, bleeding, breathlessness, focal neurology.",
    "Most persistent fatigue is related to mood, sleep or life circumstances, but these are diagnoses made after a proper assessment.",
    "A limited first-line panel: full blood count, ferritin, renal, liver and bone profile, thyroid function, HbA1c, inflammatory markers, coeliac serology.",
    "Ask about snoring and daytime sleepiness: obstructive sleep apnoea is common and treatable.",
  ],
  mechanism: [
    {
      id: "energy",
      kind: "trigger",
      label: "Energy needs oxygen, fuel, hormones, sleep and drive",
      why: {
        beginner: "To feel energetic you need oxygen in your blood, sugar and other fuel reaching cells, working hormones and a rested, settled brain.",
        student: "Oxygen delivery, substrate supply, thyroid hormone, insulin and cortisol, muscle function, restorative sleep and central motivation all contribute to perceived energy.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "oxygen",
      kind: "process",
      label: "Reduced oxygen delivery: anaemia, heart or lung disease",
      from: [{ id: "energy", verb: "falls when there is", type: "causes" }],
      why: {
        beginner: "Too few red blood cells, a weak heart or damaged lungs mean less oxygen reaches the muscles and brain.",
        student: "Anaemia (iron deficiency from blood loss or malabsorption, B12 or folate deficiency), heart failure and chronic lung disease reduce oxygen delivery, causing fatigue and exertional breathlessness.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "endo",
      kind: "process",
      label: "Endocrine and metabolic disturbance",
      from: [{ id: "energy", verb: "is disturbed by", type: "causes" }],
      predict: "Which hormone deficiency would you expect to cause fatigue with weight gain and feeling cold?",
      why: {
        beginner: "Problems with the thyroid, blood sugar, the adrenal glands, kidneys or liver change how the body makes and uses energy.",
        student: "Hypothyroidism slows metabolic rate; uncontrolled diabetes causes osmotic diuresis and catabolism; adrenal insufficiency causes fatigue with weight loss, hypotension and hyponatraemia; hypercalcaemia, chronic kidney disease, liver disease and coeliac disease all cause tiredness.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Inflammation, infection or cancer: cytokines act on the brain",
      from: [{ id: "energy", verb: "is suppressed by", type: "causes" }],
      why: {
        beginner: "When the body fights infection, inflammation or cancer, chemical signals reach the brain and make you feel wiped out.",
        student: "Interleukin-1, interleukin-6 and tumour necrosis factor alpha induce sickness behaviour (fatigue, anorexia, low mood). Causes include post-viral fatigue, tuberculosis, HIV, autoimmune disease (for example rheumatoid arthritis, lupus) and malignancy, especially lymphoma.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "sleepmood",
      kind: "process",
      label: "Poor sleep, low mood, stress, alcohol or medicines",
      from: [{ id: "energy", verb: "loses central drive through", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Not sleeping well, feeling low or anxious, drinking alcohol or taking some medicines drain energy.",
        student: "Depression and anxiety, obstructive sleep apnoea, insomnia, shift work, alcohol and medicines (beta-blockers, sedatives, antihistamines, opioids) reduce central drive or restorative sleep. Links between mood and fatigue run both ways.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "tired",
      kind: "symptom",
      label: "Persistent tiredness not relieved by rest",
      from: [
        { id: "oxygen", verb: "produces", type: "causes" },
        { id: "endo", verb: "produces", type: "causes" },
        { id: "inflam", verb: "produces", type: "causes" },
        { id: "sleepmood", verb: "produces", type: "causes" },
      ],
      why: {
        beginner: "Whatever the cause, the person feels tired all the time and resting does not fix it.",
        student: "Clarify onset, pattern, duration, impact on function, sleep quality, daytime sleepiness, mood, post-exertional worsening, menstrual and dietary history, alcohol and medicines.",
      },
      claims: ["GMP-FAT-010"],
    },
    {
      id: "redflags",
      kind: "sign",
      label: "Weight loss, night sweats, lymphadenopathy, pallor, organomegaly",
      from: [
        { id: "inflam", verb: "is suggested by", type: "reveals" },
        { id: "oxygen", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Losing weight without trying, soaking night sweats, lumps or pale skin are warning signs of a serious cause.",
        student: "Systemic symptoms (weight loss, fever, night sweats), lymphadenopathy, hepatosplenomegaly, pallor, bruising, a goitre or focal neurology point to an organic cause needing urgent investigation.",
      },
      claims: ["GMP-FAT-010", "GMP-FAT-020"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "First-line blood tests: anaemia, thyroid, glucose, calcium, inflammation",
      from: [
        { id: "oxygen", verb: "is revealed by", type: "reveals" },
        { id: "endo", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "A small set of blood tests checks the blood count, iron, thyroid, sugar, kidneys, liver, calcium and inflammation.",
        student: "Full blood count and ferritin, renal and liver function, bone profile (calcium), thyroid function, HbA1c or glucose, ESR or CRP and coeliac serology; consider HIV, pregnancy test, B12 and folate, creatine kinase and morning cortisol by context.",
      },
      claims: ["GMP-FAT-010", "GMP-FAT-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed serious disease, or prolonged disability",
      from: [
        { id: "tired", verb: "if not assessed properly can lead to", type: "risk" },
        { id: "redflags", verb: "if ignored leads to", type: "risk" },
      ],
      why: {
        beginner: "Calling it 'just stress' too soon can miss cancer or a hormone problem; long-lasting fatigue can also stop people working and socialising.",
        student: "Diagnostic delay in malignancy, adrenal crisis, or untreated depression and sleep apnoea; persistent fatigue can lead to deconditioning, loss of work and social isolation.",
      },
      claims: ["GMP-FAT-010"],
    },
  ],
  mindMap: [
    { label: "Psychological and lifestyle", items: ["Depression", "Anxiety and stress", "Insomnia and shift work", "Alcohol and substance use", "Medicines (beta-blockers, sedatives)"] },
    { label: "Oxygen delivery", items: ["Iron deficiency anaemia", "B12 or folate deficiency", "Heart failure", "COPD and other lung disease"] },
    { label: "Endocrine and metabolic", items: ["Hypothyroidism", "Diabetes", "Adrenal insufficiency", "Hypercalcaemia", "Chronic kidney disease", "Liver disease", "Coeliac disease", "Pregnancy"] },
    { label: "Inflammation, infection, cancer", items: ["Post-viral fatigue", "Tuberculosis", "HIV", "Hepatitis", "Rheumatoid arthritis, lupus, polymyalgia", "Lymphoma and other cancers"] },
    { label: "Sleep and other", items: ["Obstructive sleep apnoea", "ME/CFS", "Neuromuscular disease (if true weakness)"] },
    { label: "Red flags", items: ["Unintentional weight loss", "Night sweats or fevers", "Lymphadenopathy", "Bleeding or bruising", "Breathlessness", "Focal neurology"] },
    { label: "Key tests", items: ["Full blood count, ferritin", "Thyroid function", "HbA1c", "Renal, liver, bone profile", "ESR or CRP", "Coeliac serology", "Urinalysis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tired all the time, not helped by rest, affecting work or daily life", node: "tired", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Breathless on exertion, heavy periods or dark stools", node: "oxygen", presents: ["breathlessness", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Weight gain, feeling cold, constipation, or thirst and passing much urine", node: "endo", presents: ["weight-gain", "polydipsia-thirst"] },
      { text: "Weight loss, night sweats, fevers or lumps", node: "redflags", presents: ["weight-loss", "night-sweats", "lymphadenopathy"], claims: ["GMP-FAT-020"] },
      { text: "Low mood, loss of interest, poor or unrefreshing sleep, loud snoring", node: "sleepmood", presents: ["altered-mood", "sleep-problems", "snoring"] },
      { text: "Worsening of symptoms for a day or more after mild exertion", node: "tired" },
    ],
    signs: [
      { text: "Pallor, koilonychia, angular cheilitis", node: "oxygen", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Lymphadenopathy, hepatosplenomegaly", node: "redflags", presents: ["organomegaly", "lymphadenopathy"], claims: ["GMP-FAT-020"] },
      { text: "Goitre, slow-relaxing reflexes, bradycardia", node: "endo" },
      { text: "Pigmentation and postural hypotension", node: "endo", presents: ["low-blood-pressure"] },
      { text: "Raised body mass index and large neck circumference", node: "sleepmood" },
    ],
    labs: [
      { text: "Low haemoglobin, low ferritin or macrocytosis", node: "bloods", presents: ["anaemia-presentation"] },
      { text: "Raised TSH with low free T4", node: "bloods" },
      { text: "Raised HbA1c, raised calcium, raised creatinine", node: "bloods" },
      { text: "Raised ESR or CRP, abnormal blood film", node: "redflags", claims: ["GMP-FAT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history and examination, including mood and sleep screening",
        shows: {
          beginner: "Careful questions and a full check-over find most causes and the warning signs.",
          student: "Distinguish fatigue from sleepiness and weakness; ask about duration, systemic symptoms, sleep, snoring, mood, alcohol, medicines, menstrual loss and diet; examine for pallor, lymph nodes, organomegaly, thyroid, heart, lungs and neurology.",
        },
        node: "tired",
        claims: ["GMP-FAT-001"],
      },
      { test: "First-line bloods: full blood count, ferritin, renal, liver and bone profile, thyroid function, HbA1c, ESR or CRP, coeliac serology; urinalysis", shows: "Anaemia, iron deficiency, kidney or liver disease, hypercalcaemia, hypothyroidism, diabetes, inflammation, coeliac disease.", node: "bloods", claims: ["GMP-FAT-001", "GMP-FAT-020"] },
    ],
    confirmatory: [
      { test: "Targeted additional tests by history: B12 and folate, HIV and hepatitis serology, pregnancy test, creatine kinase, morning cortisol, chest X-ray", shows: "Specific deficiencies, chronic infection, myopathy, adrenal insufficiency, lung or mediastinal disease.", node: "inflam", claims: ["GMP-FAT-020"] },
      { test: "Sleepiness questionnaire and sleep study if snoring and witnessed apnoeas", shows: "Obstructive sleep apnoea.", node: "sleepmood", claims: ["GMP-FAT-020"] },
    ],
    definitive: [
      { test: "Specialist investigation of red flags: imaging, biopsy of a lymph node, endoscopy for iron deficiency", shows: "Lymphoma, other cancer or a gastrointestinal source of blood loss.", node: "redflags", claims: ["GMP-FAT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for red flags and acute illness first; fatigue with hypotension, hyponatraemia or hyperkalaemia suggests adrenal insufficiency and needs urgent assessment", claims: ["GMP-FAT-020"] },
    ],
    firstLine: [
      { action: "Treat the cause found: iron replacement and a search for the source of iron loss, levothyroxine for hypothyroidism, diabetes management, stopping or changing a causative medicine", claims: ["GMP-FAT-001"] },
      { action: "Depression or anxiety: psychological therapy and, where indicated, antidepressants; sleep hygiene and cognitive behavioural therapy for insomnia; alcohol reduction", claims: ["GMP-FAT-001"] },
      { action: "No cause found and no red flags: explain, agree a plan, encourage gradual return to normal routine and review if symptoms change", claims: ["GMP-FAT-001"] },
    ],
    definitive: [
      { action: "Obstructive sleep apnoea: weight loss and continuous positive airway pressure (CPAP) via a sleep service; advise on driving", claims: ["GMP-FAT-020"] },
      { action: "Suspected ME/CFS: refer to a specialist service for diagnosis and energy management; graded exercise therapy is no longer offered as a treatment", claims: ["GMP-FAT-020"] },
    ],
    escalation: [
      { action: "Red flags such as unexplained lymphadenopathy, weight loss or an abnormal blood film: urgent suspected cancer referral", claims: ["GMP-FAT-020"] },
      { action: "Suicidal thoughts in depression: same-day risk assessment and mental health referral", claims: ["GMP-FAT-020"] },
    ],
  },
  reasoning: [
    { answer: "Feeling energetic depends on oxygen delivery, fuel and hormones, healthy muscle, restorative sleep and central drive." },
    { answer: "Anaemia or heart and lung disease, endocrine and metabolic disease, inflammatory cytokines from infection, autoimmunity or cancer, and poor sleep, low mood or medicines each reduce energy." },
    { answer: "Persistent tiredness limits function; if a serious cause is missed it progresses, and long fatigue leads to deconditioning, lost work and isolation." },
    { answer: "Tiredness not relieved by rest, sometimes with breathlessness, weight change, sleep or mood symptoms, or systemic symptoms that point to the cause." },
    { answer: "Most likely: depression, anxiety, stress, poor sleep, post-viral fatigue, iron deficiency, hypothyroidism. Most dangerous: cancer (especially lymphoma), tuberculosis or HIV, adrenal insufficiency, heart failure, severe anaemia from occult bleeding." },
    { answer: "Unintentional weight loss, night sweats, fevers, lymphadenopathy, bleeding or bruising, breathlessness, focal neurology, suicidal thoughts." },
    { answer: "A focused history and examination with a limited first-line panel; treat what is found; explain and review when nothing is found; refer red flags urgently." },
    { answer: "Red flags or abnormal tests move to urgent referral; sleep apnoea to a sleep service; persistent fatigue with post-exertional malaise to an ME/CFS service; new symptoms prompt re-evaluation." },
  ],
  twist: {
    change: "A 31-year-old woman has been tired for three months since her second baby; she sleeps poorly, has heavy periods and feels breathless on stairs. She has no weight loss, night sweats or lumps.",
    consequence: "Iron deficiency anaemia from menstrual loss and postnatal depression or sleep loss are the leading possibilities: check full blood count and ferritin and thyroid function, and ask carefully about mood, with treatment directed at what is found.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an infection or cancer can make someone feel exhausted even when their blood count is normal.",
      prompt: "Think about signals from the immune system to the brain.",
      keyPoints: ["Immune cells release cytokines (IL-1, IL-6, TNF alpha)", "Cytokines signal to the brain", "They induce sickness behaviour", "Fatigue, poor appetite, low mood and sleep change", "Fatigue arises centrally, not from lack of oxygen"],
      model: "Infection, autoimmune disease and cancer activate immune cells that release cytokines such as interleukin-1, interleukin-6 and tumour necrosis factor alpha. These signal to the brain through the vagus nerve and across the blood-brain barrier, producing sickness behaviour: fatigue, loss of appetite, low mood and altered sleep. The tiredness is generated centrally, so it can be severe even when haemoglobin is normal.",
      rule: "Inflammation makes the brain feel tired.",
    },
    q2: {
      kind: "recognition",
      stem: "A 28-year-old man has had fatigue for two months with drenching night sweats, itching and painless swelling in his neck. Examination finds rubbery cervical lymph nodes.",
      prompt: "What is the most dangerous likely cause and what should be done?",
      keyPoints: ["Young adult", "Fatigue with B symptoms", "Painless rubbery lymphadenopathy", "Lymphoma (for example Hodgkin)", "Urgent suspected cancer referral for lymph node biopsy"],
      model: "Lymphoma, for example Hodgkin lymphoma. He needs urgent suspected cancer referral, a full blood count and film, inflammatory markers and a chest X-ray, with lymph node biopsy to confirm the diagnosis.",
      answerLabel: "Lymphoma",
      rule: "Fatigue plus sweats plus nodes: think lymphoma.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 46-year-old woman has been tired for six months, with weight gain, constipation, dry skin and feeling cold. Her pulse is 56 per minute.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Hypothyroidism", why: "Correct. Fatigue with weight gain, cold intolerance, constipation, dry skin and bradycardia." },
        { text: "Depression", why: "Can cause fatigue and weight change, but not dry skin, cold intolerance and bradycardia.", errorType: "discrimination" },
        { text: "Adrenal insufficiency", why: "Causes weight loss, hypotension and pigmentation, not weight gain.", errorType: "discrimination" },
        { text: "Iron deficiency anaemia", why: "Causes fatigue and breathlessness but not cold intolerance and constipation.", errorType: "knowledge" },
        { text: "Type 2 diabetes", why: "Causes thirst and polyuria; the cluster fits thyroid failure better.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The cluster of slowed metabolism (weight gain, cold, constipation, bradycardia) points to the thyroid; confirm with TSH and free T4.",
      rule: "Tired, cold and slow: check the thyroid.",
    },
    q4: {
      kind: "investigation",
      stem: "A 38-year-old man has felt tired for three months. He has no red flags and a normal examination. He drinks little alcohol and sleeps well.",
      lead: "What is the most appropriate first approach to investigation?",
      options: [
        { text: "A limited first-line blood panel including full blood count, ferritin, thyroid function, HbA1c, renal, liver and bone profile, inflammatory markers and coeliac serology", why: "Correct. Targeted tests find the common treatable causes." },
        { text: "CT chest, abdomen and pelvis", why: "Not indicated without red flags; exposes him to radiation and incidental findings.", errorType: "threshold" },
        { text: "No tests; diagnose stress", why: "A diagnosis of exclusion should follow a proper assessment.", errorType: "application" },
        { text: "Every available blood test including tumour markers", why: "Untargeted testing gives false positives and no clear benefit.", errorType: "application" },
        { text: "Sleep study", why: "No snoring or sleepiness to suggest sleep apnoea.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Fatigue without red flags warrants a focused first-line panel; further tests follow new features or abnormal results.",
      rule: "Tired all the time: targeted bloods, not a scan.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man with a body mass index of 36 is exhausted, falls asleep while driving to work and his wife reports loud snoring with pauses in breathing.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Refer to a sleep service and advise him not to drive while sleepy, discussing his duty to inform the driving authority", why: "Correct. Suspected obstructive sleep apnoea with sleepiness while driving is a safety issue." },
        { text: "Start an antidepressant", why: "Nothing points to depression as the cause.", errorType: "application" },
        { text: "Prescribe a hypnotic to improve sleep", why: "Sedatives worsen sleep apnoea.", errorType: "mechanism" },
        { text: "Reassure and review in six months", why: "Ignores a treatable condition and a driving risk.", errorType: "threshold" },
        { text: "Order a CT head", why: "No neurological features.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Daytime sleepiness with snoring and apnoeas suggests obstructive sleep apnoea, which is treated with weight loss and CPAP; driving safety must be addressed now.",
      rule: "Snoring plus sleepiness: think sleep apnoea, and ask about driving.",
      safetyCritical: true,
    },
  },
  levels: {
    "Energy needs oxygen, fuel, hormones, sleep and drive": { beginner: "Energy comes from many systems" },
    "Reduced oxygen delivery: anaemia, heart or lung disease": { beginner: "Too little oxygen" },
    "Endocrine and metabolic disturbance": { beginner: "Hormone or chemistry problem" },
    "Inflammation, infection or cancer: cytokines act on the brain": { beginner: "Inflammation signals tiredness" },
    "Poor sleep, low mood, stress, alcohol or medicines": { beginner: "Sleep, mood and lifestyle" },
    "Persistent tiredness not relieved by rest": { beginner: "Tired all the time" },
    "Weight loss, night sweats, lymphadenopathy, pallor, organomegaly": { beginner: "Warning signs" },
    "First-line blood tests: anaemia, thyroid, glucose, calcium, inflammation": { beginner: "Basic blood tests" },
    "Missed serious disease, or prolonged disability": { beginner: "A serious cause missed" },
  },
  enquiry: {
    opening: "Some people remain exhausted for months after an infection that has cleared, and get worse after even modest effort.",
    questions: [
      {
        question: "What causes post-exertional malaise in ME/CFS?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows yet. Scientists are looking at the immune system, energy use in cells, blood flow and the nervous system.",
          student: "Proposed mechanisms include persistent immune activation after infection, abnormal cellular energy metabolism, autonomic dysfunction and altered central processing. None is established, and there is no diagnostic test.",
          advanced: "Studies after viral illnesses, including post-COVID-19 conditions, are testing these ideas, but findings vary between cohorts and are often small or unreplicated.",
        },
        discriminate: "Do measurable changes in muscle or immune function after exertion appear in people with ME/CFS but not in deconditioned controls?",
        limits: "Diagnostic criteria differ between studies, groups are heterogeneous and many studies are small.",
        claims: ["GMP-FAT-010"],
      },
    ],
  },
  sources: [S.cksFatigue, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-FAT-010", text: "Determinants of perceived energy; fatigue from reduced oxygen delivery, endocrine and metabolic disease, cytokine-mediated sickness behaviour in infection, autoimmunity and cancer, and from sleep, mood, alcohol and medicines; red-flag features; consequences of missed disease and prolonged fatigue; and unresolved mechanisms of post-exertional malaise in ME/CFS. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-FAT-001", text: "Fatigue is a common, non-specific symptom with physiological causes (imbalance of rest, sleep and exercise), physical disease (such as anaemia, diabetes or malignancy), drugs and psychosocial stress, often combined. Assess onset, pattern, effect of rest and activity, features of ME/CFS, physical or mental health conditions, lifestyle, travel and medicines; examine; arrange blood tests, a urine pregnancy test and urinalysis by clinical judgement. Manage underlying causes and refer if indicated; advise on sleep hygiene, eating, activity and work; consider CBT, stress management or relaxation therapy; review response and investigate or refer further if needed.", source: "nice-cks-tiredness-fatigue-in-adults", locator: "Summary", review: "unreviewed" },
    { id: "GMP-FAT-020", text: "The specific first-line blood panel and targeted tests; sleep studies; adrenal insufficiency clues; urgent suspected cancer referral for red flags; same-day risk assessment for suicidal thoughts; ME/CFS referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
