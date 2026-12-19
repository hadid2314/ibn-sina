import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Snoring: how a narrowed, floppy upper airway vibrates in sleep, the anatomical, nasal and drug-related causes, and
 * how to recognise obstructive sleep apnoea and its consequences. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const snoring: TopicPage = {
  slug: "snoring",
  vignette: {
    text:
      "A 52-year-old lorry driver is brought to his GP by his wife, who says his loud snoring has become unbearable and that he sometimes stops breathing for several seconds before waking with a snort. He falls asleep watching television and once nodded off at traffic lights. His body mass index is 36 kg/m², collar size is large and blood pressure is 156/98 mmHg. Nasal examination is unremarkable and the tonsils are small.",
    question: "What is the most likely explanation, and what are the first steps?",
    reveal:
      "Obstructive sleep apnoea (OSA): in sleep his upper airway muscles relax, and fat around the pharynx lets the airway narrow (snoring) and repeatedly collapse (apnoeas), fragmenting sleep and dropping oxygen levels. The first steps are to assess sleepiness (Epworth Sleepiness Scale), refer to a sleep service for a sleep study, and advise him now not to drive while he is excessively sleepy and about his duty to tell the driving licensing authority. Weight loss, less alcohol and treating his blood pressure all help; continuous positive airway pressure (CPAP) is the main treatment if OSA is confirmed and significant.",
  },
  summary: {
    beginner:
      "Snoring is the noise made when the floppy parts at the back of the throat vibrate as air squeezes past them during sleep. It is common and often harmless, but in some people the throat closes completely for short spells, stopping breathing and disturbing sleep. That is called obstructive sleep apnoea, and it can cause daytime sleepiness, accidents and high blood pressure.",
    student:
      "Snoring is turbulent airflow vibrating the soft palate, uvula and pharyngeal walls when sleep reduces pharyngeal dilator tone. Risk factors: obesity and large neck, alcohol and sedatives, sleeping supine, nasal obstruction, retrognathia, and in children adenotonsillar hypertrophy. Simple snoring must be separated from obstructive sleep apnoea (OSA), with witnessed apnoeas, choking arousals, unrefreshing sleep and excessive daytime sleepiness. Screen with the Epworth Sleepiness Scale and STOP-BANG, confirm with a sleep study (home respiratory polygraphy or polysomnography), and treat OSA with weight loss and continuous positive airway pressure (CPAP), or a mandibular advancement device for milder disease.",
    advanced:
      "Sleepiness correlates imperfectly with the apnoea-hypopnoea index (AHI); some people with severe OSA feel well, while others with mild disease are very sleepy. Collapsibility depends on anatomy, dilator muscle responsiveness, arousal threshold and ventilatory control stability, which helps explain why treatment response varies. Obesity hypoventilation syndrome and central sleep apnoea (heart failure, opioids) are different problems that can coexist.",
  },
  normal: {
    beginner: "When awake, muscles hold the throat open; when asleep they relax a little, but in most people the airway stays open enough for quiet breathing.",
    student:
      "The pharynx has no bony support and is held open by dilator muscles such as genioglossus. Negative inspiratory pressure tends to collapse it. Sleep, especially rapid eye movement (REM) sleep, reduces dilator tone and narrows the airway.",
    advanced: "The pharynx behaves like a collapsible tube (a Starling resistor): flow depends on the pressure surrounding the tube relative to the pressure inside it, so a small change in tissue pressure or muscle tone moves people between open airway, snoring and apnoea.",
  },
  keyPoints: [
    "Snoring plus witnessed apnoeas and daytime sleepiness: think obstructive sleep apnoea.",
    "Obesity, large neck, alcohol, sedatives and supine sleep all worsen snoring.",
    "Sleepy drivers: advise not to drive while sleepy and explain the duty to tell the licensing authority.",
    "Confirm OSA with a sleep study; CPAP is the main treatment for significant OSA.",
    "In children, snoring with apnoeas usually means large tonsils and adenoids.",
  ],
  mechanism: [
    {
      id: "tone",
      kind: "trigger",
      label: "Sleep lowers pharyngeal muscle tone and narrows the airway",
      why: {
        beginner: "When we fall asleep the throat muscles relax, so the airway gets narrower.",
        student: "Reduced genioglossus and other dilator activity in sleep, especially REM, plus negative inspiratory pressure, narrows the unsupported pharynx.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "crowding",
      kind: "process",
      label: "Soft tissue crowds the airway (obesity, tonsils, small jaw)",
      from: [{ id: "tone", verb: "is worsened when", type: "causes" }],
      why: {
        beginner: "Extra fat in the neck, large tonsils or a small jaw leave less room in the throat.",
        student: "Parapharyngeal fat, tongue volume, adenotonsillar hypertrophy (the main cause in children), retrognathia and acromegaly or hypothyroidism reduce airway calibre.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "nasal",
      kind: "process",
      label: "Nasal obstruction increases suction on the pharynx",
      from: [{ id: "tone", verb: "is worsened when", type: "causes" }],
      why: {
        beginner: "A blocked nose makes you suck harder to breathe in, pulling the throat walls together.",
        student: "Septal deviation, polyps, rhinitis or adenoids increase upstream resistance, so inspiratory pressure in the pharynx becomes more negative and mouth breathing moves the jaw and tongue back.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "relax",
      kind: "process",
      label: "Alcohol and sedatives relax the dilator muscles further",
      from: [{ id: "tone", verb: "is worsened when", type: "causes" }],
      why: {
        beginner: "Alcohol and sleeping tablets make the throat muscles even floppier.",
        student: "Alcohol, benzodiazepines, opioids and other sedatives reduce dilator activity and raise the arousal threshold, prolonging obstructive events; supine posture lets the tongue fall back.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "snore",
      kind: "symptom",
      label: "Vibrating palate and pharyngeal walls make the snore",
      from: [
        { id: "crowding", verb: "produces", type: "causes" },
        { id: "nasal", verb: "produces", type: "causes" },
        { id: "relax", verb: "produces", type: "causes" },
      ],
      why: {
        beginner: "Air rushing through the narrow, floppy throat makes the soft tissues flutter and rattle.",
        student: "Turbulent flow through a partly collapsed segment makes the soft palate, uvula and pharyngeal walls oscillate. Loudness does not reliably indicate OSA.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "osa",
      kind: "process",
      label: "Airway repeatedly collapses in sleep (obstructive sleep apnoea)",
      from: [{ id: "crowding", verb: "progresses to", type: "causes" }],
      predict: "Why does a person with obstructive sleep apnoea keep breathing effort going during an apnoea, unlike central apnoea?",
      why: {
        beginner: "Sometimes the throat closes completely, breathing stops for a few seconds, oxygen falls, and the brain briefly wakes the person to open it again.",
        student: "Complete (apnoea) or partial (hypopnoea) obstruction despite continued respiratory effort causes hypoxaemia and hypercapnia, ended by arousal with a surge in sympathetic activity. This repeats through the night.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "sleepy",
      kind: "sign",
      label: "Witnessed apnoeas, choking arousals and daytime sleepiness",
      from: [{ id: "osa", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A partner notices pauses in breathing; the person wakes unrefreshed and dozes off in the day.",
        student: "Witnessed apnoeas, gasping, nocturia, morning headache, poor concentration and a raised Epworth Sleepiness Scale score. STOP-BANG combines snoring, tiredness, observed apnoea, blood pressure, BMI, age, neck size and sex.",
      },
      claims: ["ENP-SNR-010"],
    },
    {
      id: "study",
      kind: "lab",
      label: "Sleep study shows obstructive events and oxygen dips",
      from: [{ id: "osa", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Wearing sensors overnight shows how often breathing stops and how far oxygen drops.",
        student: "Home respiratory polygraphy or oximetry, or polysomnography, records airflow, effort and saturation; the apnoea-hypopnoea index (events per hour) grades severity alongside symptoms.",
      },
      claims: ["ENP-SNR-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Road accidents, hypertension and cardiovascular disease",
      from: [{ id: "osa", verb: "can cause", type: "risk" }],
      why: "Sleepiness raises the risk of road traffic and workplace accidents; repeated hypoxia and sympathetic surges are associated with hypertension, atrial fibrillation, stroke and worse glucose control. Untreated childhood OSA affects behaviour, learning and growth.",
      claims: ["ENP-SNR-010"],
    },
  ],
  mindMap: [
    { label: "Anatomical", items: ["Obesity and large neck", "Adenotonsillar hypertrophy (children)", "Retrognathia", "Macroglossia (acromegaly, hypothyroidism)"] },
    { label: "Nasal", items: ["Septal deviation", "Nasal polyps", "Allergic or chronic rhinitis", "Adenoids"] },
    { label: "Drugs and habits", items: ["Alcohol", "Sedatives and opioids", "Smoking", "Supine sleep"] },
    { label: "Sleep disorders", items: ["Simple snoring", "Obstructive sleep apnoea", "Obesity hypoventilation syndrome", "Central sleep apnoea"] },
    { label: "Red flags", items: ["Witnessed apnoeas", "Sleepiness while driving", "Child with apnoeas or poor growth", "Hypercapnia or right heart failure", "Stridor or a neck mass"] },
    { label: "Key tests", items: ["Epworth Sleepiness Scale and STOP-BANG", "Nasal and oropharyngeal examination", "Blood pressure, thyroid function", "Home sleep study or polysomnography"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loud habitual snoring reported by a bed partner, worse after alcohol or on the back", node: "snore", presents: ["sleep-problems"] },
      { text: "Witnessed pauses in breathing, choking or gasping awakenings", node: "sleepy" },
      { text: "Unrefreshing sleep, daytime sleepiness, poor concentration, morning headache", node: "sleepy", presents: ["fatigue", "headache"] },
      { text: "Blocked nose or mouth breathing", node: "nasal", presents: ["nasal-obstruction"] },
      { text: "Child who snores with pauses, restless sleep and daytime behaviour problems", node: "crowding", presents: ["behavioural-difficulties-in-childhood"] },
    ],
    signs: [
      { text: "Raised BMI and neck circumference", node: "crowding" },
      { text: "Large tonsils, crowded oropharynx, retrognathia", node: "crowding" },
      { text: "Septal deviation, polyps or swollen turbinates", node: "nasal" },
      { text: "High blood pressure, often resistant to treatment", node: "harm", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Raised apnoea-hypopnoea index and oxygen desaturations on a sleep study", node: "study", claims: ["ENP-SNR-020"] },
      { text: "Abnormal thyroid function or features of acromegaly", node: "crowding" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from patient and bed partner; Epworth Sleepiness Scale and STOP-BANG",
        shows: {
          beginner: "Questionnaires show how sleepy the person is and how likely sleep apnoea is.",
          student: "Separates simple snoring from probable OSA and identifies urgent cases, especially drivers and people in safety-critical jobs.",
        },
        node: "sleepy",
        claims: ["ENP-SNR-001", "ENP-SNR-020"],
      },
      { test: "Examination of nose, mouth and neck; BMI, neck circumference and blood pressure; thyroid function if clinically suspected", shows: "Nasal obstruction, tonsillar size, jaw shape, obesity and hypertension.", node: "crowding", claims: ["ENP-SNR-020"] },
    ],
    confirmatory: [
      { test: "Sleep study: home respiratory polygraphy or oximetry, or polysomnography", shows: "Number of apnoeas and hypopnoeas per hour and the depth of oxygen desaturation.", node: "study", claims: ["ENP-SNR-001"] },
    ],
    definitive: [
      { test: "Flexible nasendoscopy (and in selected cases sleep nasendoscopy) in the ENT clinic", shows: "Site of obstruction when nasal or surgical treatment is being considered.", node: "nasal", claims: ["ENP-SNR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Excessive sleepiness in a driver: advise not to drive until the sleepiness is controlled and explain the legal duty to inform the licensing authority; prioritise sleep service referral", claims: ["ENP-SNR-001", "ENP-SNR-020"] },
    ],
    firstLine: [
      { action: "All: weight loss, reduce alcohol especially in the evening, avoid sedatives, stop smoking, sleep on the side, and treat rhinitis or nasal obstruction", claims: ["ENP-SNR-001", "ENP-SNR-020"] },
      { action: "Suspected OSA: refer to a sleep service for a sleep study", claims: ["ENP-SNR-001"] },
    ],
    definitive: [
      { action: "Confirmed OSA with symptoms: continuous positive airway pressure (CPAP); mandibular advancement device for milder disease or CPAP intolerance", claims: ["ENP-SNR-001", "ENP-SNR-020"] },
      { action: "Children with OSA from adenotonsillar hypertrophy: ENT referral for adenotonsillectomy; selected adults: nasal or palatal surgery", claims: ["ENP-SNR-001", "ENP-SNR-020"] },
    ],
    escalation: [
      { action: "Hypercapnia, suspected obesity hypoventilation or right heart failure: urgent respiratory referral for assessment and non-invasive ventilation", claims: ["ENP-SNR-020"] },
    ],
  },
  reasoning: [
    { answer: "Pharyngeal dilator muscles hold the unsupported airway open; their tone falls in sleep, narrowing the airway." },
    { answer: "Soft tissue crowding, nasal obstruction, alcohol and sedatives narrow it further, so airflow becomes turbulent and the tissues vibrate." },
    { answer: "In OSA the airway closes repeatedly, causing hypoxia, arousals, fragmented sleep and sympathetic surges." },
    { answer: "Snoring reported by a partner, witnessed apnoeas, gasping, unrefreshing sleep, daytime sleepiness, morning headache and nocturia." },
    { answer: "Most likely: simple snoring, OSA. Others: nasal obstruction, adenotonsillar hypertrophy in children, hypothyroidism, acromegaly. Dangerous: severe OSA in a driver, obesity hypoventilation, an airway mass." },
    { answer: "Sleepiness at the wheel, safety-critical work, apnoeas in a child, hypercapnia, cor pulmonale, stridor or a neck mass." },
    { answer: "Assess sleepiness and risk, give driving advice, address weight, alcohol and the nose, confirm OSA with a sleep study, then CPAP or an oral device." },
    { answer: "Sleep study severity and symptoms decide on CPAP; a child's large tonsils point to surgery; hypercapnia changes the plan to ventilatory support." },
  ],
  twist: {
    change: "The patient is instead a 5-year-old boy who snores every night with pauses in breathing, sleeps restlessly, wets the bed and is inattentive at school. His tonsils nearly meet in the midline.",
    consequence: "Paediatric OSA from adenotonsillar hypertrophy. Refer to ENT; adenotonsillectomy is usually effective, with a sleep study when the diagnosis or surgical risk is unclear.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why drinking alcohol in the evening makes snoring louder and apnoeas longer.",
      prompt: "What does alcohol do to pharyngeal dilator muscles and to arousal?",
      keyPoints: ["Alcohol reduces dilator muscle tone", "Airway narrows and collapses more easily", "Alcohol raises the arousal threshold", "Apnoeas last longer before arousal", "Deeper desaturation"],
      model: "Alcohol depresses the activity of the pharyngeal dilator muscles such as genioglossus, so the airway narrows and vibrates more and collapses more easily. It also raises the arousal threshold, so each obstruction lasts longer before the brain wakes the person to reopen the airway, deepening oxygen desaturation.",
      rule: "Alcohol: floppier throat, slower rescue.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old bus driver with a BMI of 38 kg/m² snores loudly, his wife has seen him stop breathing at night, and he dozes off in meetings.",
      prompt: "What is the most likely diagnosis, and what must be addressed today?",
      keyPoints: ["Obesity", "Loud snoring", "Witnessed apnoeas", "Excessive daytime sleepiness", "Probable OSA; driving advice now"],
      model: "Obstructive sleep apnoea. He needs advice today not to drive while excessively sleepy, explanation of his duty to inform the licensing authority, and urgent referral for a sleep study.",
      answerLabel: "Obstructive sleep apnoea",
      rule: "Snores, stops, sleepy: OSA.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman's partner complains about her snoring. She sleeps well, wakes refreshed, has no witnessed apnoeas and her Epworth score is normal. BMI is 24 kg/m².",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Simple snoring", why: "Correct. Snoring without apnoeas or daytime sleepiness." },
        { text: "Obstructive sleep apnoea", why: "No witnessed apnoeas, unrefreshing sleep or sleepiness.", errorType: "discrimination" },
        { text: "Narcolepsy", why: "Causes sleepiness and cataplexy, not snoring.", errorType: "knowledge" },
        { text: "Central sleep apnoea", why: "Linked to heart failure or opioids, with pauses rather than isolated snoring.", errorType: "knowledge" },
        { text: "Obesity hypoventilation syndrome", why: "Requires obesity and daytime hypercapnia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Without apnoeas, arousals or sleepiness, snoring is usually simple snoring, managed with lifestyle and nasal measures.",
      rule: "No apnoeas, no sleepiness: simple snoring.",
    },
    q4: {
      kind: "investigation",
      stem: "A 56-year-old man has loud snoring, witnessed apnoeas and an Epworth score suggesting excessive sleepiness.",
      lead: "Which investigation confirms the diagnosis?",
      options: [
        { text: "Overnight sleep study (respiratory polygraphy or polysomnography)", why: "Correct. Measures apnoeas, hypopnoeas and desaturation." },
        { text: "Spirometry", why: "Assesses lower airway obstruction while awake.", errorType: "application" },
        { text: "Arterial blood gas", why: "Useful if hypoventilation is suspected but does not diagnose OSA.", errorType: "discrimination" },
        { text: "CT of the neck", why: "Does not measure obstruction during sleep.", errorType: "application" },
        { text: "Repeat Epworth score in three months", why: "A questionnaire screens; it does not confirm.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "OSA is diagnosed by recording breathing and oxygen saturation during sleep.",
      rule: "Sleep problem: study the sleep.",
    },
    q5: {
      kind: "management",
      stem: "A 50-year-old man has moderate OSA on a sleep study with marked daytime sleepiness. He has tried weight loss and stopped drinking alcohol.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Continuous positive airway pressure (CPAP)", why: "Correct. Splints the airway open and improves sleepiness in symptomatic moderate or severe OSA." },
        { text: "Uvulopalatopharyngoplasty", why: "Not a first-line treatment for adult OSA.", errorType: "sequencing" },
        { text: "Nightly benzodiazepine", why: "Sedatives worsen obstruction.", errorType: "mechanism" },
        { text: "Long-term oxygen therapy", why: "Does not prevent obstruction or arousals.", errorType: "mechanism" },
        { text: "Reassurance only", why: "Symptomatic moderate OSA needs treatment, especially with sleepiness.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "CPAP acts as a pneumatic splint, keeping the pharynx open through the night.",
      rule: "Symptomatic OSA: CPAP splints it.",
    },
  },
  levels: {
    "Sleep lowers pharyngeal muscle tone and narrows the airway": { beginner: "Throat relaxes in sleep" },
    "Soft tissue crowds the airway (obesity, tonsils, small jaw)": { beginner: "Less room in the throat" },
    "Nasal obstruction increases suction on the pharynx": { beginner: "Blocked nose pulls the throat shut" },
    "Alcohol and sedatives relax the dilator muscles further": { beginner: "Alcohol makes it floppier" },
    "Vibrating palate and pharyngeal walls make the snore": { beginner: "Floppy tissue rattles" },
    "Airway repeatedly collapses in sleep (obstructive sleep apnoea)": { beginner: "Breathing stops in sleep" },
    "Witnessed apnoeas, choking arousals and daytime sleepiness": { beginner: "Pauses at night, sleepy by day" },
    "Sleep study shows obstructive events and oxygen dips": { beginner: "Overnight test shows the pauses" },
    "Road accidents, hypertension and cardiovascular disease": { beginner: "Crashes and heart problems" },
  },
  enquiry: {
    opening: "CPAP clearly makes sleepy people less sleepy, but whether it prevents heart attacks and strokes is less clear.",
    questions: [
      {
        question: "Does treating obstructive sleep apnoea with CPAP reduce cardiovascular events?",
        status: "debated",
        answer: {
          beginner: "CPAP helps people feel more awake and safer on the road, but studies have not clearly shown that it prevents heart attacks or strokes.",
          student: "Observational studies link untreated OSA to cardiovascular disease, and CPAP lowers blood pressure modestly. Randomised trials in people without severe sleepiness have not shown a clear reduction in cardiovascular events, possibly because many participants used CPAP for only a few hours a night.",
          advanced: "Possible explanations include low adherence, selection of non-sleepy participants, and differences between OSA phenotypes in hypoxic burden; whether sleepy patients or those with high hypoxic burden benefit more is an open question.",
        },
        discriminate: "Would a trial in sleepy patients with high adherence, stratified by hypoxic burden, show fewer cardiovascular events with CPAP?",
        limits: "Withholding treatment from sleepy patients is unethical, so the group most likely to benefit is the hardest to study.",
        claims: ["ENP-SNR-010"],
      },
    ],
  },
  sources: [S.ng202, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-SNR-010", text: "Pharyngeal dilator tone in sleep and the collapsible airway; mechanisms of snoring from soft tissue crowding, nasal obstruction, alcohol and sedatives; obstructive sleep apnoea, its symptoms and screening tools; cardiovascular, accident and childhood consequences; evidence on CPAP and cardiovascular outcomes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-SNR-001", text: "NICE NG202: higher prevalence with obesity, resistant hypertension, type 2 diabetes and atrial fibrillation; Epworth Sleepiness Scale (with STOP-Bang considered) but not alone to decide referral; sleep service prioritises vocational drivers, safety-critical jobs and unstable cardiovascular disease. Home respiratory polygraphy first, home oximetry if limited, polysomnography if results are negative with ongoing symptoms; severity mild, moderate or severe from the study. Lifestyle advice for all (weight, smoking, alcohol, sleep hygiene); mild OSAHS without daytime impact usually needs no treatment; fixed-level CPAP for mild OSAHS affecting daily life and for all moderate or severe OSAHS, with telemonitoring and review within 1 month; mandibular advancement splint if CPAP is declined or not tolerated (18 and over, good dental health); positional modifiers for mild or moderate positional OSAHS; tonsillectomy for large tonsils with BMI under 35; oropharyngeal surgery only for severe OSAHS intolerant of CPAP and splint; follow-up in line with DVLA guidance.", source: "nice-ng202", locator: "Recommendations 1.1.2 to 1.1.4, 1.2.2, 1.3.1 to 1.3.6, 1.4.1, 1.5.1, 1.5.2, 1.5.7, 1.6.1, 1.6.6, 1.7.1 to 1.7.4, 1.9.2, 1.9.8", review: "unreviewed" },
    { id: "ENP-SNR-020", text: "History from partner, Epworth Sleepiness Scale and STOP-BANG; examination, BMI, neck circumference, blood pressure and thyroid function; home sleep study or polysomnography; nasendoscopy; driving advice and the duty to inform the licensing authority; lifestyle measures; sleep service referral; CPAP or mandibular advancement device; adenotonsillectomy in children; respiratory referral and non-invasive ventilation for hypoventilation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
