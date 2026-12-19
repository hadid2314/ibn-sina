import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Central retinal arterial occlusion. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const centralRetinalArterialOcclusion: TopicPage = {
  slug: "central-retinal-arterial-occlusion",
  vignette: {
    text:
      "A 71-year-old man with hypertension and a 40 pack-year smoking history was reading when the vision in his right eye went almost completely dark over a few seconds, 'like a light being switched off'. There is no pain and the eye is white. He can only make out hand movements with that eye. When a torch is swung from the left eye to the right, the right pupil dilates. The retina looks pale and milky with thread-like arteries, and the centre of the macula stands out as a red dot. A week ago he had ten minutes of a grey curtain over the same eye. He has a bruit in the right side of his neck.",
    question: "Why is the retina pale while the centre of the macula stays red, and what does this event say about his brain?",
    reveal:
      "Central retinal artery occlusion. An embolus, probably from carotid atheroma, has blocked the artery that feeds the inner retina. The starved inner layers swell and turn opaque, except at the fovea where the retina is thinnest and the intact choroidal circulation shows through as a cherry-red spot. It is a stroke of the eye: he needs emergency assessment, exclusion of giant cell arteritis, and the same vascular work-up and secondary prevention as for an ischaemic stroke.",
  },
  summary: {
    beginner:
      "The retina is the light-sensing layer at the back of the eye. Its inner part is fed by one small artery that enters with the optic nerve. If a clot or a fragment of fatty plaque blocks it, the retina loses its blood supply and that eye suddenly loses sight, without pain. Retinal nerve cells die within hours, so sight often does not come back. It is the eye's equivalent of a stroke and warns that a stroke in the brain could follow, so it is treated as an emergency.",
    student:
      "Central retinal artery occlusion (CRAO): sudden, painless, severe monocular visual loss with a relative afferent pupillary defect (RAPD), a pale oedematous retina, attenuated arteries and a cherry-red spot. Causes: embolism from carotid atheroma or the heart (atrial fibrillation, valve disease), in-situ thrombosis, and arteritis, above all giant cell arteritis (GCA), which must be excluded in anyone over 50 (symptoms, ESR, CRP) and treated at once with high-dose corticosteroids. There may be preceding amaurosis fugax. Management: emergency referral through the ophthalmology or stroke pathway; attempts to dislodge the embolus (ocular massage, lowering intraocular pressure) have little evidence of benefit; investigate the source (carotid imaging, ECG, echocardiography) and start secondary prevention. Prognosis for vision is poor. Late complication: neovascular glaucoma.",
    advanced:
      "The central retinal artery is an end artery supplying the inner retina; photoreceptors are supplied by the choroid, which explains the cherry-red spot and preserved outer retinal function. A cilioretinal artery from the choroidal circulation, present in a minority, can spare central vision. Tolerance time of the retina to complete ischaemia is short, so most people present too late for any reperfusion strategy; intravenous thrombolysis within the stroke time window is debated and under trial. Branch occlusion gives an altitudinal or sectoral defect, often with a visible embolus.",
  },
  normal: {
    beginner: "The retina has two blood supplies. A single artery fans out over its inner surface, and a rich layer of vessels behind it, the choroid, feeds the light-sensing cells.",
    student:
      "The ophthalmic artery, the first branch of the internal carotid, gives the central retinal artery, which enters the optic nerve and divides at the disc to supply the inner two thirds of the retina, including ganglion cells. The outer third, including photoreceptors, is supplied by the choroid through the posterior ciliary arteries.",
    advanced: "Retinal arterioles have no anastomoses and autoregulate; the fovea itself is avascular and depends entirely on the choroid.",
  },
  keyPoints: [
    "Sudden, painless, profound loss of vision in one eye with an RAPD.",
    "Pale retina with a cherry-red spot.",
    "Over 50: exclude giant cell arteritis immediately (symptoms, ESR, CRP).",
    "Treat as a stroke equivalent: urgent vascular work-up and secondary prevention.",
    "Amaurosis fugax is the warning: transient ischaemic attack of the eye.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Embolus from carotid or heart, thrombosis, or arteritis",
      why: {
        beginner: "A piece of fatty plaque from the neck artery or a clot from the heart travels to the eye, or the artery wall itself is inflamed.",
        student: "Carotid atheroma is the commonest source; cardiac emboli in atrial fibrillation or valve disease; giant cell arteritis occludes by inflammation.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "occlusion",
      kind: "process",
      label: "Central retinal artery blocked",
      from: [{ id: "source", verb: "lodges in or closes the artery, so the", type: "causes" }],
      why: {
        beginner: "The artery has no back-up branches, so nothing else can supply the inner retina.",
        student: "An end artery, usually occluded at or behind the lamina cribrosa where it narrows.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Inner retinal infarction",
      from: [{ id: "occlusion", verb: "stops perfusion, causing", type: "causes" }],
      predict: "The inner retina is infarcted but the choroid still works. What will the fovea, which has no inner layers, look like?",
      why: {
        beginner: "Without blood the nerve cells of the retina swell and die within hours.",
        student: "Ganglion cell and inner nuclear layers undergo cytotoxic oedema; damage becomes irreversible within a few hours.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "loss",
      kind: "symptom",
      label: "Sudden painless loss of vision in one eye",
      from: [{ id: "ischaemia", verb: "silences the retina, felt as", type: "causes" }],
      why: {
        beginner: "The retina stops sending signals, so the eye goes dark; there are no pain nerves involved.",
        student: "Acuity typically counting fingers or worse, developing over seconds; preceding amaurosis fugax in some.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "rapd",
      kind: "sign",
      label: "Relative afferent pupillary defect",
      from: [{ id: "ischaemia", verb: "cuts the afferent signal, giving", type: "causes" }],
      why: {
        beginner: "The affected eye senses less light, so its pupil widens when the torch swings onto it.",
        student: "Ganglion cell loss reduces input to the pretectal nuclei; shown by the swinging torch test.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "cherry",
      kind: "sign",
      label: "Pale retina, thin arteries and a cherry-red spot",
      from: [{ id: "ischaemia", verb: "makes the inner retina opaque, giving", type: "reveals" }],
      why: {
        beginner: "The swollen retina turns milky everywhere except its thinnest point, where the red layer behind still shows.",
        student: "Oedematous inner layers hide the choroid except at the fovea; arterioles are attenuated with segmented ('cattle-truck') blood columns.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised ESR and CRP if arteritic; carotid stenosis or atrial fibrillation if embolic",
      from: [{ id: "source", verb: "is identified by", type: "reveals" }],
      why: {
        beginner: "Blood tests look for artery inflammation; scans and a heart tracing look for where a clot came from.",
        student: "Inflammatory markers screen for giant cell arteritis; carotid duplex, ECG and echocardiography seek an embolic source.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Stroke and other vascular events",
      from: [{ id: "source", verb: "can also send emboli to the brain, risking", type: "risk" }],
      why: {
        beginner: "The same diseased artery or heart can send the next clot to the brain.",
        student: "CRAO is an acute ischaemic stroke equivalent, with the highest risk of cerebral stroke in the following days and weeks.",
      },
      claims: ["EYE-CRAO-010"],
    },
    {
      id: "nvg",
      kind: "complication",
      label: "Permanent visual loss; neovascular glaucoma",
      from: [{ id: "ischaemia", verb: "leaves atrophy and can drive new vessels, causing", type: "risk" }],
      why: {
        beginner: "Dead retina does not recover, and occasionally fragile new vessels grow over the iris and block the drain.",
        student: "Optic atrophy follows; iris neovascularisation occurs in a minority, weeks to months later.",
      },
      claims: ["EYE-CRAO-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Carotid atheroma", "Atrial fibrillation", "Valve disease or endocarditis", "Giant cell arteritis", "Thrombophilia or vasculitis in the young"] },
    { label: "Findings", items: ["Sudden painless visual loss", "Relative afferent pupillary defect", "Retinal pallor", "Cherry-red spot", "Attenuated arteries"] },
    { label: "Work-up", items: ["ESR and CRP", "Blood pressure, glucose, lipids", "ECG", "Carotid duplex", "Echocardiography"] },
    { label: "Secondary prevention", items: ["Antiplatelet", "Statin", "Blood pressure control", "Anticoagulation for atrial fibrillation", "Carotid endarterectomy", "Stopping smoking"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden, painless, severe loss of vision in one eye over seconds", node: "loss", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Earlier transient loss of vision in the same eye (amaurosis fugax)", node: "source" },
      { text: "Headache, scalp tenderness, jaw claudication or shoulder girdle stiffness suggesting giant cell arteritis", node: "source", presents: ["headache"] },
    ],
    signs: [
      { text: "Acuity reduced to counting fingers, hand movements or light perception", node: "loss" },
      { text: "Relative afferent pupillary defect", node: "rapd" },
      { text: "Pale, opaque retina with a cherry-red spot and thin arteries on fundoscopy", node: "cherry" },
      { text: "Carotid bruit, irregular pulse or raised blood pressure", node: "source", presents: ["high-blood-pressure"] },
      { text: "Tender, thickened or pulseless temporal artery", node: "source" },
    ],
    labs: [
      { text: "ESR and CRP raised in giant cell arteritis", node: "markers" },
      { text: "Atrial fibrillation on ECG; stenosis on carotid duplex", node: "markers" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, swinging torch test and dilated fundoscopy",
        shows: {
          beginner: "Very poor sight in one eye, a pupil that reacts weakly and a pale retina with a red centre.",
          student: "RAPD with retinal whitening and a cherry-red spot makes the diagnosis clinically; an embolus may be visible.",
        },
        node: "cherry",
        claims: ["EYE-CRAO-020"],
      },
      { test: "Urgent ESR, CRP and full blood count in anyone over 50", shows: "Raised inflammatory markers and platelets support giant cell arteritis; do not wait for results if the history is suggestive.", node: "markers", claims: ["EYE-CRAO-020"] },
    ],
    confirmatory: [
      { test: "Blood pressure, glucose or HbA1c, lipids and ECG", shows: "Vascular risk factors and atrial fibrillation.", node: "markers", claims: ["EYE-CRAO-020"] },
      { test: "Carotid duplex ultrasound; echocardiography when a cardiac source is suspected", shows: "A stenosis or cardiac lesion that is the source of emboli and a target for prevention.", node: "source", claims: ["EYE-CRAO-020"] },
    ],
    definitive: [
      { test: "Optical coherence tomography and fluorescein angiography in the eye unit", shows: "Inner retinal thickening and delayed arterial filling confirm the occlusion when the fundus appearance is uncertain.", node: "ischaemia", claims: ["EYE-CRAO-020"] },
      { test: "Temporal artery biopsy or ultrasound if giant cell arteritis is suspected", shows: "Confirms arteritis; treatment is not delayed for it.", node: "source", claims: ["EYE-CRAO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency same-day referral through the local ophthalmology or stroke pathway", claims: ["EYE-CRAO-020"] },
      { action: "Suspected giant cell arteritis: give high-dose corticosteroids immediately, before confirmatory tests, to protect the other eye", claims: ["EYE-CRAO-020"] },
    ],
    firstLine: [
      { action: "Within the first hours an eye unit may try ocular massage, lowering intraocular pressure (for example with acetazolamide) or anterior chamber paracentesis to move an embolus downstream", detail: "These are widely described but evidence that they improve the outcome is weak.", claims: ["EYE-CRAO-020"] },
    ],
    definitive: [
      { action: "Secondary prevention as for ischaemic stroke or transient ischaemic attack: antiplatelet treatment, statin, blood pressure and diabetes control, stopping smoking", claims: ["EYE-CRAO-020"] },
      { action: "Treat the source: anticoagulation for atrial fibrillation; refer significant symptomatic carotid stenosis for consideration of endarterectomy", claims: ["EYE-CRAO-020"] },
    ],
    escalation: [
      { action: "Ophthalmology follow-up over the following weeks to months for iris new vessels; pan-retinal photocoagulation if they develop", claims: ["EYE-CRAO-020"] },
      { action: "Low vision support, registration as sight impaired where eligible, and driving advice", claims: ["EYE-CRAO-020"] },
    ],
  },
  reasoning: [
    { answer: "The central retinal artery, an end branch of the ophthalmic artery, supplies the inner retina; the choroid supplies the photoreceptors and the fovea." },
    { answer: "An embolus, thrombus or inflamed artery wall blocks the central retinal artery." },
    { answer: "The inner retina infarcts within hours, giving permanent visual loss, and the cause threatens the brain and the other eye." },
    { answer: "Sudden, painless, profound monocular visual loss with an RAPD, retinal pallor and a cherry-red spot." },
    { answer: "Central retinal vein occlusion, arteritic anterior ischaemic optic neuropathy, retinal detachment, vitreous haemorrhage and optic neuritis." },
    { answer: "Features of giant cell arteritis, and any accompanying neurological deficit, need treatment within the hour." },
    { answer: "Exclude or treat arteritis, attempt reperfusion only very early, then find the embolic source and prevent stroke." },
    { answer: "Raised inflammatory markers mean steroids rather than antiplatelets alone; atrial fibrillation means anticoagulation; carotid stenosis means surgical referral." },
  ],
  twist: {
    change: "The same sudden visual loss occurs in a 78-year-old woman who has had three weeks of temple headache, pain in the jaw on chewing and stiff shoulders.",
    consequence: "Giant cell arteritis is the likely cause. High-dose corticosteroids are started immediately, before the biopsy, because the second eye can be lost within days.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the cherry-red spot in central retinal artery occlusion.",
      prompt: "Which layers are infarcted, and what lies beneath the fovea?",
      keyPoints: ["Inner retina supplied by the central retinal artery", "Infarcted inner layers become oedematous and opaque", "Fovea has no inner layers", "Intact choroidal circulation shows through as red"],
      model: "The occlusion infarcts the inner retinal layers, which swell and turn white, hiding the choroid. At the fovea the inner layers are absent and the retina is at its thinnest, so the normal red choroid, which has its own blood supply, remains visible and contrasts with the pale surround.",
      rule: "White is dead inner retina; red is living choroid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old man with atrial fibrillation loses the vision in his left eye in seconds, without pain. There is a left RAPD and the retina is pale with a red spot at the macula.",
      prompt: "What is the diagnosis and its wider significance?",
      keyPoints: ["Sudden painless monocular loss", "RAPD", "Pale retina and cherry-red spot", "Stroke equivalent needing source and prevention"],
      model: "Central retinal artery occlusion, probably cardioembolic. It is a stroke equivalent: he needs emergency referral, exclusion of giant cell arteritis, and anticoagulation for atrial fibrillation once appropriate.",
      answerLabel: "Central retinal artery occlusion",
      rule: "An eye stroke predicts a brain stroke.",
    },
    q3: {
      kind: "investigation",
      stem: "A 74-year-old woman has sudden painless loss of vision in one eye with a cherry-red spot.",
      lead: "Which blood test is most urgent?",
      options: [
        { text: "ESR and CRP", why: "Correct. Giant cell arteritis must be excluded urgently because the other eye is at risk." },
        { text: "Fasting lipids", why: "Relevant to prevention, but nothing depends on it today.", errorType: "sequencing" },
        { text: "Thrombophilia screen", why: "Considered in young people without vascular risk factors.", errorType: "application" },
        { text: "Thyroid function", why: "Not relevant to the immediate cause.", errorType: "guessing" },
        { text: "HbA1c", why: "Useful for risk, not urgent.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Arteritic occlusion is the one cause where immediate treatment prevents blindness in the second eye.",
      rule: "Over 50 with sudden visual loss: ESR and CRP now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 68-year-old has sudden painless visual loss in one eye.",
      lead: "Which fundus appearance indicates arterial rather than venous occlusion?",
      options: [
        { text: "Pale retina with a cherry-red spot and thread-like arteries", why: "Correct. Ischaemic whitening with the choroid showing at the fovea." },
        { text: "Widespread flame haemorrhages with dilated tortuous veins", why: "This is central retinal vein occlusion.", errorType: "discrimination" },
        { text: "A grey, mobile, billowing retina", why: "Retinal detachment.", errorType: "discrimination" },
        { text: "No red reflex and no fundal view", why: "Vitreous haemorrhage.", errorType: "discrimination" },
        { text: "Drusen and pigment change at the macula", why: "Age-related macular degeneration, usually gradual.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Arterial block gives pallor (no blood in); venous block gives haemorrhage (no blood out).",
      rule: "Artery: pale. Vein: bloody.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man is seen two days after a central retinal artery occlusion. Inflammatory markers are normal. ECG shows sinus rhythm. Carotid duplex shows a severe stenosis of the internal carotid artery on the same side.",
      lead: "In addition to antiplatelet and statin treatment, what should be arranged?",
      options: [
        { text: "Urgent vascular surgical referral for consideration of carotid endarterectomy", why: "Correct. A symptomatic severe stenosis is the embolic source and carries a high early stroke risk." },
        { text: "High-dose prednisolone", why: "No evidence of arteritis.", errorType: "application" },
        { text: "Anticoagulation with a direct oral anticoagulant", why: "Indicated for a cardiac source such as atrial fibrillation, not for carotid atheroma.", errorType: "mechanism" },
        { text: "Pan-retinal photocoagulation now", why: "Used only if new vessels develop later.", errorType: "sequencing" },
        { text: "Repeat carotid imaging in a year", why: "Delay misses the period of highest stroke risk.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The eye is unlikely to recover; the aim is to protect the brain by treating the source.",
      rule: "Find the source, treat the source.",
    },
  },
  levels: {
    "Embolus from carotid or heart, thrombosis, or arteritis": { beginner: "A travelling clot, or an inflamed artery" },
    "Central retinal artery blocked": { beginner: "The retina's artery is blocked" },
    "Inner retinal infarction": { beginner: "The retina is starved of blood" },
    "Sudden painless loss of vision in one eye": { beginner: "One eye suddenly goes dark, without pain" },
    "Relative afferent pupillary defect": { beginner: "The pupil reacts weakly to light" },
    "Pale retina, thin arteries and a cherry-red spot": { beginner: "A pale retina with a red dot in the centre" },
    "Raised ESR and CRP if arteritic; carotid stenosis or atrial fibrillation if embolic": { beginner: "Tests look for inflammation or a clot source" },
    "Stroke and other vascular events": { beginner: "A stroke may follow" },
    "Permanent visual loss; neovascular glaucoma": { beginner: "Sight is usually lost for good" },
  },
  enquiry: {
    opening: "A blocked artery in the brain is treated with clot-dissolving drugs. A blocked artery in the retina, which is brain tissue, usually is not.",
    questions: [
      {
        question: "Should central retinal artery occlusion be treated with intravenous thrombolysis like an ischaemic stroke?",
        status: "debated",
        answer: {
          beginner: "It might help if given very early, but it is not yet proven, the drug can cause bleeding, and most people arrive too late. Research is under way.",
          student: "The rationale is the same as in stroke: dissolve a fibrin-rich clot before infarction is complete. Observational data suggest possible benefit when given within a few hours, but randomised evidence is limited, not all emboli are fibrin (cholesterol and calcific emboli do not lyse) and delays to presentation are long.",
          advanced: "The retinal tolerance time to complete arterial occlusion appears shorter than the usual stroke treatment window, so any benefit is likely confined to very early treatment or incomplete occlusion. Earlier trials of intra-arterial lysis did not establish benefit and raised safety concerns. Until randomised trials of early intravenous treatment report, practice varies between centres.",
        },
        discriminate: "A randomised trial of intravenous thrombolysis against standard care, stratified by time from onset and by embolus type, would settle whether and when it helps.",
        limits: "Spontaneous partial recovery occurs, which flatters uncontrolled series; recruitment is hard because people present late.",
        claims: ["EYE-CRAO-010", "EYE-CRAO-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-CRAO-010", text: "Dual blood supply of the retina and the end-artery nature of the central retinal artery; embolic, thrombotic and arteritic causes; inner retinal infarction and its short tolerance time; cherry-red spot, relative afferent pupillary defect and cilioretinal sparing; amaurosis fugax; association with stroke; optic atrophy and neovascular glaucoma; differential diagnosis from venous occlusion; state of evidence on thrombolysis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-CRAO-020", text: "Clinical diagnosis with acuity, swinging torch test and fundoscopy; urgent ESR, CRP and full blood count; vascular risk assessment, ECG, carotid duplex and echocardiography; optical coherence tomography and fluorescein angiography; temporal artery biopsy or ultrasound; emergency referral through ophthalmology or stroke pathways; immediate high-dose corticosteroids for suspected giant cell arteritis; ocular massage, pressure lowering and paracentesis as unproven early measures; secondary prevention, anticoagulation for atrial fibrillation and carotid endarterectomy referral; surveillance for neovascularisation; low vision support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
