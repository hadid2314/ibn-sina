import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Transient ischaemic attack in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 * Established stroke has its own page.
 */
export const transientIschaemicAttacksTia: TopicPage = {
  slug: "transient-ischaemic-attacks-tia",
  vignette: {
    text:
      "A 68-year-old man with high blood pressure was reading the paper yesterday evening when his left hand went weak and clumsy and his wife noticed the left side of his mouth drooping. His speech was slurred. Everything returned to normal after about 20 minutes and he went to bed. He sees his GP this morning feeling entirely well. Examination is normal apart from a bruit over the right side of his neck.",
    question: "He is back to normal. Why is this still urgent?",
    reveal:
      "A transient ischaemic attack in the right carotid territory. A small clot, probably from a narrowed carotid artery, briefly blocked a brain artery and then broke up. The source is still there, and the chance of a full stroke is highest in the next few days. He should take aspirin 300 mg now, be seen in a specialist TIA clinic within 24 hours, have his carotid arteries and heart rhythm checked, and start long-term prevention.",
  },
  summary: {
    beginner:
      "A transient ischaemic attack, often called a mini-stroke, is a short spell of stroke symptoms, such as a drooping face, a weak arm or muddled speech, that clears completely, usually within minutes to an hour. A clot blocks a brain artery for a short time and then clears. It leaves no damage, but it is a warning that a full stroke may follow soon, so it needs urgent assessment and treatment.",
    student:
      "Transient ischaemic attack (TIA): transient focal neurological dysfunction caused by brain, spinal cord or retinal ischaemia without acute infarction. Most last minutes; the older definition used resolution within 24 hours. Causes mirror ischaemic stroke: carotid atherosclerosis, cardioembolism (atrial fibrillation, AF) and small-vessel disease. Symptoms are sudden and negative (loss of power, speech, vision or sensation), including amaurosis fugax. Give aspirin 300 mg at once and refer for specialist assessment within 24 hours; risk scores such as ABCD2 are not used to delay this. The specialist arranges brain imaging (MRI preferred), carotid imaging and ECG. Secondary prevention: antiplatelet, high-intensity statin, blood pressure control, anticoagulation instead of antiplatelet if AF, lifestyle change, and urgent carotid endarterectomy for significant symptomatic stenosis. No driving for one month.",
    advanced:
      "The tissue-based definition recognises that a proportion of clinically transient events show infarction on diffusion-weighted MRI and behave as minor strokes. Stroke risk after TIA is front-loaded into the first days, which is the rationale for immediate treatment and same-day or next-day clinics. Many referrals turn out to be mimics; positive, spreading or non-focal symptoms argue against TIA.",
  },
  normal: {
    beginner: "The brain and the back of the eye need a steady blood supply through arteries in the neck. Blood normally flows smoothly, and small clots do not form.",
    student:
      "The internal carotid arteries supply the retina (ophthalmic artery) and the anterior and middle cerebral territories; the vertebrobasilar system supplies brainstem, cerebellum and occipital cortex. Intact endothelium and laminar flow prevent thrombus; the body's own fibrinolysis clears small emboli.",
    advanced: "Whether a brief occlusion leaves an infarct depends on its duration, the size of the vessel and collateral supply.",
  },
  keyPoints: [
    "Sudden focal loss of function that resolves completely: TIA until shown otherwise.",
    "Aspirin 300 mg immediately unless contraindicated.",
    "Specialist assessment within 24 hours; do not wait for a risk score.",
    "Look for the source: carotid stenosis and atrial fibrillation.",
    "Symptoms still present: manage as stroke. On an anticoagulant: needs urgent imaging to exclude haemorrhage.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Carotid plaque, atrial fibrillation or small-vessel disease",
      why: {
        beginner: "Furred-up neck arteries or an irregular heartbeat let small clots form.",
        student: "Platelet-rich thrombus forms on ulcerated carotid plaque; stasis in the left atrium in AF forms fibrin-rich thrombus. Hypertension, smoking, diabetes and lipids drive both.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "embolus",
      kind: "process",
      label: "A small embolus lodges in a cerebral or retinal artery",
      from: [{ id: "source", verb: "sheds a clot, and", type: "causes" }],
      why: {
        beginner: "A fragment breaks off, travels with the blood and wedges in a smaller artery.",
        student: "Artery-to-artery or cardiac embolism; less often low flow beyond a tight stenosis during a fall in blood pressure.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Brief focal ischaemia: neurones stop working but survive",
      from: [{ id: "embolus", verb: "cuts the supply, causing", type: "causes" }],
      predict: "Neurones stop signalling at a higher blood flow than the level at which they die. What does that mean for a short blockage?",
      why: {
        beginner: "The starved patch of brain switches off, but for a short while its cells stay alive.",
        student: "Electrical function fails at a flow above the threshold for membrane failure, so short-lived ischaemia causes a deficit without infarction.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "deficit",
      kind: "symptom",
      label: "Sudden focal deficit or transient loss of vision in one eye",
      from: [{ id: "ischaemia", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "A weak arm or face, slurred or jumbled speech, or a curtain coming down over one eye.",
        student: "Maximal at onset and negative in character. Carotid territory: unilateral weakness or numbness, dysphasia, amaurosis fugax. Vertebrobasilar: diplopia, vertigo with other signs, ataxia, hemianopia.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "lysis",
      kind: "compensation",
      label: "The clot breaks up and flow returns",
      from: [{ id: "embolus", verb: "is cleared by fibrinolysis, so", type: "compensates" }],
      why: {
        beginner: "The body dissolves the clot or it moves on, blood flows again and the symptoms go.",
        student: "Spontaneous lysis or distal fragmentation with collateral support restores perfusion before infarction, giving full recovery, usually within an hour.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Carotid stenosis on imaging, AF on ECG, MRI normal or a small lesion",
      from: [{ id: "source", verb: "is found by", type: "reveals" }],
      why: "Examination is usually normal by the time the person is seen, so tests look for the cause. Diffusion-weighted MRI shows whether any tissue infarcted and which territory was involved.",
      claims: ["NEU-TIA-010", "NEU-TIA-020"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Early ischaemic stroke",
      from: [{ id: "source", verb: "remains active and can cause", type: "risk" }],
      why: {
        beginner: "The place the clot came from has not gone away, and the next clot may not clear.",
        student: "The risk of stroke is highest in the first hours and days after a TIA, particularly with carotid stenosis or AF, and falls with prompt treatment.",
      },
      claims: ["NEU-TIA-010"],
    },
    {
      id: "vascular",
      kind: "complication",
      label: "Later myocardial infarction and vascular death",
      from: [{ id: "source", verb: "reflects widespread arterial disease, with a risk of", type: "risk" }],
      why: "A TIA marks generalised atherosclerosis, so prevention targets the heart as well as the brain.",
      claims: ["NEU-TIA-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Carotid atherosclerosis", "Atrial fibrillation", "Small-vessel disease", "Arterial dissection", "Endocarditis or other cardiac source"] },
    { label: "Mimics", items: ["Migraine aura", "Focal seizure", "Hypoglycaemia", "Syncope", "Benign positional vertigo", "Transient global amnesia", "Functional symptoms"] },
    { label: "Points against TIA", items: ["Positive symptoms (tingling, flashing lights)", "Gradual spread", "Isolated dizziness or confusion", "Loss of consciousness"] },
    { label: "Assessment", items: ["Specialist review", "MRI brain", "Carotid imaging", "ECG and rhythm monitoring", "Blood pressure, lipids, HbA1c"] },
    { label: "Prevention", items: ["Antiplatelet", "Anticoagulant for AF", "Statin", "Blood pressure control", "Carotid endarterectomy", "Smoking, alcohol, diet, exercise"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden weakness or numbness of the face, arm or leg on one side that resolves", node: "deficit", presents: ["limb-weakness", "facial-weakness", "altered-sensation-numbness-and-tingling"] },
      { text: "Transient difficulty speaking or understanding", node: "deficit", presents: ["speech-and-language-problems"] },
      { text: "Painless loss of vision in one eye for minutes, like a curtain (amaurosis fugax)", node: "deficit", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Complete recovery, usually within an hour", node: "lysis" },
    ],
    signs: [
      { text: "Normal neurological examination by the time of review", node: "lysis" },
      { text: "Irregularly irregular pulse", node: "source", presents: ["palpitations"] },
      { text: "Carotid bruit (an unreliable sign), raised blood pressure", node: "source", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "ECG: atrial fibrillation", node: "tests" },
      { text: "Carotid duplex: stenosis on the symptomatic side", node: "tests" },
      { text: "Normal glucose (excludes hypoglycaemia as a mimic)", node: "deficit" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the person and a witness, neurological examination, pulse, blood pressure and capillary glucose",
        shows: {
          beginner: "The story is the diagnosis: what stopped working, how fast, and for how long.",
          student: "Sudden focal negative symptoms with full recovery; excludes hypoglycaemia and any persisting deficit, which would be managed as stroke.",
        },
        node: "deficit",
        claims: ["NEU-TIA-020"],
      },
      { test: "ECG, full blood count, renal function, lipids, HbA1c", shows: "AF and modifiable vascular risk.", node: "tests", claims: ["NEU-TIA-020"] },
    ],
    confirmatory: [
      { test: "Brain imaging chosen by the specialist, with diffusion-weighted MRI preferred", shows: "Whether infarction has occurred and in which territory, and alternative diagnoses. CT is not done routinely unless a different diagnosis that CT could show is suspected, or the person is on an anticoagulant.", node: "tests", claims: ["NEU-TIA-001"] },
    ],
    definitive: [
      { test: "Urgent carotid imaging (duplex ultrasound, CT or MR angiography) in anyone who would be a candidate for surgery", shows: "Significant stenosis on the symptomatic side, which is an indication for endarterectomy.", node: "source", claims: ["NEU-TIA-001"] },
      { test: "Prolonged rhythm monitoring and echocardiography where a cardiac source is suspected", shows: "Paroxysmal AF or structural heart disease.", node: "source", claims: ["NEU-TIA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Aspirin 300 mg immediately unless contraindicated; if the person takes an anticoagulant or has a bleeding disorder, arrange urgent assessment and imaging to exclude haemorrhage instead", claims: ["NEU-TIA-001", "NEU-TIA-020"] },
      { action: "Refer for specialist assessment and investigation within 24 hours of symptom onset (within a week if the event was more than a week ago)", claims: ["NEU-TIA-001", "NEU-TIA-020"] },
      { action: "Advise to call 999 if symptoms return, and not to drive for 1 month (repeated after each TIA)", claims: ["NEU-TIA-002", "NEU-TIA-020"] },
    ],
    firstLine: [
      { action: "Antiplatelet treatment after specialist confirmation: commonly a short course of aspirin with clopidogrel, then clopidogrel 75 mg daily long term", claims: ["NEU-TIA-020"] },
      { action: "High-intensity statin (such as atorvastatin), blood pressure treatment, and advice on smoking, alcohol, diet and exercise", claims: ["NEU-TIA-020"] },
    ],
    definitive: [
      { action: "AF or another cardioembolic source: anticoagulation, started promptly once haemorrhage has been excluded, in place of long-term antiplatelet treatment", claims: ["NEU-TIA-020"] },
      { action: "Significant symptomatic carotid stenosis: urgent carotid endarterectomy", claims: ["NEU-TIA-001"] },
    ],
    escalation: [
      { action: "Recurrent (crescendo) TIAs or any persisting deficit: emergency admission to a stroke unit", claims: ["NEU-TIA-020"] },
      { action: "Driving: stop for one month after a single TIA (group 1 licence); multiple TIAs and group 2 licences have longer restrictions", claims: ["NEU-TIA-020"] },
    ],
  },
  reasoning: [
    { answer: "Brain and retina depend on uninterrupted arterial flow; normal vessels and heart rhythm do not generate emboli." },
    { answer: "A small clot from a carotid plaque or the heart briefly blocks an artery." },
    { answer: "Neurones stop working but survive; flow returns and function recovers, while the source of emboli remains." },
    { answer: "Sudden one-sided weakness, speech disturbance or monocular visual loss lasting minutes, with a normal examination afterwards." },
    { answer: "Migraine aura, focal seizure, hypoglycaemia, syncope, peripheral vertigo, transient global amnesia." },
    { answer: "Persisting symptoms (treat as stroke), more than one event in a short period, anticoagulant use, and new AF." },
    { answer: "Antiplatelet at once, see a specialist within a day, find the source, and treat it: endarterectomy, anticoagulation, statin and blood pressure control." },
    { answer: "AF switches antiplatelet to anticoagulant; significant carotid stenosis adds surgery; anticoagulant use demands imaging before aspirin; features of a mimic redirect the work-up." },
  ],
  twist: {
    change: "The same 20 minutes of left-sided weakness occurs in a man who takes rivaroxaban for atrial fibrillation.",
    consequence: "Do not give aspirin on top. He needs urgent imaging to exclude an intracranial haemorrhage, because a small bleed can cause transient symptoms and he is anticoagulated.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a brain artery can be blocked long enough to cause weakness yet leave no permanent damage.",
      prompt: "Think about the two different flow thresholds.",
      keyPoints: ["Neurones stop signalling at moderately reduced flow", "Cell death needs lower flow or longer duration", "The embolus lyses or fragments", "Reperfusion before infarction restores function"],
      model: "Neuronal electrical activity fails when flow drops below a threshold that is higher than the level needed to keep the cell membrane intact. A small embolus reduces flow enough to silence the territory. If the body's fibrinolysis breaks it up within minutes, flow returns before energy failure kills the cells, and function recovers completely.",
      rule: "Silent is not dead.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has zigzag lines in her vision that spread over 15 minutes, followed by tingling that marches from her fingers up her arm to her face, then a headache.",
      prompt: "Is this a TIA? Give your reasoning.",
      keyPoints: ["Positive symptoms", "Gradual spread over minutes", "Sequential involvement of modalities", "Followed by headache"],
      model: "Migraine with aura. TIA symptoms are sudden, maximal at onset and negative (loss of function). Positive visual and sensory symptoms that build up and march over minutes are typical of cortical spreading depression in migraine.",
      answerLabel: "Migraine aura, not TIA",
      rule: "TIA is sudden and negative; aura spreads and is positive.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old had 15 minutes of right arm weakness and dysphasia 6 hours ago. He is now normal, takes no regular medicines and has no history of bleeding.",
      lead: "What should the GP do today?",
      options: [
        { text: "Give aspirin 300 mg and refer to be seen by a specialist within 24 hours", why: "Correct. Immediate antiplatelet and urgent specialist assessment." },
        { text: "Calculate an ABCD2 score and refer within a week if it is low", why: "Risk scores are no longer used to decide urgency.", errorType: "threshold" },
        { text: "Request a routine outpatient CT head", why: "Delays treatment, and routine CT is not the test of choice.", errorType: "sequencing" },
        { text: "Start a statin and review in a month", why: "Misses the period of highest stroke risk.", errorType: "application" },
        { text: "Reassure, as the symptoms have resolved", why: "Resolution is what defines a TIA; the risk remains.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The early risk of stroke is high whatever the score, so everyone with a suspected TIA in the last week is seen within 24 hours.",
      rule: "Aspirin now, clinic within a day.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "After a left hemisphere TIA, carotid imaging shows a tight stenosis of the left internal carotid artery and a mild stenosis on the right. The patient is fit and independent.",
      lead: "What is the most appropriate additional treatment?",
      options: [
        { text: "Urgent left carotid endarterectomy", why: "Correct. Surgery on the symptomatic side gives most benefit when done early." },
        { text: "Right carotid endarterectomy", why: "The right side is asymptomatic and only mildly narrowed.", errorType: "reading" },
        { text: "Elective surgery in six months", why: "The benefit falls quickly with delay.", errorType: "sequencing" },
        { text: "Warfarin", why: "Anticoagulation is for cardioembolic sources, not carotid stenosis.", errorType: "mechanism" },
        { text: "Medical treatment only, as he has recovered", why: "A tight symptomatic stenosis in a fit person is an indication for surgery in addition to medical treatment.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A left hemisphere event is caused by the left carotid. Endarterectomy is added to, not substituted for, best medical treatment.",
      rule: "Symptomatic tight stenosis: operate early.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 74-year-old describes a grey curtain coming down over his right eye for five minutes, with no pain and full recovery.",
      lead: "Which artery is the most likely source of the embolus?",
      options: [
        { text: "Right internal carotid artery", why: "Correct. The ophthalmic artery is its first major branch, so retinal ischaemia is on the same side as the diseased carotid." },
        { text: "Left internal carotid artery", why: "Monocular loss is ipsilateral to the source.", errorType: "reading" },
        { text: "Basilar artery", why: "Posterior circulation ischaemia affects both visual fields, not one eye.", errorType: "discrimination" },
        { text: "Right posterior cerebral artery", why: "Would cause a left homonymous hemianopia.", errorType: "discrimination" },
        { text: "Right superficial temporal artery", why: "Giant cell arteritis causes visual loss with headache and jaw claudication, usually not brief and fully reversible.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Amaurosis fugax is a retinal TIA and should prompt carotid imaging on the same side.",
      rule: "One eye, same-side carotid.",
    },
  },
  levels: {
    "Carotid plaque, atrial fibrillation or small-vessel disease": { beginner: "Furred neck arteries or an irregular heartbeat" },
    "A small embolus lodges in a cerebral or retinal artery": { beginner: "A small clot wedges in a brain or eye artery" },
    "Brief focal ischaemia: neurones stop working but survive": { beginner: "A patch of brain switches off but stays alive" },
    "Sudden focal deficit or transient loss of vision in one eye": { beginner: "Sudden weakness, speech trouble or loss of sight in one eye" },
    "The clot breaks up and flow returns": { beginner: "The clot clears and symptoms go" },
    "Carotid stenosis on imaging, AF on ECG, MRI normal or a small lesion": { beginner: "Tests look for where the clot came from" },
    "Early ischaemic stroke": { beginner: "A full stroke may follow soon" },
    "Later myocardial infarction and vascular death": { beginner: "Higher risk of heart attack later" },
  },
  enquiry: {
    opening: "The definition of a TIA has moved from a time limit on the clock to what the brain looks like on a scan.",
    questions: [
      {
        question: "If symptoms last 30 minutes but MRI shows a small infarct, was it a TIA or a stroke?",
        status: "debated",
        answer: {
          beginner: "By the old rule, anything that got better within a day was a TIA. Scans have shown that some of these short episodes do leave a tiny scar, so many specialists now call those minor strokes. Either way the treatment and the urgency are the same.",
          student: "The time-based definition (resolution within 24 hours) is being replaced by a tissue-based one (no acute infarction). A proportion of clinically transient events are positive on diffusion-weighted imaging, and those people have a higher early stroke risk.",
          advanced: "The tissue definition makes the diagnosis depend on the availability, timing and sensitivity of MRI, which complicates epidemiology and comparison between services. Small posterior fossa infarcts can be missed, and diffusion changes can occasionally reverse.",
        },
        discriminate: "Comparing early stroke rates in transient events with and without a diffusion lesion shows whether the scan adds prognostic information beyond the clinical picture.",
        limits: "Where MRI is delayed or unavailable the two definitions cannot be told apart, and practice varies.",
        claims: ["NEU-TIA-010"],
      },
    ],
  },
  sources: [S.dvlaFtd, S.ng128, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-TIA-010", text: "Arterial supply of brain and retina, embolic and haemodynamic mechanisms of transient ischaemia, flow thresholds for electrical failure and infarction, clinical features by territory including amaurosis fugax, mimics, time-based and tissue-based definitions, and the early risk of stroke after TIA. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-TIA-001", text: "Suspected TIA: offer aspirin 300 mg daily started immediately unless contraindicated; refer immediately for specialist assessment within 24 hours of symptom onset; do not use scoring systems such as ABCD2 to decide urgency; secondary prevention as soon as the diagnosis is confirmed. Do not offer CT unless an alternative diagnosis CT could detect is suspected; after specialist assessment consider same-day MRI with diffusion-weighted and blood-sensitive sequences. Urgent carotid imaging for candidates for endarterectomy; urgent endarterectomy for symptomatic stenosis of 50 to 99% (NASCET) or 70 to 99% (ECST), with best medical treatment.", source: "nice-ng128", locator: "Recommendations 1.1.4 to 1.1.7, 1.2.1 to 1.2.5", review: "unreviewed" },
    { id: "NEU-TIA-002", text: "Group 1 (car and motorcycle): first unprovoked seizure, stop driving and notify DVLA, for 6 months (12 months if an underlying cause raises the risk); epilepsy, 12 months from the last seizure; stroke, no driving for 1 month and notify only if a deficit (visual field, cognitive or limb) persists at 1 month; TIA, 1 month off driving after each episode without notifying. Group 2 rules are stricter (for example 5 years after a first unprovoked seizure, 1 year after stroke or TIA). Reflex syncope with a reliable prodrome not while driving: may drive without notifying. Eyesight: read a number plate at 20 metres in good daylight with Snellen 6/12 using both eyes, plus a minimum field. The licence holder has the legal duty to notify; doctors explain this, document advice, inform DVLA promptly if the patient cannot understand (for example dementia), and if a patient keeps driving when unfit after every reasonable effort to persuade them, disclose to the DVLA medical adviser.", source: "dvla-assessing-fitness-to-drive", locator: "Neurological disorders; visual disorders; appendix D; general information", review: "unreviewed" },
    { id: "NEU-TIA-020", text: "Immediate aspirin 300 mg; specialist assessment within 24 hours without triage by risk score; urgent imaging to exclude haemorrhage in people on anticoagulants; MRI as preferred brain imaging; carotid imaging and endarterectomy for significant symptomatic stenosis; dual then single antiplatelet treatment with clopidogrel 75 mg; statin and blood pressure control; anticoagulation for atrial fibrillation; admission for crescendo TIA; one month off driving. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
