import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sleep problems: how the homeostatic drive and circadian clock produce sleep, and the main causes of poor sleep or
 * excessive sleepiness (insomnia with its psychiatric and physical drivers, obstructive sleep apnoea, restless legs,
 * circadian rhythm disorders, narcolepsy and parasomnias). Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const sleepProblems: TopicPage = {
  slug: "sleep-problems",
  vignette: {
    text:
      "A 52-year-old lorry driver sees his GP because his wife is worried. He snores loudly, she has noticed pauses in his breathing at night, and he wakes with headaches. He has nodded off at traffic lights twice this month. He feels he sleeps all night but never wakes refreshed. Body mass index 36 kg/m2, collar size large, blood pressure 156/94 mmHg.",
    question: "What is the most likely cause of his sleepiness, and what must be addressed first?",
    reveal:
      "Obstructive sleep apnoea: in sleep, the relaxed upper airway collapses repeatedly, oxygen falls and brief arousals fragment sleep, so he is sleepy by day despite a full night in bed. Hypertension and morning headaches fit. The immediate priority is safety: he must not drive while sleepiness impairs his driving, and he must tell the driving licence authority, given his job. Refer for a sleep study; treatment is weight loss and continuous positive airway pressure (CPAP) if moderate or severe or symptomatic.",
  },
  summary: {
    beginner:
      "Sleep problems are either trouble getting or staying asleep (insomnia), or being too sleepy in the day, or odd things happening in sleep. Worry, low mood, pain, caffeine, alcohol and shift work commonly spoil sleep. Some medical conditions, such as blocked breathing in sleep or restless legs, need specific treatment. Sleepiness when driving is dangerous.",
    student:
      "Separate insomnia (difficulty initiating or maintaining sleep, or unrefreshing sleep, with daytime impact) from excessive daytime sleepiness and from parasomnias. Insomnia is usually driven by anxiety, depression, pain, nocturia, substances (caffeine, alcohol, stimulants, some antidepressants, steroids, beta-blockers) and conditioned arousal. Sleepiness suggests obstructive sleep apnoea (OSA), insufficient sleep, sedating medicines, narcolepsy or a circadian rhythm disorder. Restless legs syndrome (RLS) delays sleep onset and is linked to iron deficiency. First-line treatment of chronic insomnia is cognitive behavioural therapy for insomnia (CBT-I); hypnotics are short term only.",
    advanced:
      "Insomnia is best seen as a state of hyperarousal sustained by behaviours meant to help (lying in bed longer, napping, clock-watching), which is why sleep restriction and stimulus control work. Sleep state misperception means self-reported sleep often underestimates measured sleep. Daytime sleepiness scales correlate poorly with apnoea severity, so symptoms and risk, not the number of events alone, guide treatment.",
  },
  normal: {
    beginner: "Sleep pressure builds the longer you are awake, and your body clock tells you when it is night. When both line up, you fall asleep.",
    student:
      "Two processes regulate sleep: homeostatic sleep pressure (process S, linked to adenosine accumulating during waking) and the circadian rhythm (process C), set by the suprachiasmatic nucleus, entrained by light and signalled by melatonin at night. Sleep cycles through non-REM and REM stages several times a night.",
    advanced: "Wakefulness is maintained by monoaminergic, cholinergic and orexin (hypocretin) systems; orexin stabilises the switch between wake and sleep, and its loss in narcolepsy type 1 causes intrusion of REM features into wakefulness.",
  },
  keyPoints: [
    "Ask: trouble sleeping, too sleepy, or strange events in sleep?",
    "Look for depression, anxiety, pain, nocturia, caffeine, alcohol and medicines behind insomnia.",
    "Snoring, witnessed apnoeas and daytime sleepiness: think obstructive sleep apnoea.",
    "Sleepiness and driving: advise not to drive while impaired and to inform the licensing authority.",
    "CBT for insomnia first; hypnotics only short term.",
  ],
  mechanism: [
    {
      id: "twoprocess",
      kind: "trigger",
      label: "Sleep pressure and the body clock together time sleep",
      why: {
        beginner: "Tiredness builds through the day, and the body clock opens a window for sleep at night.",
        student: "Homeostatic drive (adenosine) and circadian timing (suprachiasmatic nucleus, melatonin) align to allow consolidated night sleep; arousal systems must switch off.",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "arousal",
      kind: "process",
      label: "Hyperarousal from stress, mood, pain or stimulants (insomnia)",
      from: [{ id: "twoprocess", verb: "is overridden by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Worry, low mood, pain, caffeine or alcohol keep the brain switched on at night.",
        student: "Anxiety and depression (early morning waking), pain, nocturia, caffeine, nicotine, alcohol (fragments the second half of the night) and some medicines raise arousal; conditioned links between bed and wakefulness maintain it.",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "airway",
      kind: "process",
      label: "Upper airway collapses in sleep (obstructive sleep apnoea)",
      from: [{ id: "twoprocess", verb: "is fragmented when", type: "causes" }],
      predict: "Why does a person with obstructive sleep apnoea feel unrefreshed after 8 hours in bed?",
      why: {
        beginner: "When the throat muscles relax in sleep, the airway closes, oxygen drops, and the brain wakes briefly to reopen it, many times a night.",
        student: "Obesity, a large neck, retrognathia, enlarged tonsils, alcohol and sedatives favour collapse. Each apnoea ends in a brief arousal, so sleep is fragmented without the person remembering waking.",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "legs",
      kind: "process",
      label: "Urge to move the legs delays sleep (restless legs syndrome)",
      from: [{ id: "twoprocess", verb: "is delayed when", type: "causes" }],
      why: {
        beginner: "An uncomfortable urge to move the legs, worse in the evening and eased by moving, stops the person settling.",
        student: "Linked to central dopaminergic dysfunction and brain iron deficiency; secondary causes include iron deficiency, pregnancy, chronic kidney disease and some medicines (antihistamines, antidepressants, dopamine antagonists).",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "clock",
      kind: "process",
      label: "Body clock mistimed or wake systems fail (circadian disorder, narcolepsy)",
      from: [{ id: "twoprocess", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Shift work, jet lag or a late-running body clock, or rarely a brain condition, put sleep at the wrong time.",
        student: "Delayed sleep phase (common in adolescents), shift work disorder and jet lag misalign process C. Narcolepsy causes sleep attacks, cataplexy (sudden loss of tone with emotion), sleep paralysis and vivid hallucinations at sleep onset.",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "sleepy",
      kind: "symptom",
      label: "Poor sleep at night or sleepiness by day",
      from: [
        { id: "arousal", verb: "causes", type: "causes" },
        { id: "airway", verb: "causes", type: "causes" },
        { id: "legs", verb: "causes", type: "causes" },
        { id: "clock", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Lying awake, waking often or too early, or falling asleep in the day without meaning to.",
        student: "Insomnia usually leaves people tired but unable to nap; true sleepiness (falling asleep in passive situations) points to OSA, insufficient sleep, sedating medicines or narcolepsy.",
      },
      claims: ["PSP-SLP-010"],
    },
    {
      id: "study",
      kind: "lab",
      label: "Sleep study shows apnoeas and oxygen dips",
      from: [{ id: "airway", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A test worn overnight records breathing pauses and oxygen levels.",
        student: "Home respiratory polygraphy or oximetry records apnoeas, hypopnoeas and desaturations; the apnoea-hypopnoea index grades severity. Full polysomnography is used when the diagnosis is unclear or another disorder is suspected.",
      },
      claims: ["PSP-SLP-020"],
    },
    {
      id: "accident",
      kind: "complication",
      label: "Road accidents, hypertension, cardiovascular disease, low mood",
      from: [
        { id: "sleepy", verb: "can cause", type: "risk" },
        { id: "airway", verb: "contributes to", type: "risk" },
      ],
      why: {
        beginner: "Sleepiness causes crashes and mistakes; untreated breathing pauses strain the heart and blood vessels.",
        student: "Sleepy drivers have more accidents; OSA is associated with hypertension, atrial fibrillation and cardiovascular events; chronic insomnia is associated with depression and anxiety.",
      },
      claims: ["PSP-SLP-010"],
    },
  ],
  mindMap: [
    { label: "Insomnia drivers", items: ["Anxiety", "Depression", "Pain", "Nocturia", "Caffeine, alcohol, nicotine", "Medicines (steroids, some antidepressants, beta-blockers)"] },
    { label: "Breathing in sleep", items: ["Obstructive sleep apnoea", "Obesity hypoventilation", "Central sleep apnoea (heart failure, opioids)"] },
    { label: "Movement and timing", items: ["Restless legs syndrome", "Periodic limb movements", "Delayed sleep phase", "Shift work and jet lag"] },
    { label: "Central and parasomnias", items: ["Narcolepsy", "Sleepwalking and night terrors", "REM sleep behaviour disorder", "Nightmares (post-traumatic stress)"] },
    { label: "Red flags", items: ["Sleepiness while driving or at work", "Witnessed apnoeas", "Acting out dreams", "Suicidal thoughts with insomnia", "Sudden-onset weakness with emotion"] },
    { label: "Key tests", items: ["Sleep diary", "Epworth Sleepiness Scale", "Overnight oximetry or respiratory polygraphy", "Polysomnography", "Ferritin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Difficulty falling or staying asleep, early morning waking, worry in bed", node: "arousal", presents: ["feeling-anxious", "altered-mood"] },
      { text: "Loud snoring, witnessed pauses in breathing, morning headaches", node: "airway", presents: ["snoring", "headache"] },
      { text: "Urge to move the legs in the evening, eased by walking", node: "legs" },
      { text: "Sleep attacks, collapse with laughter, sleep paralysis", node: "clock", presents: ["blackouts-and-faints"] },
      { text: "Falling asleep while driving or at work; tiredness", node: "sleepy", presents: ["fatigue"] },
    ],
    signs: [
      { text: "Obesity, large neck, small jaw, large tonsils", node: "airway" },
      { text: "High blood pressure", node: "accident", presents: ["high-blood-pressure"] },
      { text: "Pallor or signs of iron deficiency or kidney disease", node: "legs", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Repeated apnoeas and oxygen desaturations overnight", node: "study", claims: ["PSP-SLP-020"] },
      { text: "Low ferritin in restless legs", node: "legs", claims: ["PSP-SLP-003"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sleep history with bed partner, two-week sleep diary, drug and alcohol history, mood screen",
        shows: {
          beginner: "Shows the pattern of sleep and what is disturbing it.",
          student: "Separates insomnia, sleepiness and parasomnia; identifies mood disorder, substances, shift work and poor sleep habits.",
        },
        node: "sleepy",
        claims: ["PSP-SLP-001"],
      },
      { test: "Epworth Sleepiness Scale", shows: "A questionnaire score of daytime sleepiness; supports referral but does not diagnose a cause.", node: "sleepy", claims: ["PSP-SLP-002", "PSP-SLP-020"] },
      { test: "Bloods guided by history: full blood count, ferritin, renal function, thyroid function, glucose", shows: "Iron deficiency or kidney disease in restless legs; thyroid disease or diabetes causing nocturia or tiredness.", node: "legs", claims: ["PSP-SLP-020"] },
    ],
    confirmatory: [
      { test: "Overnight oximetry or home respiratory polygraphy", shows: "Apnoeas, hypopnoeas and desaturations grading OSA severity.", node: "study", claims: ["PSP-SLP-002", "PSP-SLP-020"] },
    ],
    definitive: [
      { test: "Polysomnography and specialist sleep assessment (with daytime sleep latency testing for suspected narcolepsy)", shows: "Sleep stages, limb movements, REM behaviour; rapid onset of REM sleep in narcolepsy.", node: "clock", claims: ["PSP-SLP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sleepiness affecting driving: advise not to drive until treated and to inform the driving licence authority; consider occupational safety", claims: ["PSP-SLP-002", "PSP-SLP-020"] },
      { action: "Ask about suicidal thoughts in anyone with insomnia and low mood", claims: ["PSP-SLP-020"] },
    ],
    firstLine: [
      { action: "Insomnia: treat the driver (mood, pain, nocturia, substances); sleep hygiene advice; CBT for insomnia (first line for short-term and chronic insomnia, including the digital Sleepio programme) with stimulus control and sleep restriction", claims: ["PSP-SLP-001"] },
      { action: "OSA: weight loss, avoid alcohol and sedatives before bed; CPAP for moderate to severe or symptomatic disease", claims: ["PSP-SLP-002", "PSP-SLP-020"] },
    ],
    definitive: [
      { action: "Hypnotics only for severe, distressing short-term insomnia likely to resolve soon: a 3 to 7 day course of a z-drug, avoided in older people if possible; no long-term hypnotics, because of dependence and fall risk", claims: ["PSP-SLP-001"] },
      { action: "Restless legs: correct iron deficiency, review causative medicines; specialist medicines if severe", claims: ["PSP-SLP-003", "PSP-SLP-020"] },
    ],
    escalation: [
      { action: "Refer to a sleep service for suspected OSA, narcolepsy, REM sleep behaviour disorder or unexplained sleepiness; neurology review for REM sleep behaviour disorder", claims: ["PSP-SLP-001", "PSP-SLP-020"] },
    ],
  },
  reasoning: [
    { answer: "Homeostatic sleep pressure and the circadian clock time sleep, and arousal systems switch off." },
    { answer: "Hyperarousal, airway collapse, an urge to move, a mistimed clock or failing wake systems disrupt this." },
    { answer: "Short or fragmented sleep causes daytime impairment, sleepiness, low mood and, in OSA, cardiovascular strain." },
    { answer: "Trouble sleeping, unrefreshing sleep, daytime sleepiness, snoring and apnoeas, leg discomfort, or events in sleep." },
    { answer: "Common: insomnia with anxiety or depression, poor sleep habits, alcohol and caffeine, OSA. Dangerous: sleepiness while driving, severe OSA, depression with suicidal thoughts. Less common: restless legs, circadian disorders, narcolepsy, REM sleep behaviour disorder." },
    { answer: "Falling asleep at the wheel, witnessed apnoeas with heart disease, suicidal thoughts, dream enactment with injury, cataplexy." },
    { answer: "Make safe (driving), treat the driver, CBT for insomnia before medicines, sleep study and CPAP for OSA." },
    { answer: "Driving or safety-critical work, mood disorder, the sleep study result and medicines that worsen sleep or breathing." },
  ],
  twist: {
    change: "The man does not snore and his partner sees no apnoeas, but he lies awake for hours worrying about money, wakes at 4 am and feels hopeless.",
    consequence: "Insomnia with early morning waking now points to depression. Assess mood and suicide risk, treat the depression, and use CBT for insomnia rather than a sleep study first.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with obstructive sleep apnoea is sleepy in the day despite spending enough hours in bed.",
      prompt: "What ends each apnoea?",
      keyPoints: ["Muscle tone falls in sleep", "Upper airway collapses", "Oxygen falls and effort rises", "Brief arousal reopens the airway", "Repeated arousals fragment sleep", "Unrefreshing sleep and daytime sleepiness"],
      model: "In sleep, upper airway muscle tone falls and a narrow airway collapses. Oxygen falls and breathing effort rises until a brief arousal restores tone and reopens it. This repeats many times an hour, so sleep is fragmented and unrefreshing even though the person does not remember waking.",
      rule: "Many tiny wakings make a sleepy day.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old bus driver with hypertension reports loud snoring, choking at night and nodding off at red lights.",
      prompt: "What is the most dangerous issue to act on first?",
      keyPoints: ["Likely obstructive sleep apnoea", "Sleepiness while driving", "Risk to himself and the public", "Stop driving until treated", "Inform the licensing authority and refer for a sleep study"],
      model: "Probable obstructive sleep apnoea with sleepiness while driving a passenger vehicle. Advise him not to drive until treated, explain his duty to inform the licensing authority, and refer urgently for a sleep study.",
      answerLabel: "Obstructive sleep apnoea with sleepy driving",
      rule: "Sleepy at the wheel: stop driving first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman cannot get to sleep because of an unpleasant creeping feeling in her legs each evening, eased by walking about. She is 28 weeks pregnant.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Restless legs syndrome", why: "Correct. Evening urge to move the legs, relieved by movement; pregnancy and iron deficiency are common triggers." },
        { text: "Peripheral neuropathy", why: "Neuropathy causes constant sensory symptoms not relieved by moving.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Causes unilateral swelling and pain, not an evening urge relieved by walking.", errorType: "discrimination" },
        { text: "Night cramps", why: "Cramps are painful sustained contractions, not an urge to move.", errorType: "discrimination" },
        { text: "Primary insomnia", why: "There is a specific sensory driver of the sleeplessness.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The four features (urge to move, worse at rest, worse in the evening, relieved by movement) define restless legs; check ferritin.",
      rule: "Evening urge, eased by moving: restless legs.",
    },
    q4: {
      kind: "investigation",
      stem: "A 49-year-old man with a body mass index of 38 kg/m2 has loud snoring, witnessed apnoeas and daytime sleepiness.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Overnight oximetry or home respiratory polygraphy", why: "Correct. Records apnoeas and desaturations to confirm and grade OSA." },
        { text: "EEG", why: "For seizures, not sleep-disordered breathing.", errorType: "knowledge" },
        { text: "Thyroid function tests alone", why: "May be checked but do not diagnose OSA.", errorType: "application" },
        { text: "Chest radiograph", why: "Does not show sleep-disordered breathing.", errorType: "knowledge" },
        { text: "Daytime sleep latency test", why: "For suspected narcolepsy, not first-line for OSA.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Suspected OSA is confirmed by an overnight study of breathing and oxygen.",
      rule: "Snore, stop, sleepy: overnight study.",
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old teacher has had difficulty falling asleep most nights for 6 months, with no mood disorder, pain or substance use. She lies in bed for hours trying to sleep and naps after work.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Cognitive behavioural therapy for insomnia", why: "Correct. Stimulus control, sleep restriction and cognitive work treat chronic insomnia with lasting benefit." },
        { text: "Long-term nightly hypnotic", why: "Tolerance, dependence and falls; for short courses only.", errorType: "application" },
        { text: "Sedating antihistamine", why: "Poor evidence and next-day sedation.", errorType: "knowledge" },
        { text: "Advise more time in bed", why: "Lengthening time in bed maintains insomnia.", errorType: "mechanism" },
        { text: "CPAP", why: "For OSA, which is not suggested.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Chronic insomnia is maintained by conditioned arousal and sleep habits, which CBT for insomnia targets directly.",
      rule: "Chronic insomnia: CBT before pills.",
    },
  },
  levels: {
    "Sleep pressure and the body clock together time sleep": { beginner: "Tiredness and the body clock bring sleep" },
    "Hyperarousal from stress, mood, pain or stimulants (insomnia)": { beginner: "A switched-on brain cannot sleep" },
    "Upper airway collapses in sleep (obstructive sleep apnoea)": { beginner: "The throat closes during sleep" },
    "Urge to move the legs delays sleep (restless legs syndrome)": { beginner: "Restless legs stop sleep" },
    "Body clock mistimed or wake systems fail (circadian disorder, narcolepsy)": { beginner: "Sleep comes at the wrong time" },
    "Poor sleep at night or sleepiness by day": { beginner: "Bad nights or sleepy days" },
    "Sleep study shows apnoeas and oxygen dips": { beginner: "An overnight test shows breathing pauses" },
    "Road accidents, hypertension, cardiovascular disease, low mood": { beginner: "Crashes, heart strain and low mood" },
  },
  enquiry: {
    opening: "People with insomnia often say they slept for only an hour or two, yet a sleep recording shows several hours of sleep.",
    questions: [
      {
        question: "Why do people with insomnia underestimate how much they sleep?",
        status: "emerging",
        answer: {
          beginner: "In insomnia the brain stays partly alert even in light sleep, so it can feel like being awake.",
          student: "Sleep state misperception is linked to higher fast-frequency brain activity during non-REM sleep and to attention focused on sleep; light sleep can be experienced as wakefulness.",
          advanced: "Whether misperception reflects a distinct subtype or one end of a continuum of hyperarousal is not settled, and standard sleep staging may miss local cortical wake-like activity.",
        },
        discriminate: "Does high-frequency EEG power during non-REM sleep predict the size of the gap between reported and measured sleep?",
        limits: "Studies are small, laboratory sleep differs from home sleep, and definitions vary.",
        claims: ["PSP-SLP-010"],
      },
    ],
  },
  sources: [S.cksRestlessLegs, S.ng202, S.cksInsomnia, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-SLP-010", text: "Two-process model of sleep regulation (adenosine, suprachiasmatic nucleus, melatonin), orexin and narcolepsy; mechanisms of insomnia and hyperarousal, obstructive sleep apnoea, restless legs syndrome and circadian rhythm disorders; consequences including accidents, hypertension, cardiovascular disease and low mood; sleep state misperception. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-SLP-001", text: "Insomnia is persistent difficulty getting to sleep, staying asleep or with sleep quality despite adequate opportunity, with impaired daytime function; short-term is under 3 months, chronic is several nights a week for 3 months or more. Chronic insomnia often coexists with anxiety, depression, chronic pain and other illness; consider OSA, restless legs and parasomnias. Take a thorough history and use a 1 to 2 week sleep diary; give sleep hygiene information to all. Avoid hypnotics where possible. CBT for insomnia is recommended for short-term and chronic insomnia in adults of all ages, and its benefit persists; Sleepio (digital CBTi) is recommended by NICE. Severe short-term insomnia likely to resolve soon: consider a 3 to 7 day z-drug course, avoided in older people if possible; if not likely to resolve, offer CBTi, with short-term z-drug or prolonged-release melatonin (over 55) as adjuncts. Avoid long-term drug treatment. Refer to a sleep clinic or neurology if another sleep disorder is suspected, the diagnosis is uncertain or chronic insomnia does not respond.", source: "nice-cks-insomnia", locator: "Summary", review: "unreviewed" },
    { id: "PSP-SLP-002", text: "NICE NG202: higher prevalence with obesity, resistant hypertension, type 2 diabetes and atrial fibrillation; Epworth Sleepiness Scale (with STOP-Bang considered) but not alone to decide referral; sleep service prioritises vocational drivers, safety-critical jobs and unstable cardiovascular disease. Home respiratory polygraphy first, home oximetry if limited, polysomnography if results are negative with ongoing symptoms; severity mild, moderate or severe from the study. Lifestyle advice for all (weight, smoking, alcohol, sleep hygiene); mild OSAHS without daytime impact usually needs no treatment; fixed-level CPAP for mild OSAHS affecting daily life and for all moderate or severe OSAHS, with telemonitoring and review within 1 month; mandibular advancement splint if CPAP is declined or not tolerated (18 and over, good dental health); positional modifiers for mild or moderate positional OSAHS; tonsillectomy for large tonsils with BMI under 35; oropharyngeal surgery only for severe OSAHS intolerant of CPAP and splint; follow-up in line with DVLA guidance.", source: "nice-ng202", locator: "Recommendations 1.1.2 to 1.1.4, 1.2.2, 1.3.1 to 1.3.6, 1.4.1, 1.5.1, 1.5.2, 1.5.7, 1.6.1, 1.6.6, 1.7.1 to 1.7.4, 1.9.2, 1.9.8", review: "unreviewed" },
    { id: "PSP-SLP-003", text: "CKS restless legs syndrome (revised October 2026): diagnosis needs all of an urge to move the legs with unpleasant sensations, onset or worsening at rest, relief by movement, worse in the evening or night, and no other primary cause (cramps, neuropathy, akathisia, claudication). Secondary causes: pregnancy, iron deficiency, stage 5 CKD, and drugs (some antidepressants and antipsychotics, lithium). Check serum ferritin; other bloods as guided. Treat underlying causes; sleep hygiene, less caffeine and alcohol, stop smoking, regular exercise; review antihistaminergic, serotonergic and antidopaminergic drugs. Iron supplementation if ferritin is 75 ng/mL or less or transferrin saturation under 45%. Moderate to severe symptoms: pregabalin or gabapentin (off-label) is an option; short or intermittent hypnotic for marked sleep disturbance; refer to neurology or a sleep specialist if diagnosis is doubtful or treatment fails.", source: "nice-cks-restless-legs-syndrome", locator: "Summary", review: "unreviewed" },
    { id: "PSP-SLP-020", text: "Epworth Sleepiness Scale; bloods including ferritin; overnight oximetry, polygraphy, polysomnography and sleep latency testing; driving advice; suicide risk in low mood; OSA and restless legs management; narcolepsy and REM sleep behaviour disorder referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
