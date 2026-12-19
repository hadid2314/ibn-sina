import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Obstructive sleep apnoea. Teaching draft, not clinically reviewed.
 * Assessment, treatment and driving points are general UK teaching and have not been checked against NICE or DVLA guidance.
 */
export const obstructiveSleepApnoea: TopicPage = {
  slug: "obstructive-sleep-apnoea",
  vignette: {
    text:
      "A 52-year-old lorry driver comes with his wife. She says he snores so loudly that she sleeps in another room, and that he stops breathing for several seconds and then snorts awake. He wakes unrefreshed with a headache and has twice nodded off at traffic lights. His collar size is 18 inches, his body mass index is 36 kg/m2 and his blood pressure is 158/96 mmHg.",
    question: "Why does his airway close only when he is asleep, and why does that make him sleepy by day?",
    reveal:
      "Obstructive sleep apnoea syndrome. Awake, his throat muscles hold a narrowed airway open. Asleep, their tone falls and the airway collapses, breathing stops, oxygen falls and the brain briefly wakes to reopen it, hundreds of times a night. Sleep is broken into fragments, so he is sleepy by day. He needs an Epworth score, a sleep study, advice not to drive while sleepy, weight loss and, if confirmed as moderate or severe, continuous positive airway pressure.",
  },
  summary: {
    beginner:
      "In obstructive sleep apnoea the throat keeps closing during sleep. Breathing stops for a few seconds, the brain stirs just enough to open the throat again, and this repeats all night. The person snores loudly, never sleeps deeply and is tired all day. A mask that blows air gently into the throat at night keeps it open.",
    student:
      "Obstructive sleep apnoea (OSA) is repeated collapse of the upper airway during sleep, causing apnoeas and hypopnoeas with oxygen desaturation and arousals. With daytime sleepiness it is called obstructive sleep apnoea/hypopnoea syndrome (OSAHS). Risk factors: obesity, large neck, male sex, enlarged tonsils, a small or set-back jaw, alcohol and sedatives, hypothyroidism, acromegaly. Assess with the Epworth Sleepiness Scale and confirm with a sleep study, which gives the apnoea-hypopnoea index (AHI): 5 to 15 events per hour mild, 15 to 30 moderate, over 30 severe. Treat with weight loss and lifestyle change, continuous positive airway pressure (CPAP) for symptomatic moderate or severe disease, and a mandibular advancement device for milder disease or when CPAP is not tolerated. People must not drive while sleepiness impairs driving.",
    advanced:
      "The AHI correlates poorly with symptoms: sleepiness, not the index alone, drives treatment and driving decisions. Collapsibility is only one trait; a low arousal threshold, unstable ventilatory control and poor dilator muscle responsiveness also contribute, which explains OSA in people who are not obese. CPAP reliably improves sleepiness and lowers blood pressure a little, but a reduction in cardiovascular events has not been clearly shown in trials.",
  },
  normal: {
    beginner: "The throat behind the tongue is a soft tube with no bone to hold it open. Muscles keep it open, and they relax a little during sleep without the throat closing.",
    student:
      "The pharynx is a collapsible segment held open by dilator muscles such as genioglossus, which activate with each inspiration. In sleep their tone falls, most in rapid eye movement (REM) sleep, and airway resistance rises, but the lumen stays patent.",
    advanced: "Patency depends on the balance between negative intraluminal pressure in inspiration, surrounding tissue pressure and dilator muscle activity; lung volume also splints the airway by caudal traction.",
  },
  keyPoints: [
    "Loud snoring, witnessed apnoeas and daytime sleepiness in someone with obesity or a large neck: think OSA.",
    "Epworth Sleepiness Scale measures sleepiness; a sleep study makes the diagnosis.",
    "AHI: 5 to 15 mild, 15 to 30 moderate, over 30 severe.",
    "CPAP for symptomatic moderate or severe disease; weight loss and less evening alcohol for everyone.",
    "Sleepy drivers must stop driving until treated; this matters most for people who drive for a living.",
  ],
  mechanism: [
    {
      id: "narrow",
      kind: "trigger",
      label: "Narrow, floppy upper airway: obesity, large tonsils, small jaw",
      why: {
        beginner: "Fat around the neck, big tonsils or a small jaw leave less room in the throat.",
        student: "Fat deposition around the pharynx and tongue base, adenotonsillar enlargement (the main cause in children), retrognathia, macroglossia (hypothyroidism, acromegaly, Down syndrome).",
      },
      claims: ["RESP-OSA-010"],
    },
    {
      id: "collapse",
      kind: "process",
      label: "Airway collapses when muscle tone falls in sleep",
      from: [{ id: "narrow", verb: "once asleep allows", type: "causes" }],
      predict: "Awake, the throat stays open. What changes at sleep onset that lets it close?",
      why: {
        beginner: "Awake, the throat muscles work hard to hold the passage open. Asleep, they relax and the walls are sucked together on breathing in.",
        student: "Loss of the wakefulness drive to pharyngeal dilators; negative inspiratory pressure closes the airway. Worse supine, in REM sleep, and after alcohol or sedatives.",
      },
      claims: ["RESP-OSA-010"],
    },
    {
      id: "apnoea",
      kind: "process",
      label: "Apnoea: effort continues, airflow stops, oxygen falls",
      from: [{ id: "collapse", verb: "causes", type: "causes" }],
      why: {
        beginner: "The chest keeps trying to breathe against a closed throat, so no air moves and the oxygen level drops.",
        student: "Obstructive events show continued respiratory effort without flow (central apnoea has no effort). PaO2 falls, PaCO2 rises and intrathoracic pressure swings widely.",
      },
      claims: ["RESP-OSA-010"],
    },
    {
      id: "arousal",
      kind: "compensation",
      label: "Brief arousal reopens the airway",
      from: [{ id: "apnoea", verb: "triggers", type: "compensates" }],
      why: {
        beginner: "The brain wakes for a few seconds, the muscles tighten, and the person snorts and breathes again. They do not remember waking.",
        student: "Rising effort, hypoxia and hypercapnia cause cortical arousal and a surge of sympathetic activity; tone returns, the airway opens and the cycle repeats.",
      },
      claims: ["RESP-OSA-010"],
    },
    {
      id: "snore",
      kind: "sign",
      label: "Loud snoring and witnessed pauses",
      from: [{ id: "collapse", verb: "is heard as", type: "causes" }],
      why: "Snoring is vibration of the partly closed pharynx; silence followed by a snort or gasp marks an apnoea ending in arousal. The bed partner gives the history.",
      claims: ["RESP-OSA-010"],
    },
    {
      id: "sleepy",
      kind: "symptom",
      label: "Unrefreshing sleep and daytime sleepiness",
      from: [{ id: "arousal", verb: "repeated all night fragments sleep, causing", type: "causes" }],
      why: {
        beginner: "Sleep broken into short pieces does not rest the brain, however many hours are spent in bed.",
        student: "Loss of slow-wave and REM sleep causes sleepiness, poor concentration, irritability, morning headache and nocturia.",
      },
      claims: ["RESP-OSA-010"],
    },
    {
      id: "study",
      kind: "lab",
      label: "Sleep study: repeated desaturations, raised AHI",
      from: [{ id: "apnoea", verb: "is recorded as", type: "reveals" }],
      why: "Overnight oximetry shows a sawtooth pattern of dips. Respiratory polygraphy adds airflow and effort to count apnoeas and hypopnoeas per hour and to show that they are obstructive.",
      claims: ["RESP-OSA-010"],
    },
    {
      id: "cv",
      kind: "complication",
      label: "Hypertension, arrhythmia, stroke; road accidents",
      from: [
        { id: "arousal", verb: "through repeated sympathetic surges raises the risk of", type: "risk" },
        { id: "sleepy", verb: "at the wheel leads to", type: "risk" },
      ],
      why: {
        beginner: "Each waking jolts the heart and blood vessels, and a sleepy driver can fall asleep at the wheel.",
        student: "Intermittent hypoxia and sympathetic activation are associated with resistant hypertension, atrial fibrillation, stroke and insulin resistance. With obesity hypoventilation, chronic hypercapnic respiratory failure and cor pulmonale can follow.",
      },
      claims: ["RESP-OSA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Obesity", "Large neck circumference", "Male sex", "Enlarged tonsils", "Retrognathia", "Alcohol and sedatives", "Hypothyroidism", "Acromegaly"] },
    { label: "Night symptoms", items: ["Loud snoring", "Witnessed apnoeas", "Choking or gasping", "Nocturia", "Restless sleep"] },
    { label: "Day symptoms", items: ["Excessive sleepiness", "Morning headache", "Poor concentration", "Low mood", "Reduced libido"] },
    { label: "Assessment", items: ["Epworth Sleepiness Scale", "STOP-Bang questionnaire", "Overnight oximetry", "Respiratory polygraphy", "Polysomnography"] },
    { label: "Treatment", items: ["Weight loss", "Less evening alcohol", "Sleeping on the side", "CPAP", "Mandibular advancement device", "Tonsillectomy when tonsils are large"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loud snoring with pauses in breathing seen by a partner", node: "snore", presents: ["snoring"] },
      { text: "Waking choking or gasping", node: "arousal" },
      { text: "Daytime sleepiness, falling asleep unintentionally", node: "sleepy", presents: ["sleep-problems", "fatigue"] },
      { text: "Morning headache", node: "apnoea", presents: ["headache"] },
      { text: "Poor concentration, irritability, low mood", node: "sleepy" },
    ],
    signs: [
      { text: "Obesity and a large neck circumference", node: "narrow" },
      { text: "Crowded oropharynx: large tonsils, long soft palate, large tongue, set-back jaw", node: "narrow" },
      { text: "Raised blood pressure, often hard to control", node: "cv", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Overnight oximetry: repeated dips in saturation", node: "study" },
      { text: "Raised venous bicarbonate or daytime PaCO2 suggests added hypoventilation", node: "cv" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the patient and bed partner, with the Epworth Sleepiness Scale",
        shows: {
          beginner: "How sleepy the person is by day, scored from eight everyday situations.",
          student: "Epworth scores the chance of dozing in eight situations (0 to 24); above 10 is abnormal. It measures sleepiness, not OSA, and a normal score does not exclude it. Ask about driving and occupation.",
        },
        node: "sleepy",
        claims: ["RESP-OSA-001"],
      },
      { test: "Body mass index, neck circumference, blood pressure, examination of the nose and throat", shows: "Anatomical risk and a treatable cause such as large tonsils.", node: "narrow", claims: ["RESP-OSA-020"] },
    ],
    confirmatory: [
      { test: "Home respiratory polygraphy, or overnight oximetry if polygraphy is not available", shows: "Number of apnoeas and hypopnoeas per hour (AHI) and the depth of desaturation. Oximetry alone can miss disease.", node: "study", claims: ["RESP-OSA-001"] },
      { test: "Thyroid function when clinically suggested; blood gas or venous bicarbonate if hypoventilation is suspected", shows: "A contributing cause, or daytime hypercapnia pointing to obesity hypoventilation syndrome.", node: "cv", claims: ["RESP-OSA-020"] },
    ],
    definitive: [
      { test: "In-laboratory polysomnography", shows: "Sleep stages, arousals, airflow, effort and limb movements. Reserved for unclear cases or when another sleep disorder such as narcolepsy is suspected.", node: "study", claims: ["RESP-OSA-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Advise not to drive while sleepiness is enough to impair driving; explain the duty to tell the DVLA once OSA with excessive sleepiness is diagnosed; arrange faster assessment for vocational drivers and safety-critical workers", claims: ["RESP-OSA-001", "RESP-OSA-020"] },
    ],
    firstLine: [
      { action: "Lifestyle: weight loss, less alcohol in the evening, avoiding sedatives, stopping smoking, sleeping on the side, good sleep habits", claims: ["RESP-OSA-001"] },
      { action: "CPAP for symptomatic moderate or severe OSA, and for mild OSA with symptoms that affect daily life when lifestyle measures are not enough", claims: ["RESP-OSA-001"] },
    ],
    definitive: [
      { action: "Customised or semi-customised mandibular advancement splint when CPAP is declined or not tolerated, in adults with good dental and periodontal health", claims: ["RESP-OSA-001"] },
      { action: "Treat contributing causes: tonsillectomy for large obstructive tonsils with BMI under 35, thyroid replacement, nasal treatment to help CPAP use", claims: ["RESP-OSA-001", "RESP-OSA-020"] },
    ],
    escalation: [
      { action: "Persistent sleepiness on CPAP: check mask fit and hours of use, then look for another cause. Daytime hypercapnia: refer for non-invasive ventilation. Severe obesity: consider weight management services and bariatric surgery", claims: ["RESP-OSA-001", "RESP-OSA-020"] },
    ],
  },
  reasoning: [
    { answer: "Pharyngeal dilator muscles keep a boneless airway open, with less tone during sleep." },
    { answer: "A crowded airway collapses when sleep removes the muscle tone that was holding it open." },
    { answer: "Each apnoea ends in hypoxia, a sympathetic surge and an arousal, so sleep is fragmented and blood pressure rises." },
    { answer: "Loud snoring, witnessed pauses, unrefreshing sleep and daytime sleepiness, usually with obesity and a large neck." },
    { answer: "Simple snoring, insufficient sleep, shift work, depression, sedating medicines, hypothyroidism, narcolepsy, restless legs, central sleep apnoea, obesity hypoventilation." },
    { answer: "Sleepiness while driving, a safety-critical job, daytime hypercapnia, signs of right heart failure, or planned surgery with sedation." },
    { answer: "Reduce the load on the airway (weight, alcohol, position) and splint it open at night with CPAP or bring the jaw forward." },
    { answer: "Severity of symptoms rather than the index alone, occupation, tolerance of CPAP, a surgically correctable cause, and coexisting hypoventilation." },
  ],
  twist: {
    change: "The same man is also breathless on exertion with swollen ankles. His oxygen saturation awake is 89% and an arterial blood gas shows a PaCO2 of 7.1 kPa with a raised bicarbonate.",
    consequence: "Daytime hypercapnia means obesity hypoventilation syndrome, not OSA alone. He has chronic type 2 respiratory failure and needs urgent referral to a sleep and ventilation service; many need non-invasive ventilation, not CPAP alone, and sedatives and uncontrolled oxygen are dangerous.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a man with OSA who spends eight hours in bed is sleepy all day.",
      prompt: "What ends each apnoea?",
      keyPoints: ["Airway collapses when dilator tone falls in sleep", "Hypoxia, hypercapnia and effort trigger an arousal", "Arousal restores tone and reopens the airway", "Hundreds of arousals fragment sleep and remove deep and REM sleep"],
      model: "Each time the airway closes, falling oxygen, rising carbon dioxide and increasing effort wake the brain for a few seconds. Tone returns and breathing restarts, but sleep is interrupted. Repeated many times an hour, this prevents sustained deep and REM sleep, so total time in bed is normal but sleep is not restorative.",
      rule: "The arousal saves the airway and costs the sleep.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old snores every night, breathes through his mouth, is restless in bed and has become inattentive and overactive at school. His tonsils almost meet in the midline.",
      prompt: "What is the likely diagnosis and usual treatment?",
      keyPoints: ["Obstructive sleep apnoea in a child", "Adenotonsillar enlargement is the usual cause", "Behaviour change is commoner than sleepiness", "Refer to ear, nose and throat surgeons for adenotonsillectomy"],
      model: "Childhood obstructive sleep apnoea from large tonsils and adenoids. Children show poor attention and hyperactivity more often than sleepiness. Adenotonsillectomy is the usual treatment.",
      answerLabel: "OSA from adenotonsillar enlargement",
      rule: "Snoring child with poor behaviour: look at the tonsils.",
    },
    q3: {
      kind: "investigation",
      stem: "A 48-year-old taxi driver with obesity snores loudly, has witnessed apnoeas and an Epworth score of 16.",
      lead: "Which investigation confirms the diagnosis?",
      options: [
        { text: "Overnight sleep study (respiratory polygraphy)", why: "Correct. It counts apnoeas and hypopnoeas per hour and shows they are obstructive." },
        { text: "Epworth Sleepiness Scale repeated in a month", why: "Measures sleepiness; it cannot diagnose OSA.", errorType: "knowledge" },
        { text: "Spirometry", why: "Assesses the lower airways when awake; normal in OSA.", errorType: "mechanism" },
        { text: "CT of the head", why: "Sleepiness with snoring and apnoeas is not a structural brain problem.", errorType: "application" },
        { text: "Daytime arterial blood gas", why: "Usually normal in OSA; useful only if hypoventilation is suspected.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Questionnaires select who to test; the sleep study measures the events.",
      rule: "Suspect on history, confirm with a sleep study.",
    },
    q4: {
      kind: "management",
      stem: "A sleep study in a 55-year-old with marked daytime sleepiness shows an AHI of 38 events per hour. He has begun to lose weight.",
      lead: "Which treatment is most appropriate now?",
      options: [
        { text: "Continuous positive airway pressure at night", why: "Correct. First-line treatment for symptomatic moderate or severe OSA." },
        { text: "Mandibular advancement device", why: "An option for mild disease or CPAP intolerance, less effective in severe disease.", errorType: "sequencing" },
        { text: "Zopiclone at night", why: "Sedatives reduce airway tone and blunt arousal, making apnoeas worse.", errorType: "mechanism" },
        { text: "Oxygen overnight by nasal cannulae", why: "Does not open the airway and may prolong apnoeas.", errorType: "mechanism" },
        { text: "Palatal surgery", why: "Not first line; benefit is uncertain and it can make later CPAP harder.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "An AHI over 30 with sleepiness is severe OSAHS: CPAP splints the airway open.",
      rule: "Sleepy and moderate or severe: CPAP.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Two men with obesity both snore and have a raised AHI. One is found to have obesity hypoventilation syndrome as well.",
      lead: "Which finding identifies him?",
      options: [
        { text: "Raised PaCO2 on a daytime blood gas", why: "Correct. Awake hypercapnia defines obesity hypoventilation." },
        { text: "An Epworth score of 14", why: "Sleepiness occurs in both.", errorType: "discrimination" },
        { text: "Witnessed apnoeas", why: "A feature of OSA, present in both.", errorType: "discrimination" },
        { text: "A neck circumference of 45 cm", why: "A risk factor for OSA, not a marker of hypoventilation.", errorType: "knowledge" },
        { text: "Sawtooth dips on overnight oximetry", why: "The pattern of OSA; hypoventilation causes sustained low saturation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "In OSA alone, gases are normal when awake. Daytime hypercapnia means ventilation is inadequate even with an open airway.",
      rule: "Awake hypercapnia is not just OSA.",
    },
  },
  levels: {
    "Narrow, floppy upper airway: obesity, large tonsils, small jaw": { beginner: "A narrow, soft throat" },
    "Airway collapses when muscle tone falls in sleep": { beginner: "The throat closes during sleep" },
    "Apnoea: effort continues, airflow stops, oxygen falls": { beginner: "Breathing stops and oxygen drops" },
    "Brief arousal reopens the airway": { beginner: "The brain wakes briefly to reopen the throat" },
    "Loud snoring and witnessed pauses": { beginner: "Loud snoring with pauses" },
    "Unrefreshing sleep and daytime sleepiness": { beginner: "Tired all day" },
    "Sleep study: repeated desaturations, raised AHI": { beginner: "An overnight test counts the pauses" },
    "Hypertension, arrhythmia, stroke; road accidents": { beginner: "Strain on the heart, and crashes from sleepiness" },
  },
  enquiry: {
    opening: "People with untreated sleep apnoea have more strokes and heart attacks. It seems obvious that treating the apnoea should prevent them.",
    questions: [
      {
        question: "If OSA is linked to cardiovascular disease, why have trials of CPAP not clearly shown fewer heart attacks and strokes?",
        status: "debated",
        answer: {
          beginner: "The mask makes people less sleepy and lowers blood pressure a little. Whether it prevents heart attacks is not proven. People with sleep apnoea often also have obesity and diabetes, which harm the heart on their own.",
          student: "Observational studies link OSA with hypertension, atrial fibrillation and stroke, but obesity confounds the association. Randomised trials show CPAP improves sleepiness and quality of life and modestly lowers blood pressure; they have not consistently shown fewer cardiovascular events.",
          advanced: "Explanations offered include low nightly CPAP use in trials, exclusion of the sleepiest patients for ethical reasons, short follow-up, and the possibility that the AHI is the wrong measure of harm compared with hypoxic burden. It is also possible that much of the association is not causal.",
        },
        discriminate: "Do people who use CPAP for most of the night have fewer events than low users after adjusting for how healthy adherent people are in general?",
        limits: "Adherence analyses are not randomised comparisons, and sleepy patients cannot ethically be left untreated for years.",
        claims: ["RESP-OSA-010"],
      },
    ],
  },
  sources: [S.ng202, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-OSA-010", text: "Upper airway anatomy and control in sleep, mechanism of obstructive apnoea and arousal, risk factors, clinical features in adults and children, cardiovascular associations, obesity hypoventilation, and the general state of trial evidence on CPAP and cardiovascular outcomes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-OSA-001", text: "NICE NG202: higher prevalence with obesity, resistant hypertension, type 2 diabetes and atrial fibrillation; Epworth Sleepiness Scale (with STOP-Bang considered) but not alone to decide referral; sleep service prioritises vocational drivers, safety-critical jobs and unstable cardiovascular disease. Home respiratory polygraphy first, home oximetry if limited, polysomnography if results are negative with ongoing symptoms; severity mild, moderate or severe from the study. Lifestyle advice for all (weight, smoking, alcohol, sleep hygiene); mild OSAHS without daytime impact usually needs no treatment; fixed-level CPAP for mild OSAHS affecting daily life and for all moderate or severe OSAHS, with telemonitoring and review within 1 month; mandibular advancement splint if CPAP is declined or not tolerated (18 and over, good dental health); positional modifiers for mild or moderate positional OSAHS; tonsillectomy for large tonsils with BMI under 35; oropharyngeal surgery only for severe OSAHS intolerant of CPAP and splint; follow-up in line with DVLA guidance.", source: "nice-ng202", locator: "Recommendations 1.1.2 to 1.1.4, 1.2.2, 1.3.1 to 1.3.6, 1.4.1, 1.5.1, 1.5.2, 1.5.7, 1.6.1, 1.6.6, 1.7.1 to 1.7.4, 1.9.2, 1.9.8", review: "unreviewed" },
    { id: "RESP-OSA-020", text: "Examination findings; thyroid tests and blood gas for hypoventilation; detail of DVLA notification duties; management of persistent sleepiness on CPAP and referral for non-invasive ventilation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
