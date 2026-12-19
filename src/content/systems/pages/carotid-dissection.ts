import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Carotid artery dissection. Teaching draft, not clinically reviewed. No guideline was read for this page;
 * investigation and management are flagged unchecked. Stroke has its own page.
 */
export const carotidDissection: TopicPage = {
  slug: "carotid-dissection",
  vignette: {
    text:
      "A 38-year-old woman has had a constant ache in the right side of her neck, spreading to the jaw and around the eye, since a minor rear-end car collision five days ago. Her partner has noticed that her right eyelid droops. Today she had twenty minutes of clumsiness and weakness in her left hand, which has now resolved. The right pupil is smaller than the left, and sweating of the face is normal. She has no vascular risk factors.",
    question: "How can one problem in the neck explain a droopy eyelid on the right and a weak hand on the left?",
    reveal:
      "Dissection of the right internal carotid artery. A tear has let blood into the artery wall. The swollen wall stretches the sympathetic fibres that run on its surface to the eye, giving a painful partial Horner's syndrome, and clot forming at the tear has embolised to the right cerebral hemisphere, giving a transient ischaemic attack on the opposite side. She needs same-day CT or MR angiography of the neck and brain and antithrombotic treatment to prevent a stroke.",
  },
  summary: {
    beginner:
      "The carotid arteries in the neck carry blood to the brain. A tear in the inner lining, sometimes after a minor injury or a sudden neck movement, lets blood track into the wall. This causes neck, face or head pain on that side and may make the eyelid droop. Clot can form at the tear and travel to the brain, causing a stroke. It is an important cause of stroke in younger adults.",
    student:
      "Carotid dissection is a tear in the intima of the internal carotid artery with an intramural haematoma that narrows the lumen or forms a pseudoaneurysm. It follows minor trauma or neck manipulation or occurs spontaneously, more often with connective tissue disorders or fibromuscular dysplasia. Features: ipsilateral neck, face or head pain; a partial Horner's syndrome (ptosis and miosis with facial sweating preserved); pulsatile tinnitus; lower cranial nerve palsies; then, hours to days later, transient ischaemic attack (TIA), amaurosis fugax or ischaemic stroke, mostly from embolism. Diagnose with CT or MR angiography. Manage acute stroke on the usual pathway, then give an antiplatelet or an anticoagulant for several months. Most arteries heal.",
    advanced:
      "The sudomotor fibres to most of the face travel with the external carotid artery, so a lesion on the internal carotid spares facial sweating; this postganglionic pattern with pain is characteristic. Stroke is mainly embolic from thrombus at the intimal tear, with haemodynamic failure from severe stenosis less common, which is the rationale for antithrombotic treatment. Extracranial dissection is not in itself a bar to thrombolysis for acute ischaemic stroke. Vertebral artery dissection is the posterior circulation counterpart, presenting with occipital pain and brainstem or cerebellar signs.",
  },
  normal: {
    beginner: "Each carotid artery runs up the side of the neck and supplies the front and middle of the brain and the eye on that side. Fine nerves that widen the pupil and lift the eyelid run along its outer surface.",
    student:
      "The internal carotid artery supplies the ophthalmic, anterior cerebral and middle cerebral arteries. Postganglionic sympathetic fibres from the superior cervical ganglion ascend on its wall to the eye. The extracranial segment is mobile and lies against the upper cervical vertebrae.",
    advanced: "The mobile cervical segment is tethered where it enters the skull base, so stretch and rotation concentrate stress just below that point, where most dissections arise.",
  },
  keyPoints: [
    "Neck or one-sided head pain plus Horner's syndrome is carotid dissection until imaged.",
    "Think of it in any stroke or TIA under about 50, especially after minor neck trauma.",
    "Ischaemic symptoms may follow the pain by hours or days: there is a window to prevent stroke.",
    "CT or MR angiography from the aortic arch to the brain makes the diagnosis.",
    "Treat with an antiplatelet or an anticoagulant for several months; acute stroke follows the stroke pathway.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Minor neck trauma, sudden neck movement or a weak arterial wall",
      why: {
        beginner: "A whiplash injury, a sports knock or a forceful neck movement can overstretch the artery. Some people have a wall that tears more easily.",
        student: "Triggers are often trivial: whiplash, neck manipulation, coughing or sport. Predisposition includes fibromuscular dysplasia and inherited connective tissue disorders. Many cases have no identifiable cause.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Intimal tear and intramural haematoma",
      from: [{ id: "trigger", verb: "cause an", type: "causes" }],
      why: {
        beginner: "The lining splits and blood collects inside the wall of the artery, making the wall bulge.",
        student: "Blood enters the wall through an intimal tear or from bleeding of the vasa vasorum. The haematoma expands inwards, narrowing the lumen, or outwards, forming a pseudoaneurysm.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Neck, face or head pain on the same side",
      from: [{ id: "tear", verb: "stretches the vessel wall, felt as", type: "causes" }],
      why: {
        beginner: "The stretched artery wall hurts, in the neck, jaw, eye or temple on that side.",
        student: "Pain is usually the first symptom and can mimic migraine or cluster headache. A new, unusual, one-sided headache or neck pain in a young adult deserves attention.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "horner",
      kind: "sign",
      label: "Partial Horner's syndrome",
      from: [{ id: "tear", verb: "compresses the sympathetic fibres on the artery, causing", type: "causes" }],
      predict: "The fibres for facial sweating leave with the external carotid artery. Which features of Horner's syndrome will be present, and which absent?",
      why: {
        beginner: "The swollen wall squashes fine nerves on its surface, so the eyelid droops and the pupil is small on that side.",
        student: "Ptosis and miosis without loss of facial sweating, because the sudomotor fibres to the face follow the external carotid artery.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "cranial",
      kind: "sign",
      label: "Lower cranial nerve palsy or pulsatile tinnitus",
      from: [{ id: "tear", verb: "expanding outwards near the skull base causes", type: "causes" }],
      why: {
        beginner: "The bulging artery can press on nearby nerves to the tongue and throat, or be heard as a whooshing in the ear.",
        student: "The hypoglossal nerve is most often affected, giving tongue deviation; nerves nine to eleven less often. Turbulent flow through the narrowed segment is heard as pulsatile tinnitus.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "thrombus",
      kind: "process",
      label: "Thrombus forms and the lumen narrows",
      from: [{ id: "tear", verb: "exposes the wall to blood, so", type: "causes" }],
      why: {
        beginner: "Blood clots on the torn lining, and the channel is narrowed by the swelling in the wall.",
        student: "Exposed subendothelium activates platelets and coagulation. Thrombus may embolise or occlude the artery.",
      },
      claims: ["CV-CD-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Angiography: tapered narrowing and wall haematoma",
      from: [
        { id: "tear", verb: "is shown by", type: "reveals" },
        { id: "thrombus", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A scan of the neck arteries shows a long, smooth narrowing and blood in the wall.",
        student: "CT or MR angiography shows a tapered stenosis or occlusion beginning beyond the carotid bulb, an intimal flap or a pseudoaneurysm. Fat-suppressed MRI shows the crescent of intramural haematoma.",
      },
      claims: ["CV-CD-020"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "TIA, retinal ischaemia or ischaemic stroke",
      from: [{ id: "thrombus", verb: "embolises to the brain or eye, causing", type: "risk" }],
      why: {
        beginner: "A piece of clot travels up to the brain or eye and blocks a small artery there.",
        student: "Anterior circulation deficits on the opposite side of the body, dysphasia if the dominant hemisphere is affected, or transient monocular visual loss on the same side. Risk is highest in the first days to weeks.",
      },
      claims: ["CV-CD-010"],
    },
  ],
  mindMap: [
    { label: "Triggers and risks", items: ["Whiplash", "Neck manipulation", "Sport", "Fibromuscular dysplasia", "Connective tissue disorders", "Often none found"] },
    { label: "Local features", items: ["Neck pain", "One-sided headache or facial pain", "Ptosis and small pupil", "Pulsatile tinnitus", "Tongue deviation"] },
    { label: "Ischaemic features", items: ["Transient ischaemic attack", "Amaurosis fugax", "Hemiparesis", "Dysphasia"] },
    { label: "Tests", items: ["CT angiography", "MR angiography with fat-suppressed sequences", "CT or MRI of the brain"] },
    { label: "Treatment", items: ["Acute stroke pathway", "Antiplatelet", "Anticoagulant", "Repeat imaging", "Stenting in selected cases"] },
  ],
  presentation: {
    symptoms: [
      { text: "One-sided neck pain", node: "pain", presents: ["neck-pain-stiffness"], claims: ["CV-CD-010"] },
      { text: "New one-sided headache, or pain in the face, jaw or around the eye", node: "pain", presents: ["headache", "facial-pain"] },
      { text: "Transient or persistent weakness, numbness or speech disturbance", node: "stroke", presents: ["limb-weakness", "speech-and-language-problems"] },
      { text: "Transient loss of vision in one eye", node: "stroke", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Whooshing noise in one ear in time with the pulse", node: "cranial", presents: ["tinnitus"] },
    ],
    signs: [
      { text: "Ptosis and a small pupil on the side of the pain, with normal facial sweating", node: "horner", presents: ["ptosis"] },
      { text: "Tongue deviating to the side of the lesion", node: "cranial" },
      { text: "Contralateral hemiparesis, facial weakness, sensory loss or dysphasia", node: "stroke", presents: ["facial-weakness", "limb-weakness"] },
    ],
    labs: [
      { text: "Angiography: tapered stenosis, occlusion, flap or pseudoaneurysm of the internal carotid artery", node: "imaging", claims: ["CV-CD-020"] },
      { text: "Brain imaging: normal, or infarction in the carotid territory", node: "stroke" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent CT of the brain with CT angiography from the aortic arch to the circle of Willis",
        shows: {
          beginner: "A quick scan that checks the brain for stroke or bleeding and outlines the neck arteries.",
          student: "Excludes haemorrhage, shows early infarction and large vessel occlusion, and shows the dissected segment. It is the usual first test in suspected stroke.",
        },
        node: "imaging",
        claims: ["CV-CD-001", "CV-CD-020"],
      },
    ],
    confirmatory: [
      { test: "MRI of the brain with MR angiography and fat-suppressed sequences of the neck", shows: "Small infarcts not visible on CT and the crescent of haematoma in the arterial wall. Useful when CT angiography is equivocal.", node: "imaging", claims: ["CV-CD-020"] },
    ],
    definitive: [
      { test: "Follow-up angiography after several months", shows: "Healing, persistent stenosis or occlusion, or a pseudoaneurysm; guides how long antithrombotic treatment continues.", node: "thrombus", claims: ["CV-CD-020"] },
      { test: "Assessment for an underlying arteriopathy where features suggest one", shows: "Fibromuscular dysplasia in other arterial beds or an inherited connective tissue disorder.", node: "trigger", claims: ["CV-CD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute focal deficit: treat as acute stroke with immediate imaging and assessment for thrombolysis and thrombectomy on the usual criteria", claims: ["CV-CD-001", "CV-CD-020"] },
      { action: "Neck or head pain with Horner's syndrome but no deficit: same-day discussion with the stroke team and urgent angiography", claims: ["CV-CD-020"] },
    ],
    firstLine: [
      { action: "Antithrombotic treatment with either an antiplatelet or an anticoagulant, chosen by the stroke specialist", detail: "Anticoagulation is avoided early after a large infarct because of the risk of haemorrhagic transformation.", claims: ["CV-CD-020"] },
      { action: "Analgesia; avoid neck manipulation and contact sport while the artery heals", claims: ["CV-CD-020"] },
    ],
    definitive: [
      { action: "Continue antithrombotic treatment for several months, then review with repeat imaging; longer-term antiplatelet treatment if stenosis or pseudoaneurysm persists", claims: ["CV-CD-020"] },
      { action: "Stroke rehabilitation and secondary prevention as needed; driving advice after TIA or stroke", claims: ["CV-CD-020"] },
    ],
    escalation: [
      { action: "Recurrent ischaemic events despite medical treatment, or an enlarging pseudoaneurysm: consider endovascular stenting in a specialist centre", claims: ["CV-CD-020"] },
    ],
  },
  reasoning: [
    { answer: "The internal carotid artery supplies the eye and the anterior brain, and carries sympathetic fibres to the eye on its wall." },
    { answer: "The intima tears and blood enters the wall, narrowing the lumen or bulging outwards." },
    { answer: "The wall haematoma causes pain and compresses nearby nerves; thrombus on the tear embolises to the brain or eye." },
    { answer: "One-sided neck or head pain, a partial Horner's syndrome, then a TIA or stroke in a younger adult." },
    { answer: "Migraine, cluster headache, musculoskeletal neck pain, other causes of Horner's syndrome, cardioembolic stroke, vertebral dissection." },
    { answer: "Any focal neurological deficit or visual loss with neck pain needs emergency stroke assessment." },
    { answer: "Recognise it in the painful phase, image the vessels, and give antithrombotic treatment to prevent embolic stroke while the artery heals." },
    { answer: "An acute deficit moves the patient onto the thrombolysis and thrombectomy pathway; a large infarct delays anticoagulation; recurrent events raise stenting." },
  ],
  twist: {
    change: "The same woman has neck pain at the back of the head after the collision, with vertigo, double vision, slurred speech and unsteadiness instead of a droopy eyelid and hand weakness.",
    consequence: "The symptoms are in the posterior circulation, which points to vertebral artery dissection. The principles are the same, but the imaging must include the vertebral arteries, and brainstem or cerebellar stroke is the risk.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why carotid dissection causes ptosis and miosis but leaves facial sweating normal.",
      prompt: "Trace the sympathetic fibres after the superior cervical ganglion.",
      keyPoints: ["Postganglionic fibres to the eye travel on the internal carotid artery", "The wall haematoma stretches or compresses them", "Sweating fibres to the face travel with the external carotid artery", "So the Horner's syndrome is partial"],
      model: "After the superior cervical ganglion, sympathetic fibres to the pupil dilator and eyelid run on the wall of the internal carotid artery, where an expanding wall haematoma damages them, giving ptosis and miosis. The fibres that control sweating over most of the face leave with the external carotid artery and are untouched, so sweating is preserved.",
      rule: "Painful Horner's with normal sweating: internal carotid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 42-year-old man has had left-sided neck pain since a chiropractic neck manipulation a week ago. He now has sudden right arm weakness and difficulty finding words.",
      prompt: "What is the likely diagnosis and how has it caused these symptoms?",
      keyPoints: ["Neck manipulation as trigger", "Left internal carotid dissection", "Thrombus embolised to the left middle cerebral territory", "Right-sided weakness and dysphasia from the dominant hemisphere"],
      model: "Left internal carotid artery dissection with embolic stroke in the left middle cerebral artery territory. Clot formed at the tear has embolised to the dominant hemisphere, giving right arm weakness and dysphasia. He needs emergency stroke assessment and imaging of the brain and neck vessels.",
      answerLabel: "Left carotid dissection with embolic stroke",
      rule: "Young stroke with neck pain: look at the neck arteries.",
    },
    q3: {
      kind: "investigation",
      stem: "A 35-year-old woman has three days of right-sided neck and periorbital pain with right ptosis and miosis. She has no limb weakness.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "CT or MR angiography of the neck and head", why: "Correct. It shows the dissected artery before a stroke occurs." },
        { text: "Chest radiograph for an apical lung tumour", why: "A cause of Horner's syndrome, but acute neck pain in a young adult points to the carotid first.", errorType: "discrimination" },
        { text: "Routine carotid Doppler in two weeks", why: "Too slow, and ultrasound sees the high cervical segment poorly.", errorType: "sequencing" },
        { text: "Non-contrast CT of the head alone", why: "May be normal; it does not show the neck vessels.", errorType: "knowledge" },
        { text: "Trial of a triptan for migraine", why: "Treats a presumed diagnosis and misses the window to prevent stroke.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Painful Horner's syndrome is a carotid dissection until the artery has been imaged.",
      rule: "Painful Horner's: angiography today.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "Carotid dissection is confirmed in a 40-year-old who had a TIA yesterday. Brain MRI shows no infarct.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Antithrombotic treatment with an antiplatelet or an anticoagulant", why: "Correct. Either is used to prevent embolic stroke while the artery heals." },
        { text: "Urgent carotid endarterectomy", why: "An operation for atherosclerotic plaque, not for a dissected wall.", errorType: "discrimination" },
        { text: "Reassurance and simple analgesia only", why: "Leaves a high early risk of stroke untreated.", errorType: "application" },
        { text: "High-dose prednisolone", why: "Treats arteritis; dissection is not inflammatory.", errorType: "mechanism" },
        { text: "Routine carotid stenting", why: "Reserved for recurrent events despite medical treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Stroke after dissection is mainly embolic, so the treatment is antithrombotic.",
      rule: "Dissection: antithrombotic, not surgery.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 33-year-old man has severe pain around his right eye lasting 45 minutes, with right ptosis, a small right pupil, tearing and a blocked nostril. He has had identical attacks at the same time each night for two weeks and is well between them.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Cluster headache", why: "Correct. Short, stereotyped, recurrent attacks with autonomic features and full recovery between them." },
        { text: "Carotid dissection", why: "Pain is usually constant, and the Horner's syndrome persists between episodes.", errorType: "discrimination" },
        { text: "Migraine with aura", why: "Longer attacks without tearing or ptosis.", errorType: "knowledge" },
        { text: "Acute angle-closure glaucoma", why: "A red eye with a fixed mid-dilated pupil and blurred vision.", errorType: "reading" },
        { text: "Subarachnoid haemorrhage", why: "A single thunderclap headache, not nightly attacks.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Periodicity and autonomic features suggest cluster headache, but a first attack with persistent Horner's syndrome still needs the carotid imaged.",
      rule: "Persistent Horner's after the pain: image the carotid.",
    },
  },
  levels: {
    "Minor neck trauma, sudden neck movement or a weak arterial wall": { beginner: "A neck knock, a sudden twist or a fragile artery" },
    "Intimal tear and intramural haematoma": { beginner: "The lining tears and blood enters the wall" },
    "Neck, face or head pain on the same side": { beginner: "Pain in the neck, face or head on that side" },
    "Partial Horner's syndrome": { beginner: "Droopy eyelid and small pupil" },
    "Lower cranial nerve palsy or pulsatile tinnitus": { beginner: "Tongue weakness or a whooshing in the ear" },
    "Thrombus forms and the lumen narrows": { beginner: "A clot forms and the artery narrows" },
    "Angiography: tapered narrowing and wall haematoma": { beginner: "A scan shows the damaged artery" },
    "TIA, retinal ischaemia or ischaemic stroke": { beginner: "Clot travels to the brain or eye" },
  },
  enquiry: {
    opening: "Two different kinds of blood-thinning medicine are used after carotid dissection, and doctors have argued for decades about which is better.",
    questions: [
      {
        question: "Should carotid dissection be treated with an antiplatelet or an anticoagulant?",
        status: "debated",
        answer: {
          beginner: "Both are used and neither has been shown to be clearly better. Strokes after treatment has started are uncommon with either.",
          student: "The argument for anticoagulation is that the clot at a tear forms in slow flow and resembles venous thrombus; the argument for antiplatelets is simplicity and a lower bleeding risk, including bleeding into the wall. Randomised comparisons have found few recurrent strokes in either group and no clear difference, so the choice is individual.",
          advanced: "Because events after diagnosis are rare, trials have been too small to exclude a modest advantage for either strategy, and many strokes occur before the diagnosis is made. Whether subgroups, such as those with severe stenosis, free-floating thrombus or early recurrent emboli, benefit from anticoagulation is not established.",
        },
        discriminate: "A trial large enough to detect a small difference in recurrent stroke, or pooled individual patient data analysed by imaging features, would answer it.",
        limits: "The low event rate and the delay to diagnosis mean most preventable strokes happen before any treatment could be compared.",
        claims: ["CV-CD-010", "CV-CD-020"],
      },
    ],
  },
  sources: [S.ng128, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-CD-010", text: "Anatomy of the internal carotid artery and its sympathetic plexus, triggers and predispositions for dissection, intramural haematoma and pseudoaneurysm, the basis of pain, partial Horner's syndrome, cranial nerve palsies and pulsatile tinnitus, embolic and haemodynamic mechanisms of stroke, and the rationale for each antithrombotic approach. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-CD-001", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "CV-CD-020", text: "CT or MR angiography from arch to brain as the diagnostic test, with fat-suppressed MRI and follow-up imaging; acute stroke managed on the usual thrombolysis and thrombectomy pathway; antithrombotic treatment with an antiplatelet or an anticoagulant for several months; caution with anticoagulation after large infarcts; avoidance of neck manipulation; stenting in selected cases; rehabilitation, secondary prevention and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
