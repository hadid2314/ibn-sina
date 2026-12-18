import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Stroke: acute ischaemic stroke and intracerebral haemorrhage in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 * Transient ischaemic attack and subarachnoid haemorrhage have their own pages.
 */
export const stroke: TopicPage = {
  slug: "stroke",
  vignette: {
    text:
      "A 72-year-old woman with an irregular pulse is found by her husband at 8.10 am slumped at the breakfast table. She was well when he left the room at 7.50 am. The right side of her face droops, her right arm falls when lifted and she understands him but can produce only single wrong words. Her capillary glucose is 6.4 mmol/L and her blood pressure is 168/94 mmHg.",
    question: "Why does knowing the exact time she was last well matter so much?",
    reveal:
      "An acute stroke in the left middle cerebral artery territory, probably an embolus from atrial fibrillation. Around the dead core of brain lies tissue that has stopped working but is still alive, and it survives only for a limited time. Reopening the artery by thrombolysis or thrombectomy can save it, but only within set time windows and only once a scan has shown there is no bleeding. So she needs an emergency call, immediate brain imaging and admission to a hyperacute stroke unit.",
  },
  summary: {
    beginner:
      "A stroke happens when part of the brain suddenly loses its blood supply, most often because an artery is blocked by a clot and less often because an artery bursts. The part of the body that area controls stops working: the face droops, an arm or leg is weak, or speech goes wrong. It is an emergency because brain tissue can be saved if the artery is reopened quickly.",
    student:
      "Stroke is a sudden focal neurological deficit of vascular cause, lasting more than 24 hours or with infarction or haemorrhage on imaging. About 85% are ischaemic (large-artery atherosclerosis, cardioembolism especially atrial fibrillation (AF), small-vessel disease) and about 15% haemorrhagic. Recognise with FAST (Face, Arm, Speech, Time) outside hospital and a validated score such as ROSIER in the emergency department; exclude hypoglycaemia; arrange immediate non-contrast CT head. Ischaemic: thrombolysis within 4.5 hours of onset and mechanical thrombectomy for proximal large-vessel occlusion in selected patients; otherwise aspirin 300 mg once haemorrhage is excluded. Haemorrhagic: reverse anticoagulation, control blood pressure, discuss with neurosurgery. All: stroke unit care, swallow screen, early rehabilitation and secondary prevention.",
    advanced:
      "The ischaemic penumbra is tissue with flow low enough to stop electrical function but not yet low enough for membrane failure; its survival depends on collateral supply, so the usable time window varies between people and can be extended in some by perfusion or diffusion imaging. Clinical classification by territory (total or partial anterior circulation, lacunar, posterior circulation) predicts outcome and likely cause. Posterior circulation stroke is the one most often missed because FAST may be negative.",
  },
  normal: {
    beginner: "The brain needs a constant flow of blood because it cannot store oxygen or sugar. Four arteries in the neck supply it and join in a ring at its base.",
    student:
      "The internal carotid arteries supply the anterior and middle cerebral arteries; the vertebrobasilar system supplies the brainstem, cerebellum and occipital lobes. The circle of Willis and surface collaterals give some protection. Autoregulation keeps cerebral blood flow steady across a range of blood pressure.",
    advanced: "In ischaemic tissue autoregulation is lost, so perfusion of the penumbra depends directly on systemic blood pressure. This is why blood pressure is not lowered aggressively in acute ischaemic stroke.",
  },
  keyPoints: [
    "Sudden focal deficit is a stroke until proven otherwise; record the time last known well.",
    "Check glucose: hypoglycaemia mimics stroke.",
    "CT head first to exclude haemorrhage; no antithrombotic until it is done.",
    "Thrombolysis within 4.5 hours; thrombectomy for large-vessel occlusion.",
    "Nil by mouth until swallowing has been screened.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Hypertension, atrial fibrillation, atherosclerosis, diabetes, smoking",
      why: {
        beginner: "These damage arteries or let clots form in the heart.",
        student: "Hypertension is the leading risk factor for both types. AF causes left atrial thrombus; carotid plaque causes artery-to-artery embolism; in younger people consider arterial dissection.",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "occlusion",
      kind: "process",
      label: "A cerebral artery is blocked by thrombus or embolus",
      from: [{ id: "risk", verb: "lead to", type: "causes" }],
      why: {
        beginner: "A clot lodges in a brain artery and blood cannot get past.",
        student: "Embolism from the heart or a proximal artery, thrombosis on local plaque, or occlusion of a small penetrating artery (lacunar stroke).",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "penumbra",
      kind: "process",
      label: "Infarct core surrounded by salvageable penumbra",
      from: [{ id: "occlusion", verb: "starves the territory, creating", type: "causes" }],
      predict: "The centre of the territory dies within minutes. What decides whether the tissue around it survives?",
      why: {
        beginner: "The middle of the affected area dies quickly. Around it is a zone that has shut down but is still alive for a while.",
        student: "Where flow is very low, energy failure causes cell death. In the surrounding zone collaterals keep neurones alive but silent. Without reperfusion the core grows into the penumbra.",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "bleed",
      kind: "process",
      label: "Or a small artery ruptures: intracerebral haemorrhage",
      from: [{ id: "risk", verb: "especially hypertension, can instead cause", type: "causes" }],
      why: {
        beginner: "In some strokes a weakened artery bursts and blood pushes into the brain.",
        student: "Hypertensive small-vessel disease (deep haemorrhage), cerebral amyloid angiopathy (lobar haemorrhage in older people), anticoagulants and vascular malformations. The haematoma can expand in the first hours.",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "deficit",
      kind: "sign",
      label: "Sudden focal deficit matching a vascular territory",
      from: [
        { id: "penumbra", verb: "silences the area, causing", type: "causes" },
        { id: "bleed", verb: "disrupts and compresses brain, causing", type: "causes" },
      ],
      why: {
        beginner: "Whatever that part of the brain did stops at once: moving one side, speaking, seeing to one side.",
        student: "Middle cerebral artery: contralateral face and arm weakness, sensory loss, hemianopia, with dysphasia (dominant) or neglect (non-dominant). Posterior circulation: vertigo, diplopia, ataxia, dysarthria, crossed signs. Lacunar: pure motor or pure sensory.",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT head: no blood (ischaemic) or a bright haematoma",
      from: [{ id: "deficit", verb: "is sorted into its two types by", type: "reveals" }],
      why: "Bedside signs cannot tell infarct from haemorrhage. Early CT is often normal in infarction; its job is to exclude blood. CT angiography shows a large-vessel occlusion.",
      claims: ["NEU-STR-010", "NEU-STR-020"],
    },
    {
      id: "swallow",
      kind: "complication",
      label: "Unsafe swallow and aspiration pneumonia",
      from: [{ id: "deficit", verb: "when it involves bulbar control leads to", type: "risk" }],
      why: {
        beginner: "Weak or badly timed swallowing lets food and drink go into the lungs.",
        student: "Dysphagia is common after stroke and a major cause of pneumonia, hence a swallow screen before any oral intake.",
      },
      claims: ["NEU-STR-010"],
    },
    {
      id: "oedema",
      kind: "complication",
      label: "Cerebral oedema, haemorrhagic transformation and raised intracranial pressure",
      from: [
        { id: "penumbra", verb: "if the infarct is large leads over days to", type: "risk" },
        { id: "bleed", verb: "by mass effect causes", type: "risk" },
      ],
      why: {
        beginner: "A large stroke swells inside the skull and can press on the rest of the brain.",
        student: "Swelling peaks over the first few days. A large middle cerebral artery infarct can herniate (malignant infarction); cerebellar strokes can obstruct the fourth ventricle.",
      },
      claims: ["NEU-STR-010"],
    },
  ],
  mindMap: [
    { label: "Ischaemic causes", items: ["Atrial fibrillation", "Carotid atherosclerosis", "Small-vessel disease", "Arterial dissection", "Endocarditis"] },
    { label: "Haemorrhagic causes", items: ["Hypertension", "Amyloid angiopathy", "Anticoagulants", "Vascular malformation"] },
    { label: "Mimics", items: ["Hypoglycaemia", "Seizure with Todd paresis", "Migraine aura", "Sepsis in an old stroke", "Tumour", "Functional disorder"] },
    { label: "Territories", items: ["Total anterior circulation", "Partial anterior circulation", "Lacunar", "Posterior circulation"] },
    { label: "Secondary prevention", items: ["Antiplatelet", "Anticoagulation for AF", "Statin", "Blood pressure control", "Carotid endarterectomy", "Stopping smoking"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden weakness of the face, arm or leg on one side", node: "deficit", presents: ["limb-weakness", "facial-weakness"] },
      { text: "Sudden difficulty speaking or understanding", node: "deficit", presents: ["speech-and-language-problems"] },
      { text: "Sudden loss of vision to one side, or double vision", node: "deficit", presents: ["vision-change-loss-acute-and-gradual", "diplopia"] },
      { text: "Sudden vertigo, unsteadiness or numbness", node: "deficit", presents: ["vertigo", "unsteadiness", "altered-sensation-numbness-and-tingling"] },
      { text: "Headache, vomiting and early drowsiness (more often with haemorrhage)", node: "bleed", presents: ["headache", "decreased-loss-of-consciousness"] },
    ],
    signs: [
      { text: "Hemiparesis with facial droop that spares the forehead", node: "deficit" },
      { text: "Dysphasia, neglect or homonymous hemianopia", node: "deficit" },
      { text: "Irregular pulse, carotid bruit, raised blood pressure", node: "risk", presents: ["palpitations", "high-blood-pressure"] },
      { text: "Coughing or a wet voice on drinking", node: "swallow", presents: ["swallowing-problems"] },
    ],
    labs: [
      { text: "Normal capillary glucose (excludes the main mimic)", node: "deficit" },
      { text: "CT head: haemorrhage present or absent", node: "ct" },
      { text: "ECG: atrial fibrillation", node: "risk" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose, observations and a validated stroke recognition score",
        shows: {
          beginner: "Low blood sugar can look exactly like a stroke and is quick to fix.",
          student: "Excludes hypoglycaemia and establishes the likelihood of stroke; record the time last known well and a severity score.",
        },
        node: "deficit",
        claims: ["NEU-STR-020"],
      },
      { test: "Immediate non-contrast CT head", shows: "Haemorrhage or its absence, which decides every later step. NICE: within 1 hour if thrombolysis or thrombectomy may be indicated, the person is anticoagulated or has a bleeding tendency, GCS is below 13, or there is severe headache, fluctuating symptoms, papilloedema, neck stiffness or fever; otherwise within 24 hours. Early signs of infarction may be subtle or absent.", node: "ct", claims: ["NEU-STR-001"] },
    ],
    confirmatory: [
      { test: "CT angiography (with perfusion imaging in selected patients)", shows: "A proximal large-vessel occlusion suitable for thrombectomy; CT perfusion (or MRI equivalent) is added beyond 6 hours to show salvageable tissue.", node: "penumbra", claims: ["NEU-STR-001"] },
      { test: "ECG, full blood count, clotting, renal function, lipids, HbA1c", shows: "AF, a contraindication to thrombolysis, and vascular risk.", node: "risk", claims: ["NEU-STR-020"] },
    ],
    definitive: [
      { test: "MRI with diffusion-weighted imaging; carotid imaging; prolonged cardiac rhythm monitoring and echocardiography where indicated", shows: "Confirms a small or posterior infarct when CT is normal, and finds the cause: carotid stenosis, paroxysmal AF or a cardiac source.", node: "occlusion", claims: ["NEU-STR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency transfer to a hyperacute stroke unit; ABCDE; oxygen only if saturation is below 95%; exclude hypoglycaemia and keep glucose 4 to 11 mmol/L; nothing by mouth until a swallow screen", claims: ["NEU-STR-001"] },
      { action: "Ischaemic stroke within 4.5 hours of known onset and haemorrhage excluded: intravenous thrombolysis (alteplase or tenecteplase) if there are no contraindications, in an organised stroke service; consider lowering blood pressure to 185/110 mmHg or below first", claims: ["NEU-STR-001"] },
      { action: "Proximal anterior circulation occlusion on CT angiography: thrombectomy as soon as possible within 6 hours (with thrombolysis if eligible), or from 6 to 24 hours if imaging shows salvageable brain; usually NIHSS above 5 and pre-stroke modified Rankin score below 3", claims: ["NEU-STR-001"] },
      { action: "Intracerebral haemorrhage: reverse warfarin with prothrombin complex concentrate and IV vitamin K; within 6 hours with systolic 150 to 220 mmHg consider rapid lowering to 140 or below (no more than a 60 mmHg fall in the first hour), unless GCS is below 6, there is a structural cause, early surgery or a massive haematoma", claims: ["NEU-STR-001"] },
    ],
    firstLine: [
      { action: "Ischaemic stroke: aspirin 300 mg as soon as possible and within 24 hours once haemorrhage is excluded (by rectum or tube if the swallow is unsafe), daily for 2 weeks, then long-term antithrombotic treatment; no routine anticoagulation for acute stroke. Local practice delays aspirin for 24 hours after thrombolysis", claims: ["NEU-STR-001", "NEU-STR-020"] },
      { action: "Stroke unit care: positioning, hydration, glucose and temperature control, intermittent pneumatic compression for immobile patients, early mobilisation and therapy", claims: ["NEU-STR-020"] },
    ],
    definitive: [
      { action: "Secondary prevention: long-term clopidogrel after about two weeks of aspirin, or an anticoagulant instead if AF is present (timing set by infarct size); high-intensity statin; blood pressure control; lifestyle change", claims: ["NEU-STR-020"] },
      { action: "Urgent carotid endarterectomy for symptomatic stenosis of 50 to 99% (NASCET) or 70 to 99% (ECST) after a non-disabling stroke or TIA, with best medical treatment", claims: ["NEU-STR-001"] },
      { action: "Multidisciplinary rehabilitation: physiotherapy, occupational therapy, speech and language therapy, mood and cognition screening, early supported discharge", claims: ["NEU-STR-020"] },
    ],
    escalation: [
      { action: "Falling consciousness: repeat imaging; consider decompressive hemicraniectomy for malignant middle cerebral artery infarction, or neurosurgery for cerebellar swelling, hydrocephalus or a suitable haematoma", claims: ["NEU-STR-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain has no energy store and depends on continuous flow from the carotid and vertebrobasilar arteries." },
    { answer: "An artery is blocked by clot, or less often ruptures." },
    { answer: "A core dies within minutes; a penumbra survives for hours on collaterals; later swelling and aspiration add harm." },
    { answer: "Sudden face, arm, leg, speech or visual loss that fits one arterial territory." },
    { answer: "Hypoglycaemia, seizure with Todd paresis, migraine aura, tumour, sepsis unmasking an old stroke, functional disorder, subdural haematoma." },
    { answer: "Reduced consciousness, severe headache or vomiting, anticoagulant use, and brainstem or cerebellar signs." },
    { answer: "Exclude a bleed, reopen the artery if in time, then protect (stroke unit, swallow, antiplatelet) and prevent the next one by treating the cause." },
    { answer: "Blood on CT, time since onset, a large-vessel occlusion, anticoagulation, AF and carotid stenosis each redirect treatment." },
  ],
  twist: {
    change: "The same woman takes apixaban for her atrial fibrillation, and her CT shows a 3 cm bright area in the left basal ganglia.",
    consequence: "This is an intracerebral haemorrhage. Thrombolysis and aspirin are contraindicated; she needs urgent reversal of the anticoagulant, blood pressure lowering and neurosurgical discussion.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the ischaemic penumbra and why it makes stroke treatment time-critical.",
      prompt: "What is different about the core and the tissue around it?",
      keyPoints: ["Core: flow too low for cell survival", "Penumbra: electrically silent but alive on collaterals", "Core expands into penumbra with time", "Reperfusion rescues penumbra, not core"],
      model: "After an arterial occlusion the centre of the territory has too little flow to keep cells alive and infarcts within minutes. Around it, collateral flow keeps neurones alive but not functioning. This penumbra contributes to the deficit and will die over hours unless flow returns. Thrombolysis and thrombectomy work by rescuing it, so their benefit falls with every minute of delay.",
      rule: "Time is brain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old has sudden vertigo, vomiting, double vision and slurred speech. He cannot walk in a straight line. His face is symmetrical and his arms are strong.",
      prompt: "Why might this stroke be missed, and which territory is it?",
      keyPoints: ["FAST negative", "Vertigo with other brainstem or cerebellar signs", "Posterior circulation", "Needs the same urgent pathway"],
      model: "A posterior circulation (vertebrobasilar) stroke. FAST tests the face, arm and speech and can be negative when the brainstem or cerebellum is affected. Vertigo with diplopia, dysarthria or ataxia should be treated as stroke.",
      answerLabel: "Posterior circulation stroke",
      rule: "Dizzy plus another brainstem sign is a stroke.",
    },
    q3: {
      kind: "investigation",
      stem: "A 70-year-old arrives 50 minutes after sudden left-sided weakness. Glucose is 5.9 mmol/L.",
      lead: "Which investigation must be done before any antithrombotic treatment?",
      options: [
        { text: "Non-contrast CT head", why: "Correct. It excludes haemorrhage, which cannot be done clinically." },
        { text: "Carotid Doppler ultrasound", why: "Useful for secondary prevention, not for the acute decision.", errorType: "sequencing" },
        { text: "Echocardiogram", why: "Looks for a source later.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "No role in suspected stroke.", errorType: "knowledge" },
        { text: "Fasting lipid profile", why: "Risk assessment, not an emergency test.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Infarct and haemorrhage look the same at the bedside and need opposite treatments.",
      rule: "Scan before you treat.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 64-year-old has had right-sided weakness and dysphasia for 2 hours. CT head shows no haemorrhage. He takes no anticoagulants, has had no recent surgery or bleeding, and his blood pressure is 150/85 mmHg.",
      lead: "What is the most appropriate treatment now?",
      options: [
        { text: "Intravenous thrombolysis", why: "Correct. He is within 4.5 hours with haemorrhage excluded and no contraindication given." },
        { text: "Aspirin 300 mg and observe", why: "Used when reperfusion treatment is not possible; here it would withhold an effective treatment.", errorType: "sequencing" },
        { text: "Urgent blood pressure lowering to normal", why: "Lowering pressure can reduce flow to the penumbra.", errorType: "mechanism" },
        { text: "Therapeutic-dose heparin", why: "Not a treatment for acute ischaemic stroke and risks haemorrhage.", errorType: "knowledge" },
        { text: "Wait 24 hours and repeat the CT", why: "The treatment window would be lost.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Aspirin is started 24 hours after thrombolysis, once a repeat scan has excluded bleeding.",
      rule: "In the window and no blood: reperfuse.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 78-year-old has sudden weakness of the right face, arm and leg equally, with normal speech, vision and sensation. He has long-standing hypertension and diabetes.",
      lead: "Which type of stroke is most likely?",
      options: [
        { text: "Lacunar infarct in the internal capsule", why: "Correct. A pure motor deficit without cortical signs fits occlusion of a small penetrating artery." },
        { text: "Total anterior circulation infarct", why: "Would add hemianopia and a higher cortical deficit.", errorType: "discrimination" },
        { text: "Posterior cerebral artery infarct", why: "Gives hemianopia, not hemiparesis.", errorType: "discrimination" },
        { text: "Cerebellar infarct", why: "Gives ataxia and vertigo on the same side.", errorType: "mechanism" },
        { text: "Anterior cerebral artery infarct", why: "Affects the leg more than the arm and spares the face.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Motor fibres to face, arm and leg are packed together in the internal capsule, so a tiny infarct there gives a dense, pure motor stroke.",
      rule: "Pure motor, no cortical signs: lacunar.",
    },
  },
  levels: {
    "Hypertension, atrial fibrillation, atherosclerosis, diabetes, smoking": { beginner: "High blood pressure, an irregular heartbeat, furred arteries" },
    "A cerebral artery is blocked by thrombus or embolus": { beginner: "A clot blocks a brain artery" },
    "Infarct core surrounded by salvageable penumbra": { beginner: "A dead centre with a rescuable zone around it" },
    "Or a small artery ruptures: intracerebral haemorrhage": { beginner: "Or an artery bursts and bleeds into the brain" },
    "Sudden focal deficit matching a vascular territory": { beginner: "Sudden loss of movement, speech or sight" },
    "CT head: no blood (ischaemic) or a bright haematoma": { beginner: "A scan shows whether there is bleeding" },
    "Unsafe swallow and aspiration pneumonia": { beginner: "Food going down the wrong way causes chest infection" },
    "Cerebral oedema, haemorrhagic transformation and raised intracranial pressure": { beginner: "Swelling and pressure inside the skull" },
  },
  enquiry: {
    opening: "High blood pressure causes strokes, yet in the first hours of an ischaemic stroke doctors usually leave a raised blood pressure alone.",
    questions: [
      {
        question: "Why is a high blood pressure tolerated in acute ischaemic stroke but lowered in haemorrhage?",
        status: "debated",
        answer: {
          beginner: "Around a blocked artery, the struggling brain tissue is kept alive by blood squeezing in through side routes, and that needs pressure. Lowering it could starve that tissue. In a bleed the worry is the opposite: pressure may push more blood out.",
          student: "Autoregulation is lost in ischaemic tissue, so penumbral flow falls with systemic pressure. Blood pressure is therefore lowered only for specific reasons, such as before thrombolysis or in a hypertensive emergency. In intracerebral haemorrhage early lowering aims to limit haematoma expansion.",
          advanced: "The physiological argument is sound but trial evidence on the best target in either type is mixed, and the benefit of intensive lowering in haemorrhage on functional outcome has been modest and dependent on timing and patient selection. The ideal pressure after successful thrombectomy is also unsettled.",
        },
        discriminate: "Outcomes stratified by collateral status and recanalisation would show whether a pressure target should differ once the artery is open.",
        limits: "Targets differ between guidelines and have changed over time; the figures used locally should come from current guidance, not this page.",
        claims: ["NEU-STR-010", "NEU-STR-020"],
      },
    ],
  },
  sources: [S.ng128, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-STR-010", text: "Cerebral arterial supply and autoregulation, causes of ischaemic stroke and intracerebral haemorrhage and their approximate proportions, the ischaemic core and penumbra, clinical syndromes by vascular territory, stroke mimics, dysphagia and aspiration, and cerebral oedema after large infarcts. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-STR-001", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "NEU-STR-020", text: "Recognition scores and glucose check; immediate non-contrast CT head and CT angiography; thrombolysis within 4.5 hours of onset; thrombectomy for proximal large-vessel occlusion; aspirin 300 mg after haemorrhage is excluded and delayed 24 hours after thrombolysis, then long-term clopidogrel or anticoagulation for atrial fibrillation; statin and blood pressure control; reversal of anticoagulation and blood pressure lowering in haemorrhage; swallow screening and stroke unit care; carotid endarterectomy; decompressive hemicraniectomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
