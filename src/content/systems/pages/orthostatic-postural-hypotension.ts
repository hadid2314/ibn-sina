import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Orthostatic (postural) hypotension. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const orthostaticPosturalHypotension: TopicPage = {
  slug: "orthostatic-postural-hypotension",
  vignette: {
    text:
      "An 81-year-old woman has fallen three times in a month, each time within a minute of getting out of bed or standing up from her chair. She feels light-headed, her vision greys and her legs give way; she has not lost consciousness or bitten her tongue. Six weeks ago tamsulosin was added for urinary symptoms, and she already takes ramipril, amlodipine and furosemide. Lying, her blood pressure is 148/82 mmHg with a pulse of 72 beats per minute. After one minute standing it is 112/68 mmHg with a pulse of 76, and she feels dizzy.",
    question: "Why does her blood pressure fall when she stands, and why has her pulse hardly changed?",
    reveal:
      "Orthostatic hypotension, made worse by her medicines. On standing, blood pools in the legs and the reflex that should tighten vessels and speed the heart is blunted by age and blocked by an alpha-blocker on top of three blood pressure medicines. Too little blood reaches the brain and she falls. The first step is to review and reduce the medicines responsible, check for dehydration and other causes, and teach her how to stand up safely.",
  },
  summary: {
    beginner:
      "When you stand up, gravity pulls blood down into your legs. Normally the body tightens blood vessels and speeds the heart within seconds so the brain still gets enough blood. In orthostatic hypotension that response is too weak, blood pressure drops, and the person feels dizzy or faints. Common reasons are medicines, not having enough fluid in the body, and nerve problems in older age. Changing medicines and standing up slowly usually help.",
    student:
      "Orthostatic (postural) hypotension is a sustained fall in systolic blood pressure (BP) of at least 20 mmHg, or in diastolic BP of at least 10 mmHg, within 3 minutes of standing. It results from failure of the baroreflex to compensate for venous pooling. Causes: medicines (antihypertensives, diuretics, alpha-blockers, nitrates, antidepressants, antipsychotics, levodopa), volume depletion (dehydration, bleeding, adrenal insufficiency), autonomic failure (diabetes, Parkinson's disease, multiple system atrophy, pure autonomic failure, amyloidosis) and ageing or prolonged bed rest. It presents with light-headedness, visual dimming, falls or syncope on standing. Diagnose with lying and standing BP. Manage by treating the cause and reviewing medicines, then non-drug measures, and only then medicines such as fludrocortisone or midodrine under specialist advice.",
    advanced:
      "The heart rate response separates the mechanisms: a brisk tachycardia implies an intact reflex responding to volume depletion, while little or no rise despite a large fall in pressure implies neurogenic failure. Neurogenic orthostatic hypotension often coexists with supine hypertension, so treating one worsens the other. Delayed orthostatic hypotension, appearing after more than 3 minutes, and an initial transient drop in the first seconds are missed by a standard bedside test.",
  },
  normal: {
    beginner: "On standing, sensors in the neck arteries notice the drop in pressure and tell the blood vessels to tighten and the heart to beat a little faster. Leg muscles squeeze blood back up.",
    student:
      "Standing shifts blood to the legs and splanchnic veins, reducing venous return, stroke volume and arterial pressure. Carotid sinus and aortic arch baroreceptors reduce their firing, the brainstem increases sympathetic and withdraws vagal outflow, and vasoconstriction with a modest rise in heart rate restores pressure within seconds. Cerebral autoregulation maintains brain flow across a range of pressures.",
    advanced: "Longer-term defence depends on plasma volume, regulated by the renin-angiotensin-aldosterone system and vasopressin.",
  },
  keyPoints: [
    "Fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing.",
    "Measure lying after 5 minutes of rest, then standing at 1 and 3 minutes.",
    "Review the medicines first.",
    "Little rise in heart rate despite a big drop suggests autonomic failure.",
    "Loss of consciousness without warning, on exertion or when lying down is not postural: look for a cardiac cause.",
    "Non-drug measures come before fludrocortisone or midodrine.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Medicines, low circulating volume, autonomic failure or ageing",
      why: {
        beginner: "Tablets that lower blood pressure, being dry, or damaged nerves can each stop the body adjusting when you stand.",
        student: "Medicines block vasoconstriction or reduce volume. Volume depletion leaves too little preload. Autonomic neuropathy or central autonomic degeneration interrupts the reflex. Ageing stiffens arteries and blunts baroreceptor sensitivity.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "pool",
      kind: "process",
      label: "On standing, blood pools in the legs and abdomen",
      from: [{ id: "cause", verb: "leaves the body unprepared when", type: "causes" }],
      why: {
        beginner: "Gravity pulls blood downwards into the veins of the legs and tummy.",
        student: "Several hundred millilitres shift to the capacitance veins below the heart. This is normal; the abnormality lies in the response.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "return",
      kind: "process",
      label: "Venous return and cardiac output fall",
      from: [{ id: "pool", verb: "so that", type: "causes" }],
      why: {
        beginner: "Less blood comes back to the heart, so less is pumped out.",
        student: "Reduced preload lowers stroke volume by the Frank-Starling mechanism.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "reflex",
      kind: "compensation",
      label: "Baroreflex should raise vascular tone and heart rate, but is inadequate",
      from: [{ id: "return", verb: "should be corrected by the", type: "compensates" }],
      predict: "If the reflex is intact but there is too little blood, what happens to the pulse? And if the nerves have failed?",
      why: {
        beginner: "The safety reflex is too slow, too weak or blocked by a medicine.",
        student: "Intact reflex with low volume: marked tachycardia but pressure still falls. Failed efferent sympathetic pathway: little vasoconstriction and little heart rate rise. Alpha-blockers and vasodilators block the vascular response directly.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "bp",
      kind: "lab",
      label: "Sustained fall in blood pressure on standing",
      from: [{ id: "reflex", verb: "when it fails, is measured as a", type: "reveals" }],
      why: "A drop of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing, ideally with reproduction of symptoms.",
      claims: ["CV-OH-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Blood flow to the brain and retina falls",
      from: [{ id: "bp", verb: "below the autoregulatory range means", type: "causes" }],
      why: {
        beginner: "The head is the highest point, so it is the first place to run short of blood.",
        student: "When arterial pressure at head level falls below the lower limit of autoregulation, cerebral and retinal perfusion fall.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "dizzy",
      kind: "symptom",
      label: "Light-headedness, dimmed vision and weakness on standing, relieved by sitting",
      from: [{ id: "brain", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The brain and eyes complain first; sitting or lying down puts things right within moments.",
        student: "Presyncope, visual greying or blurring, weakness, and sometimes an ache across the neck and shoulders from muscle hypoperfusion. Worse in the morning, after meals, in heat and after alcohol.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "falls",
      kind: "complication",
      label: "Syncope, falls and fractures",
      from: [{ id: "brain", verb: "if severe leads to", type: "risk" }],
      why: {
        beginner: "A faint or fall can break a hip or cause a head injury.",
        student: "A common and treatable contributor to falls in older people, with loss of confidence and independence as well as injury.",
      },
      claims: ["CV-OH-010"],
    },
    {
      id: "supine",
      kind: "complication",
      label: "Supine hypertension in autonomic failure",
      from: [{ id: "cause", verb: "when the nerves cannot regulate pressure in either direction, leads to", type: "risk" }],
      why: {
        beginner: "The same faulty control can let blood pressure run too high when lying flat.",
        student: "Loss of baroreflex buffering lets pressure rise when lying, and pressor medicines make it worse. It limits treatment and causes night-time diuresis, which worsens the morning drop.",
      },
      claims: ["CV-OH-010"],
    },
  ],
  mindMap: [
    { label: "Medicines", items: ["Antihypertensives", "Diuretics", "Alpha-blockers", "Nitrates", "Tricyclic antidepressants", "Antipsychotics", "Levodopa and dopamine agonists", "Opioids and alcohol"] },
    { label: "Low volume", items: ["Dehydration", "Vomiting and diarrhoea", "Haemorrhage", "Adrenal insufficiency", "Poorly controlled diabetes"] },
    { label: "Autonomic failure", items: ["Diabetic neuropathy", "Parkinson's disease", "Multiple system atrophy", "Pure autonomic failure", "Amyloidosis", "Spinal cord injury"] },
    { label: "Aggravating factors", items: ["Early morning", "After meals", "Heat", "Prolonged bed rest", "Straining"] },
    { label: "Non-drug measures", items: ["Rise in stages", "Adequate fluids", "Counter-pressure manoeuvres", "Compression garments", "Head-up tilt of the bed", "Small frequent meals"] },
  ],
  presentation: {
    symptoms: [
      { text: "Light-headedness or dizziness within moments of standing", node: "dizzy", presents: ["dizziness"] },
      { text: "Greying or blurring of vision", node: "dizzy", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Blackouts on standing", node: "falls", presents: ["blackouts-and-faints"] },
      { text: "Falls, often unexplained", node: "falls", presents: ["falls"] },
      { text: "Other autonomic symptoms: constipation, urinary problems, erectile dysfunction, reduced sweating", node: "cause" },
    ],
    signs: [
      { text: "Postural drop on lying and standing blood pressure", node: "bp", presents: ["low-blood-pressure"] },
      { text: "Heart rate rises briskly (volume depletion) or hardly at all (autonomic failure)", node: "reflex" },
      { text: "Dry mucous membranes, reduced skin turgor", node: "cause", presents: ["dehydration"] },
      { text: "Parkinsonism or peripheral neuropathy", node: "cause" },
      { text: "High blood pressure when lying flat", node: "supine", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Raised urea, abnormal sodium or potassium", node: "cause", presents: ["electrolyte-abnormalities"] },
      { text: "Anaemia", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Lying and standing blood pressure with heart rate",
        shows: {
          beginner: "Blood pressure is taken after lying down for five minutes, then at one and three minutes after standing, to see whether it drops.",
          student: "Lie for 5 minutes; measure; stand; measure at 1 and 3 minutes, noting symptoms. A fall of at least 20 mmHg systolic or 10 mmHg diastolic is diagnostic. A sitting-to-standing test is less sensitive.",
        },
        node: "bp",
        claims: ["CV-OH-020"],
      },
      { test: "Medicines review, including recent changes and over-the-counter products", shows: "The commonest reversible cause, particularly when several agents act together.", node: "cause", claims: ["CV-OH-020"] },
      { test: "12-lead ECG", shows: "Arrhythmia, conduction disease or structural heart disease that would point to cardiac syncope instead.", node: "falls", claims: ["CV-OH-020"] },
      { test: "FBC, U&E, glucose and HbA1c, vitamin B12", shows: "Anaemia, dehydration, electrolyte disturbance, diabetes and a treatable cause of neuropathy.", node: "cause", claims: ["CV-OH-020"] },
    ],
    confirmatory: [
      { test: "Early morning cortisol, or a short Synacthen test, if adrenal insufficiency is possible", shows: "Low cortisol, especially with hyponatraemia, hyperkalaemia, pigmentation or weight loss.", node: "cause", claims: ["CV-OH-020"] },
      { test: "24-hour ambulatory blood pressure monitoring", shows: "Post-prandial and early morning falls, and supine or night-time hypertension.", node: "supine", claims: ["CV-OH-020"] },
    ],
    definitive: [
      { test: "Tilt-table testing with beat-to-beat monitoring and autonomic function tests", shows: "Confirms delayed or initial orthostatic hypotension, separates it from reflex syncope and postural tachycardia syndrome, and characterises autonomic failure.", node: "reflex", claims: ["CV-OH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Symptomatic now: lie the person flat and raise the legs; look for and treat bleeding, sepsis or dehydration", claims: ["CV-OH-020"] },
      { action: "Assess for injury after a fall and for features of cardiac syncope that need urgent referral", claims: ["CV-OH-001", "CV-OH-020"] },
    ],
    firstLine: [
      { action: "Reduce, stop or retime the medicines responsible where it is safe to do so, weighing the reason each was prescribed", claims: ["CV-OH-020"] },
      { action: "Education: rise in stages, sit on the edge of the bed first, avoid standing still for long, hot baths, large meals and alcohol; maintain fluid intake", claims: ["CV-OH-020"] },
      { action: "Counter-pressure manoeuvres (leg crossing, buttock and calf tensing), compression garments, and raising the head of the bed at night", claims: ["CV-OH-020"] },
    ],
    definitive: [
      { action: "Treat the underlying cause: replace volume, treat anaemia, control diabetes, replace steroids in adrenal insufficiency", claims: ["CV-OH-020"] },
      { action: "Persistent symptoms despite these measures: specialist advice on fludrocortisone or midodrine, with monitoring for supine hypertension, oedema and hypokalaemia", claims: ["CV-OH-020"] },
    ],
    escalation: [
      { action: "Refer to a falls, syncope or autonomic service when the cause is unclear, symptoms are disabling or a neurodegenerative disorder is suspected", claims: ["CV-OH-020"] },
      { action: "Multifactorial falls assessment, bone health review and driving advice where relevant", claims: ["CV-OH-020"] },
    ],
  },
  reasoning: [
    { answer: "On standing, the baroreflex tightens vessels and raises heart rate within seconds to offset venous pooling." },
    { answer: "The reflex is blocked by medicines, defeated by low volume or interrupted by autonomic nerve damage." },
    { answer: "Arterial pressure falls, the brain is underperfused, and the person feels faint or falls." },
    { answer: "Light-headedness, dimmed vision or a fall within moments of standing, eased by sitting or lying down." },
    { answer: "Vasovagal syncope, cardiac arrhythmia, aortic stenosis, postural tachycardia syndrome, vertigo, hypoglycaemia, seizure." },
    { answer: "Syncope on exertion or lying down, no warning, palpitations, an abnormal ECG, a family history of sudden death, or signs of bleeding." },
    { answer: "Confirm the drop, remove the cause, starting with medicines and volume, add physical measures, and use pressor medicines last." },
    { answer: "The heart rate response, supine blood pressure, the indication for each medicine and whether a progressive autonomic disorder is present." },
  ],
  twist: {
    change: "A 45-year-old woman has the same postural drop, but her pulse rises from 78 to 124 beats per minute on standing, she has lost weight, craves salt and has darkened skin creases. Her sodium is low and potassium high.",
    consequence: "A brisk tachycardia means the reflex is intact and the problem is too little circulating volume. With pigmentation and these electrolytes this is adrenal insufficiency, which needs urgent cortisol testing and steroid replacement, not advice about standing up slowly.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the body normally maintains blood pressure on standing, and where this fails in autonomic neuropathy.",
      prompt: "Follow the baroreflex from sensor to effector.",
      keyPoints: ["Venous pooling reduces venous return and stroke volume", "Baroreceptors in the carotid sinus and aortic arch fire less", "Sympathetic outflow rises and vagal tone falls", "In neuropathy the efferent vasoconstrictor response is lost, with little heart rate rise"],
      model: "Standing pools blood in the legs, lowering venous return, stroke volume and arterial pressure. Baroreceptors in the carotid sinus and aortic arch reduce their firing, and the brainstem responds by increasing sympathetic outflow and withdrawing vagal tone, which constricts vessels and speeds the heart. In autonomic neuropathy the sympathetic efferent fibres are damaged, so vessels do not constrict and the heart rate hardly rises, and pressure falls.",
      rule: "Pooling is normal; failure to respond is the disease.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with Parkinson's disease on co-careldopa feels faint every morning on getting up. Lying BP is 168/94 mmHg; standing at 3 minutes it is 118/70 mmHg with a pulse rise of 4 beats per minute.",
      prompt: "What is the diagnosis and what do the heart rate and lying pressure tell you?",
      keyPoints: ["Drop of more than 20 mmHg systolic", "Minimal heart rate response", "Neurogenic orthostatic hypotension", "Supine hypertension limits treatment"],
      model: "Neurogenic orthostatic hypotension from autonomic involvement in Parkinson's disease, aggravated by levodopa. The almost absent heart rate rise shows the reflex has failed. The high lying pressure is supine hypertension, which means antihypertensives would worsen his falls and pressor medicines must be used cautiously.",
      answerLabel: "Neurogenic orthostatic hypotension",
      rule: "Big drop, flat pulse: the nerves have failed.",
    },
    q3: {
      kind: "investigation",
      stem: "A 79-year-old woman reports dizziness on standing. Her seated clinic blood pressure is 134/78 mmHg.",
      lead: "How should orthostatic hypotension be tested for?",
      options: [
        { text: "BP after lying for 5 minutes, then at 1 and 3 minutes after standing", why: "Correct. This is the standard bedside test." },
        { text: "BP seated, then immediately on standing", why: "Sitting to standing is less sensitive, and one immediate reading misses a sustained fall.", errorType: "threshold" },
        { text: "A single standing BP", why: "There is no baseline to compare with.", errorType: "knowledge" },
        { text: "Tilt-table test as the first investigation", why: "Reserved for when bedside testing is negative or the diagnosis is unclear.", errorType: "sequencing" },
        { text: "24-hour ECG", why: "Looks for arrhythmia, not a postural fall in pressure.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A proper lying period allows blood to redistribute, and readings up to 3 minutes capture a sustained fall.",
      rule: "Lie 5 minutes, stand, measure at 1 and 3.",
    },
    q4: {
      kind: "management",
      stem: "An 83-year-old man with falls has a postural drop of 34 mmHg systolic. He takes doxazosin, bendroflumethiazide, amlodipine and isosorbide mononitrate. He is not dehydrated.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Review his medicines and reduce those lowering his blood pressure", why: "Correct. Medicines are the commonest reversible cause, and he takes four that contribute." },
        { text: "Start fludrocortisone", why: "Adding a medicine to counteract others comes after removing the cause.", errorType: "sequencing" },
        { text: "Start midodrine", why: "A specialist option after non-drug measures have failed.", errorType: "sequencing" },
        { text: "Advise a low-salt diet", why: "This would reduce volume further.", errorType: "mechanism" },
        { text: "Reassure that dizziness is expected at his age", why: "It is treatable and a cause of injury.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Deprescribing, with attention to why each medicine was started, is the first and most effective step.",
      rule: "Postural drop on several antihypertensives: take medicines away first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 68-year-old man loses consciousness without warning while walking uphill. He recovers within a minute. He has an ejection systolic murmur radiating to the carotids. Lying and standing blood pressures are the same.",
      lead: "Which is the most likely cause of his blackout?",
      options: [
        { text: "Aortic stenosis", why: "Correct. Exertional syncope with this murmur indicates fixed outflow obstruction and needs urgent echocardiography." },
        { text: "Orthostatic hypotension", why: "There is no postural drop and the event was on exertion, not on standing.", errorType: "discrimination" },
        { text: "Vasovagal syncope", why: "Usually has a trigger and a prodrome of nausea, sweating and pallor.", errorType: "discrimination" },
        { text: "Postural tachycardia syndrome", why: "Causes symptoms on standing with a marked heart rate rise, typically in younger people.", errorType: "knowledge" },
        { text: "Benign paroxysmal positional vertigo", why: "Causes spinning on head movement, not loss of consciousness.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Syncope on exertion is a red flag for a cardiac cause. Orthostatic hypotension should not be diagnosed without a postural link and a measured drop.",
      rule: "Blackout on exertion: think heart, not posture.",
      safetyCritical: true,
    },
  },
  levels: {
    "Medicines, low circulating volume, autonomic failure or ageing": { beginner: "Tablets, being dry, nerve damage or age" },
    "On standing, blood pools in the legs and abdomen": { beginner: "Blood drops into the legs on standing" },
    "Venous return and cardiac output fall": { beginner: "Less blood returns to the heart" },
    "Baroreflex should raise vascular tone and heart rate, but is inadequate": { beginner: "The safety reflex is too weak" },
    "Sustained fall in blood pressure on standing": { beginner: "Blood pressure drops and stays down" },
    "Blood flow to the brain and retina falls": { beginner: "The brain and eyes get too little blood" },
    "Light-headedness, dimmed vision and weakness on standing, relieved by sitting": { beginner: "Dizzy and dim-sighted on standing" },
    "Syncope, falls and fractures": { beginner: "Fainting, falls and broken bones" },
    "Supine hypertension in autonomic failure": { beginner: "Blood pressure too high when lying down" },
  },
  enquiry: {
    opening: "Some people's blood pressure is too low when they stand and too high when they lie down, in the same hour.",
    questions: [
      {
        question: "Why do people with autonomic failure have high blood pressure lying down when their problem is low blood pressure standing up?",
        status: "emerging",
        answer: {
          beginner: "The reflex that steadies blood pressure works in both directions. Without it, pressure simply follows gravity and fluid shifts: down when upright, up when flat.",
          student: "The baroreflex buffers rises as well as falls. With it lost, the return of pooled blood on lying raises pressure unopposed. Residual sympathetic tone acting on supersensitive vessels and pressor medicines may add to this.",
          advanced: "The contribution of each mechanism seems to differ between disorders: residual sympathetic activity is thought to matter more in central disorders such as multiple system atrophy than in peripheral ones such as pure autonomic failure. High pressure at night causes a pressure natriuresis that depletes volume and worsens the morning drop.",
        },
        discriminate: "Whether blocking residual sympathetic activity lowers supine pressure in one disorder but not the other.",
        limits: "The long-term harm of supine hypertension in these patients, and how hard to treat it, is not well defined.",
        claims: ["CV-OH-010"],
      },
      {
        question: "Does treating high blood pressure intensively in older people cause more falls from postural drops?",
        status: "debated",
        answer: {
          beginner: "It seems obvious that more blood pressure tablets would mean more dizziness, but untreated high blood pressure is itself linked to postural drops. The answer depends on the person.",
          student: "Individual medicine classes such as alpha-blockers and diuretics clearly provoke orthostatic hypotension, yet uncontrolled hypertension is also associated with it. The balance in frail older people, who are under-represented in trials, is uncertain, so treatment targets are individualised.",
          advanced: "Trial populations are selected and often exclude those with a postural drop at baseline, so their findings may not transfer to frail patients with multiple conditions.",
        },
        discriminate: "Studies in frail older people that measure standing pressure and falls as planned outcomes.",
        limits: "Described in outline only; no trial results are quoted here.",
        claims: ["CV-OH-010"],
      },
    ],
  },
  sources: [S.cg109, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-OH-010", text: "Haemodynamic response to standing and the baroreflex; definition of orthostatic hypotension by a fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes; causes grouped as medicines, volume depletion and autonomic failure; heart rate response as a discriminator; cerebral autoregulation and symptoms; falls and syncope; supine hypertension in autonomic failure; initial and delayed variants. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-OH-001", text: "NICE CG109: record history, witness accounts and family history; 12-lead ECG with automated interpretation, treating conduction abnormality, long or short QT, ST or T wave changes as red flags. Refer urgently for cardiovascular assessment, prioritised within 24 hours, with an ECG abnormality, heart failure, TLoC on exertion, family history of sudden cardiac death under 40 or inherited cardiac condition, new breathlessness or a heart murmur; consider the same for people over 65 with TLoC without prodrome. Diagnose uncomplicated faint or situational syncope from the initial assessment, with explanation and trigger advice and no further immediate management. Refer features strongly suggesting epilepsy (bitten tongue, head turning, amnesia for witnessed behaviour, unusual posturing, prolonged jerking) to be seen within 2 weeks. Ambulatory ECG chosen by event frequency (Holter, external event recorder, implantable loop recorder), not tilt testing first; carotid sinus massage first line at 60 or over with unexplained syncope. Advise on DVLA rules at first presentation and no driving while awaiting specialist assessment.", source: "nice-cg109", locator: "Recommendations 1.1.2.1 to 1.1.2.3, 1.1.4.2 to 1.1.4.5, 1.2.2.1, 1.2.3.1, 1.3.2.4 to 1.3.2.9, 1.5.2.1, 1.5.2.2, 1.5.4.1", review: "unreviewed" },
    { id: "CV-OH-020", text: "Lying and standing blood pressure after 5 minutes lying with readings at 1 and 3 minutes; medicines review; ECG and bloods; cortisol testing when adrenal insufficiency is possible; ambulatory monitoring; tilt-table and autonomic testing; acute first aid and assessment for cardiac syncope; deprescribing first; education and physical counter-measures; treating the cause; fludrocortisone or midodrine on specialist advice with monitoring; referral to falls, syncope or autonomic services; falls assessment and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
