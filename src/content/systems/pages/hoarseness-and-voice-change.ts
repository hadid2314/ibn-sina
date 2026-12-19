import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hoarseness and voice change: how the vocal folds make voice, and how inflammation, benign fold lesions, laryngeal
 * cancer, recurrent laryngeal nerve palsy and functional dysphonia change it, with the red flags (persistent
 * hoarseness in a smoker, stridor, aspiration) and the first steps. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const hoarsenessAndVoiceChange: TopicPage = {
  slug: "hoarseness-and-voice-change",
  vignette: {
    text:
      "A 64-year-old man who has smoked 20 cigarettes a day for 45 years has had a hoarse voice for two months. It has not improved after a course of throat lozenges. He has lost some weight and has a slight cough. He has no pain on swallowing, no stridor and no neck lump. His voice is rough and strained.",
    question: "What is the most important cause to exclude, and what should happen next?",
    reveal:
      "Laryngeal cancer, most often a squamous cell carcinoma of the glottis (the vocal folds), which produces hoarseness early because even a small lesion stops the folds vibrating evenly. Hoarseness persisting for more than a few weeks in a smoker should not be put down to laryngitis. He needs urgent referral to ENT on a suspected cancer pathway for flexible nasendoscopy and biopsy. Lung cancer causing a recurrent laryngeal nerve palsy is the other key cause in a smoker with weight loss, so a chest radiograph is reasonable.",
  },
  summary: {
    beginner:
      "Your voice comes from two small folds in the voice box that vibrate as air passes. Hoarseness happens when the folds are swollen, have a lump on them, or cannot move properly because their nerve is damaged. Most hoarseness is from a cold or overusing the voice and settles in a week or two. Hoarseness that lasts, especially in a smoker, needs a specialist to look at the voice box.",
    student:
      "Dysphonia results from a change in the vocal folds' mass, stiffness or closure. Causes: acute laryngitis (viral, overuse), chronic laryngitis (smoking, laryngopharyngeal reflux, inhaled corticosteroids), benign lesions (vocal fold nodules in professional voice users, polyps, Reinke's oedema in smokers, cysts, papillomatosis), laryngeal cancer (smokers, alcohol), recurrent laryngeal nerve palsy (lung or oesophageal cancer, thyroid surgery or cancer, mediastinal disease, aortic arch aneurysm; the left nerve has a longer course), neurological (stroke, Parkinson disease, myasthenia gravis, motor neurone disease), hypothyroidism, and muscle tension or functional dysphonia. Persistent unexplained hoarseness, especially in an older smoker, needs urgent ENT assessment with laryngoscopy.",
    advanced:
      "Glottic cancers present early with hoarseness and rarely spread to lymph nodes early because the true folds have sparse lymphatics, so they have a better prognosis than supraglottic cancers, which present later with pain, dysphagia or a neck lump. A paralysed fold may lie in the paramedian position and give a near-normal voice; a breathy voice with a weak, 'bovine' cough suggests incomplete closure and aspiration risk.",
  },
  normal: {
    beginner: "Air from the lungs makes the two vocal folds in the voice box vibrate, and the throat and mouth shape the sound into speech.",
    student:
      "Expiratory airflow sets the closed vocal folds vibrating; a mucosal wave travels over the loose superficial lamina propria (Reinke's space). Intrinsic laryngeal muscles, supplied by the recurrent laryngeal nerve (except cricothyroid, by the external branch of the superior laryngeal nerve), open, close and tension the folds. The left recurrent laryngeal nerve loops under the aortic arch; the right loops under the subclavian artery.",
    advanced: "Pitch depends on fold length, tension and mass; loudness on subglottic pressure. Anything that stiffens the cover, adds mass, or prevents full closure disturbs the mucosal wave and produces roughness or breathiness.",
  },
  keyPoints: [
    "Most acute hoarseness is viral or from overuse and settles within a couple of weeks.",
    "Persistent unexplained hoarseness, especially in a smoker or older person: urgent ENT laryngoscopy (suspected cancer pathway).",
    "Breathy voice and weak cough: think vocal fold palsy; look for lung, thyroid or mediastinal cause.",
    "Stridor with voice change: airway emergency.",
    "Look at the folds before attributing hoarseness to reflux or functional causes.",
  ],
  mechanism: [
    {
      id: "folds",
      kind: "trigger",
      label: "Airflow vibrates closed vocal folds, controlled by laryngeal nerves",
      why: {
        beginner: "The voice needs smooth, flexible vocal folds that close properly and a working nerve to move them.",
        student: "Even mucosal wave over pliable folds, full glottic closure and intact recurrent laryngeal nerve function produce a clear voice.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Inflammation swells the fold cover (laryngitis, reflux, smoking, overuse)",
      from: [{ id: "folds", verb: "are disturbed when", type: "causes" }],
      why: {
        beginner: "A cold, shouting, smoking or acid from the stomach makes the folds swollen and red.",
        student: "Viral infection and vocal overuse cause acute laryngitis; smoking, laryngopharyngeal reflux and inhaled corticosteroids (candida) cause chronic laryngitis. Oedema stiffens the fold and disturbs the mucosal wave.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "benign",
      kind: "process",
      label: "Benign lesions add mass to the folds (nodules, polyps, Reinke's oedema)",
      from: [{ id: "folds", verb: "are disturbed when", type: "causes" }],
      why: {
        beginner: "Heavy voice use or smoking can cause small lumps or swelling on the folds that stop them meeting evenly.",
        student: "Repeated phonotrauma causes bilateral nodules at the junction of the anterior and middle thirds; polyps are usually unilateral; smoking causes Reinke's oedema (gelatinous swelling, low-pitched voice); HPV causes recurrent respiratory papillomatosis.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "cancer",
      kind: "process",
      label: "Squamous cell carcinoma grows on or around the folds",
      from: [{ id: "folds", verb: "are disturbed when", type: "causes" }],
      why: {
        beginner: "Smoking and alcohol can cause cancer of the voice box, which makes the voice hoarse even when small.",
        student: "Tobacco and alcohol drive laryngeal squamous cell carcinoma, often preceded by leukoplakia. Glottic tumours cause early hoarseness; supraglottic tumours cause pain, dysphagia, referred otalgia and neck nodes.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "nerve",
      kind: "process",
      label: "Recurrent laryngeal nerve damage paralyses one fold",
      from: [{ id: "folds", verb: "are disturbed when", type: "causes" }],
      predict: "Why is the left vocal fold more often paralysed by chest disease than the right?",
      why: {
        beginner: "The nerve to the voice box runs down into the chest and back up, so a problem in the neck or chest can damage it.",
        student: "Thyroid surgery or cancer, lung cancer at the left hilum, oesophageal cancer, mediastinal nodes and aortic arch aneurysm damage the nerve; the left nerve's course under the aortic arch makes it more vulnerable. Central causes include stroke and brainstem lesions.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "persist",
      kind: "symptom",
      label: "Hoarseness that persists for weeks without improving",
      from: [{ id: "cancer", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A rough voice that does not get better after a few weeks.",
        student: "Laryngitis settles within a couple of weeks; persistent or progressive hoarseness, especially with smoking, weight loss, pain, dysphagia, otalgia or a neck lump, suggests malignancy.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "breathy",
      kind: "sign",
      label: "Breathy, weak voice with a weak cough and coughing on drinking",
      from: [{ id: "nerve", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "When one fold cannot move, air leaks through, the voice is weak and the person may choke on drinks.",
        student: "Incomplete closure gives a breathy voice, short phonation time, a weak non-explosive ('bovine') cough and aspiration of thin fluids.",
      },
      claims: ["ENP-HOA-010"],
    },
    {
      id: "scope",
      kind: "lab",
      label: "Laryngoscopy shows the lesion or an immobile fold",
      from: [
        { id: "benign", verb: "is shown by", type: "reveals" },
        { id: "cancer", verb: "is shown by", type: "reveals" },
        { id: "nerve", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A thin camera passed through the nose shows the vocal folds moving and any lumps on them.",
        student: "Flexible nasendoscopy (with stroboscopy in voice clinics) shows nodules, polyps, leukoplakia, a mass or a fixed fold. Biopsy confirms cancer; CT neck and chest stage it or trace a nerve palsy.",
      },
      claims: ["ENP-HOA-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction with stridor, or aspiration pneumonia",
      from: [
        { id: "cancer", verb: "can cause", type: "risk" },
        { id: "nerve", verb: "can cause", type: "risk" },
      ],
      why: "A growing tumour or bilateral fold palsy (for example after thyroid surgery) narrows the glottis and causes stridor; incomplete closure lets fluid into the airway and causes aspiration pneumonia.",
      claims: ["ENP-HOA-010"],
    },
  ],
  mindMap: [
    { label: "Inflammatory", items: ["Acute viral laryngitis", "Vocal overuse", "Laryngopharyngeal reflux", "Smoking", "Inhaled corticosteroid (candida)"] },
    { label: "Structural", items: ["Vocal fold nodules", "Polyps and cysts", "Reinke's oedema", "Papillomatosis", "Laryngeal cancer"] },
    { label: "Neurological", items: ["Recurrent laryngeal nerve palsy (lung, thyroid, oesophagus, mediastinum, aortic arch)", "Stroke", "Parkinson disease", "Myasthenia gravis", "Motor neurone disease"] },
    { label: "Systemic and functional", items: ["Hypothyroidism", "Muscle tension dysphonia", "Functional dysphonia"] },
    { label: "Red flags", items: ["Persistent unexplained hoarseness", "Smoker or heavy alcohol use", "Stridor", "Dysphagia or odynophagia", "Neck lump", "Referred ear pain", "Weight loss or haemoptysis"] },
    { label: "Key tests", items: ["Flexible nasendoscopy", "Biopsy", "Chest radiograph", "CT neck and chest", "Thyroid function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Hoarseness after a cold or shouting, with sore throat", node: "inflame", presents: ["sore-throat"] },
      { text: "Hoarseness in a teacher or singer, worse after heavy use", node: "benign" },
      { text: "Hoarseness lasting weeks in a smoker, with weight loss", node: "persist", presents: ["weight-loss"] },
      { text: "Pain on swallowing, ear pain or a lump in the neck", node: "cancer", presents: ["swallowing-problems", "painful-ear", "neck-lump"] },
      { text: "Weak, breathy voice and coughing on drinks after neck surgery or with a chest illness", node: "breathy", presents: ["cough", "haemoptysis"] },
      { text: "Noisy breathing or breathlessness", node: "airway", presents: ["stridor", "breathlessness"] },
    ],
    signs: [
      { text: "Rough or strained voice; low-pitched voice in a heavy smoker", node: "benign" },
      { text: "Breathy voice, short phonation time, weak bovine cough", node: "breathy" },
      { text: "Neck lymphadenopathy or thyroid mass", node: "cancer", presents: ["lymphadenopathy"] },
      { text: "Stridor", node: "airway" },
    ],
    labs: [
      { text: "Mass, leukoplakia, nodules or a fixed fold on nasendoscopy", node: "scope", claims: ["ENP-HOA-020"] },
      { text: "Hilar mass or mediastinal widening on chest radiograph", node: "scope", claims: ["ENP-HOA-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (duration, smoking, alcohol, voice use, reflux, surgery) and examination of the neck, mouth, cranial nerves and airway",
        shows: {
          beginner: "Finds out how long the voice has been hoarse and looks for lumps and breathing problems.",
          student: "Duration and progression; red flags; neck nodes and thyroid; stridor; bulbar or other neurological signs.",
        },
        node: "persist",
        claims: ["ENP-HOA-020"],
      },
      { test: "Chest radiograph in smokers or with features of chest disease; thyroid function if hypothyroidism is suspected", shows: "Lung cancer or mediastinal disease affecting the recurrent laryngeal nerve; hypothyroidism.", node: "nerve", claims: ["ENP-HOA-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy (ENT), urgently on a suspected cancer pathway when red flags are present", shows: "Fold lesions, mobility and airway calibre.", node: "scope", claims: ["ENP-HOA-001", "ENP-HOA-020"] },
    ],
    definitive: [
      { test: "Biopsy under general anaesthetic; CT or MRI of neck and chest", shows: "Histology and stage of cancer; the cause along the course of a paralysed nerve.", node: "scope", claims: ["ENP-HOA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor or breathing difficulty: airway emergency; senior anaesthetic and ENT help, keep the patient upright and calm", claims: ["ENP-HOA-020"] },
      { action: "Age 45 or over with persistent unexplained hoarseness or an unexplained neck lump: consider a suspected cancer pathway referral to ENT", claims: ["ENP-HOA-001"] },
    ],
    firstLine: [
      { action: "Acute laryngitis: voice rest (but not whispering), hydration, steam, stop smoking; reassess if not settling within a few weeks", claims: ["ENP-HOA-020"] },
      { action: "Nodules and functional or muscle tension dysphonia: speech and language therapy for voice therapy", claims: ["ENP-HOA-020"] },
      { action: "Inhaled corticosteroid users: rinse the mouth and use a spacer; check for candida", claims: ["ENP-HOA-020"] },
    ],
    definitive: [
      { action: "Laryngeal cancer: multidisciplinary head and neck team; radiotherapy, transoral laser surgery or laryngectomy depending on stage", claims: ["ENP-HOA-020"] },
      { action: "Unilateral fold palsy: treat the cause; voice therapy; injection medialisation or thyroplasty if closure stays poor", claims: ["ENP-HOA-020"] },
    ],
    escalation: [
      { action: "Aspiration with a fold palsy: speech and language therapy swallowing assessment. Neurological causes: neurology. Smoking cessation support for all smokers", claims: ["ENP-HOA-020"] },
    ],
  },
  reasoning: [
    { answer: "Airflow vibrates pliable, fully closing vocal folds, controlled by the recurrent and superior laryngeal nerves." },
    { answer: "Inflammation stiffens the fold cover, lesions add mass, cancer infiltrates the fold, or nerve damage stops it moving." },
    { answer: "Rough, breathy or weak voice, aspiration, and with bilateral palsy or a large tumour, airway obstruction." },
    { answer: "Duration, onset, smoking and alcohol, voice use, surgery, chest or neurological symptoms, dysphagia, ear pain, neck lumps." },
    { answer: "Common: viral laryngitis, overuse, reflux, nodules. Dangerous: laryngeal cancer, lung, oesophageal or thyroid cancer causing nerve palsy, aortic aneurysm, bilateral palsy with stridor, neurological disease." },
    { answer: "Persistent unexplained hoarseness, smoking, stridor, dysphagia or odynophagia, neck lump, referred ear pain, weight loss, haemoptysis." },
    { answer: "Protect the airway, look at the folds early when red flags or persistence are present, treat the cause, and use voice therapy for benign and functional causes." },
    { answer: "A mass changes the plan to biopsy and staging; a palsy adds imaging along the nerve; stridor makes it an airway emergency." },
  ],
  twist: {
    change: "Two days after a total thyroidectomy, a 50-year-old woman has a weak, breathy voice and coughs whenever she drinks water. She has no stridor.",
    consequence: "Unilateral recurrent laryngeal nerve injury is likely. She needs nasendoscopy to confirm fold immobility, a swallowing assessment to manage aspiration risk, and voice therapy; monitor for stridor, which would suggest bilateral injury.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small cancer on the vocal fold causes hoarseness early, whereas a cancer above the folds may not.",
      prompt: "What must happen for the folds to make a clear voice?",
      keyPoints: ["Clear voice needs an even mucosal wave and full closure", "A glottic tumour stiffens and adds mass to the fold", "Wave and closure disrupted", "Even small lesions change voice", "Supraglottic tumours do not affect fold vibration until large"],
      model: "Voice depends on an even mucosal wave and full closure of pliable folds. A glottic tumour stiffens and adds mass to the fold, so even a small lesion disrupts vibration and causes hoarseness. Supraglottic tumours lie above the folds and do not affect vibration until they are large, so they present later with pain, dysphagia or neck nodes.",
      rule: "On the fold, heard early.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman who smokes has had a hoarse, breathy voice for six weeks and has coughed up blood twice. Nasendoscopy shows an immobile left vocal fold with no fold lesion.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Smoker", "Haemoptysis", "Left vocal fold palsy", "Left recurrent laryngeal nerve loops under aortic arch near left hilum", "Lung cancer"],
      model: "A left hilar or mediastinal lung cancer compressing the left recurrent laryngeal nerve. She needs a chest radiograph and urgent CT chest on a suspected lung cancer pathway.",
      answerLabel: "Lung cancer with left recurrent laryngeal nerve palsy",
      rule: "Left cord palsy in a smoker: look in the chest.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old primary school teacher has a hoarse voice that worsens through the week and improves during holidays. She does not smoke. Nasendoscopy shows small symmetrical swellings on both folds at the junction of the anterior and middle thirds.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Vocal fold nodules", why: "Correct. Bilateral, symmetrical, at the point of maximal impact, in a heavy voice user." },
        { text: "Laryngeal carcinoma", why: "Unlikely in a young non-smoker with bilateral symmetrical lesions that vary with use.", errorType: "discrimination" },
        { text: "Reinke's oedema", why: "Diffuse gelatinous swelling, usually in heavy smokers.", errorType: "discrimination" },
        { text: "Recurrent laryngeal nerve palsy", why: "Folds move normally and there are visible lesions.", errorType: "reading" },
        { text: "Acute viral laryngitis", why: "Short-lived and without discrete lesions.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Phonotrauma causes bilateral nodules at the midpoint of the vibrating fold; voice therapy is first-line.",
      rule: "Teacher, both folds, middle third: nodules.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man who drinks heavily and smokes has had hoarseness for five weeks without a preceding cold. Examination of the neck is normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent ENT referral for flexible nasendoscopy", why: "Correct. Persistent unexplained hoarseness in a smoker needs the folds seen promptly." },
        { text: "Trial of a proton pump inhibitor for eight weeks", why: "Treating presumed reflux delays diagnosis of cancer.", errorType: "sequencing" },
        { text: "Antibiotics", why: "Laryngitis is usually viral and this is not acute.", errorType: "knowledge" },
        { text: "Reassure and review in six months", why: "Persistent hoarseness in a high-risk person needs prompt assessment.", errorType: "threshold" },
        { text: "Thyroid ultrasound", why: "No thyroid mass; the folds need to be seen first.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Look at the larynx before attributing persistent hoarseness to reflux, especially in smokers and heavy drinkers.",
      rule: "Persistent hoarseness in a smoker: scope it.",
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old woman has had a hoarse voice for four days after a cold. She has no stridor, no dysphagia and does not smoke.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Voice rest without whispering, fluids, and review if not better within a few weeks", why: "Correct. Acute viral laryngitis is self-limiting." },
        { text: "Urgent suspected cancer referral", why: "Short history after a cold with no red flags.", errorType: "threshold" },
        { text: "Oral antibiotics", why: "Viral cause; antibiotics do not help.", errorType: "knowledge" },
        { text: "Oral corticosteroids", why: "Not needed for uncomplicated laryngitis.", errorType: "application" },
        { text: "CT neck", why: "No indication.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Acute laryngitis settles with supportive care; safety-net for persistence or red flags.",
      rule: "After a cold, rest the voice and safety-net.",
    },
  },
  levels: {
    "Airflow vibrates closed vocal folds, controlled by laryngeal nerves": { beginner: "Air makes the vocal folds vibrate" },
    "Inflammation swells the fold cover (laryngitis, reflux, smoking, overuse)": { beginner: "Swollen vocal folds" },
    "Benign lesions add mass to the folds (nodules, polyps, Reinke's oedema)": { beginner: "Small lumps on the folds" },
    "Squamous cell carcinoma grows on or around the folds": { beginner: "Cancer of the voice box" },
    "Recurrent laryngeal nerve damage paralyses one fold": { beginner: "A damaged nerve stops a fold moving" },
    "Hoarseness that persists for weeks without improving": { beginner: "Hoarseness that will not go" },
    "Breathy, weak voice with a weak cough and coughing on drinking": { beginner: "Weak, breathy voice and choking on drinks" },
    "Laryngoscopy shows the lesion or an immobile fold": { beginner: "A camera shows the folds" },
    "Airway obstruction with stridor, or aspiration pneumonia": { beginner: "Blocked airway or chest infection" },
  },
  enquiry: {
    opening: "Reflux is often blamed for hoarseness, yet acid-suppressing drugs frequently make no difference.",
    questions: [
      {
        question: "Does laryngopharyngeal reflux really cause chronic hoarseness?",
        status: "debated",
        answer: {
          beginner: "Stomach contents may reach the voice box and irritate it, but it is hard to prove, and acid-reducing medicines often do not help.",
          student: "Laryngoscopic signs attributed to reflux (redness, oedema) are common in people without symptoms, and trials of proton pump inhibitors for suspected laryngopharyngeal reflux have shown little benefit over placebo. Non-acid reflux, pepsin and other factors have been proposed.",
          advanced: "Diagnostic tests (pH-impedance monitoring, salivary pepsin) do not agree well, and there is no accepted gold standard, so both the frequency of the condition and the best treatment remain uncertain.",
        },
        discriminate: "In people with chronic hoarseness, does objective evidence of pharyngeal reflux predict response to treatment better than laryngoscopic appearance?",
        limits: "Symptom scores overlap with many other conditions and placebo responses are large.",
        claims: ["ENP-HOA-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-HOA-010", text: "Physiology of phonation and the mucosal wave; laryngeal innervation and the course of the recurrent laryngeal nerves; mechanisms and features of laryngitis, laryngopharyngeal reflux, nodules, polyps, Reinke's oedema, papillomatosis, laryngeal squamous cell carcinoma (glottic versus supraglottic), recurrent laryngeal nerve palsy and its causes, neurological, endocrine and functional dysphonia; complications including stridor and aspiration; debate on reflux. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-HOA-001", text: "NG12: consider a suspected cancer pathway referral for laryngeal cancer in people aged 45 and over with persistent unexplained hoarseness or an unexplained neck lump.", source: "nice-ng12", locator: "Recommendation 1.8.1", review: "unreviewed" },
    { id: "ENP-HOA-020", text: "History and neck, airway and neurological examination; chest radiograph and thyroid function; urgent flexible nasendoscopy on a suspected cancer pathway for persistent unexplained hoarseness or red flags; biopsy and CT or MRI staging; airway emergency management for stridor; supportive care and voice rest for laryngitis; speech and language therapy for nodules and functional dysphonia; inhaler technique; multidisciplinary cancer treatment; voice therapy and medialisation for fold palsy; swallowing assessment; neurology referral; smoking cessation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
