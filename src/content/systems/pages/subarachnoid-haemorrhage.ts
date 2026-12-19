import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Subarachnoid haemorrhage, centred on spontaneous aneurysmal bleeding in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 */
export const subarachnoidHaemorrhage: TopicPage = {
  slug: "subarachnoid-haemorrhage",
  vignette: {
    text:
      "A 46-year-old woman who smokes is lifting a box at work when she feels as if she has been hit on the back of the head. The pain is the worst she has ever had and reached its peak within seconds. She vomits twice and briefly passes out. Four hours later in the emergency department she is drowsy but orientated, dislikes the light and resists when her neck is flexed. There are no limb signs.",
    question: "Why did the headache reach full strength in seconds, and why has the stiff neck appeared only now?",
    reveal:
      "A subarachnoid haemorrhage, most likely from a ruptured berry aneurysm. Arterial blood bursts into the space around the brain and raises the pressure in the skull at once, which gives the instant, severe headache. The blood then irritates the meninges over hours, which is why neck stiffness comes later. She needs an urgent CT head, and if blood is confirmed, nimodipine, neurosurgical referral and early securing of the aneurysm.",
  },
  summary: {
    beginner:
      "The brain floats in fluid inside a thin space. If a weak, ballooned spot on an artery in that space bursts, blood sprays into the fluid. The person has a sudden, terrible headache, often with vomiting, a stiff neck or collapse. It is an emergency because the artery can bleed again, and treatment aims to seal the weak spot quickly.",
    student:
      "Subarachnoid haemorrhage (SAH) is bleeding into the subarachnoid space. Trauma is the commonest cause overall; most spontaneous cases come from a ruptured saccular (berry) aneurysm on the circle of Willis, with arteriovenous malformation and perimesencephalic bleeding as other causes. Risk factors: hypertension, smoking, family history, heavy alcohol use, adult polycystic kidney disease and connective tissue disorders. Thunderclap headache (maximal within seconds to minutes), vomiting, meningism, reduced consciousness, sometimes a third nerve palsy. Non-contrast CT head as soon as possible; if CT is negative and was done late, lumbar puncture at least 12 hours after onset for xanthochromia. Then CT angiography, oral nimodipine, and endovascular coiling (or surgical clipping). Complications: rebleeding, delayed cerebral ischaemia, hydrocephalus, hyponatraemia, seizures.",
    advanced:
      "The sensitivity of CT falls with time as blood is diluted and cleared, which is why the timing of the scan relative to onset determines whether a negative result is enough. Delayed cerebral ischaemia was long attributed to large-artery vasospasm alone, but it correlates imperfectly with angiographic narrowing and probably also involves microvascular dysfunction, microthrombi and cortical spreading depolarisation. The catecholamine surge at ictus explains ECG changes, troponin rise and neurogenic pulmonary oedema.",
  },
  normal: {
    beginner: "The main arteries to the brain run across its surface in a fluid-filled space before diving into the tissue. The fluid cushions the brain and drains back into the blood.",
    student:
      "The subarachnoid space lies between arachnoid and pia, contains cerebrospinal fluid (CSF) and the circle of Willis, and is continuous with the basal cisterns and the spinal subarachnoid space. CSF is reabsorbed through arachnoid granulations.",
    advanced: "Cerebral arteries lack an external elastic lamina and have a thin adventitia; the media is deficient at branch points, where haemodynamic stress is greatest and saccular aneurysms form.",
  },
  keyPoints: [
    "Thunderclap headache is subarachnoid haemorrhage until proven otherwise.",
    "CT head first; lumbar puncture for xanthochromia only if CT is negative and was not done early, and not before 12 hours.",
    "Nimodipine reduces the risk of delayed cerebral ischaemia.",
    "The aneurysm is secured early, usually by coiling, to prevent rebleeding.",
    "Deterioration: think rebleed, hydrocephalus, delayed ischaemia, hyponatraemia or seizure.",
  ],
  mechanism: [
    {
      id: "aneurysm",
      kind: "trigger",
      label: "Berry aneurysm at a circle of Willis branch point",
      why: {
        beginner: "A weak spot in an artery wall balloons out over years.",
        student: "Saccular aneurysms form where the media is deficient. Hypertension and smoking promote growth and rupture; polycystic kidney disease and connective tissue disorders increase the risk.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Rupture: arterial blood enters the subarachnoid space",
      from: [{ id: "aneurysm", verb: "bursts, so", type: "causes" }],
      why: {
        beginner: "The balloon bursts and blood at full artery pressure sprays into the fluid around the brain.",
        student: "Blood spreads through the basal cisterns and sulci and may enter the ventricles or brain tissue. The bleed stops when a fragile clot seals the hole.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Abrupt rise in intracranial pressure",
      from: [{ id: "rupture", verb: "within seconds causes", type: "causes" }],
      predict: "Blood at arterial pressure enters a closed box. What happens to the pressure that perfuses the brain?",
      why: {
        beginner: "The skull cannot stretch, so the pressure inside shoots up and for a moment less blood reaches the brain.",
        student: "Intracranial pressure approaches arterial pressure, cerebral perfusion pressure falls, and transient global ischaemia causes collapse or coma.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Thunderclap headache, vomiting, collapse",
      from: [{ id: "icp", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A sudden, worst-ever headache that peaks almost at once, often with vomiting or a blackout.",
        student: "Typically occipital, maximal within seconds to minutes. A smaller warning (sentinel) bleed may precede it by days.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "meningism",
      kind: "sign",
      label: "Neck stiffness and photophobia after some hours",
      from: [{ id: "rupture", verb: "leaves blood that irritates the meninges, causing", type: "causes" }],
      why: {
        beginner: "Blood in the fluid inflames the lining of the brain, making the neck stiff and light painful.",
        student: "Chemical meningitis from blood breakdown products; it takes hours to develop, so its absence early does not exclude SAH.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "CT: blood in the basal cisterns; CSF: xanthochromia",
      from: [{ id: "rupture", verb: "is shown by", type: "reveals" }],
      why: "Fresh blood is bright on CT. In CSF, red cells lyse and haemoglobin is converted to bilirubin over about 12 hours, giving the yellow colour that separates a true bleed from a traumatic tap.",
      claims: ["NEU-SAH-010", "NEU-SAH-020"],
    },
    {
      id: "rebleed",
      kind: "complication",
      label: "Rebleeding from the unsecured aneurysm",
      from: [{ id: "rupture", verb: "is sealed only by fragile clot, risking", type: "risk" }],
      why: {
        beginner: "The plug of clot can give way and the artery bleeds again, which is often worse than the first time.",
        student: "Risk is highest in the first hours and days and carries a high mortality; it is the reason for early coiling or clipping.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "dci",
      kind: "complication",
      label: "Delayed cerebral ischaemia",
      from: [{ id: "rupture", verb: "leaves blood around the arteries, which after several days causes", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Days later the arteries bathed in old blood can tighten, and parts of the brain run short of blood.",
        student: "New focal deficit or falling consciousness, typically from a few days after the bleed and over the following two weeks. Associated with vasospasm; nimodipine improves outcome.",
      },
      claims: ["NEU-SAH-010"],
    },
    {
      id: "hydro",
      kind: "complication",
      label: "Hydrocephalus and hyponatraemia",
      from: [{ id: "rupture", verb: "blocks CSF drainage and disturbs sodium balance, causing", type: "risk" }],
      why: {
        beginner: "Blood clogs the drains for brain fluid, so fluid builds up; the body's salt balance is also upset.",
        student: "Blood obstructs CSF flow or the arachnoid granulations (acute or delayed hydrocephalus). Hyponatraemia follows inappropriate antidiuretic hormone secretion or cerebral salt wasting.",
      },
      claims: ["NEU-SAH-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Trauma", "Berry aneurysm", "Arteriovenous malformation", "Perimesencephalic (non-aneurysmal)", "Arterial dissection"] },
    { label: "Risk factors", items: ["Hypertension", "Smoking", "Family history", "Heavy alcohol use", "Polycystic kidney disease", "Connective tissue disorders", "Cocaine"] },
    { label: "Thunderclap differentials", items: ["Reversible cerebral vasoconstriction syndrome", "Cervical artery dissection", "Cerebral venous sinus thrombosis", "Pituitary apoplexy", "Meningitis", "Primary thunderclap headache"] },
    { label: "Complications", items: ["Rebleeding", "Delayed cerebral ischaemia", "Hydrocephalus", "Hyponatraemia", "Seizures", "Cardiac and lung effects"] },
    { label: "Treatment", items: ["Nimodipine", "Coiling", "Clipping", "External ventricular drain", "Neurocritical care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe headache, maximal within seconds to minutes", node: "headache", presents: ["headache"] },
      { text: "Vomiting", node: "headache", presents: ["vomiting"] },
      { text: "Transient loss of consciousness or a seizure at onset", node: "icp", presents: ["blackouts-and-faints", "fits-seizures"] },
      { text: "Neck pain or stiffness, dislike of light", node: "meningism", presents: ["neck-pain-stiffness"] },
    ],
    signs: [
      { text: "Neck stiffness (may be absent in the first hours)", node: "meningism" },
      { text: "Reduced Glasgow Coma Scale score or confusion", node: "icp", presents: ["decreased-loss-of-consciousness", "confusion-acute-and-chronic"] },
      { text: "Painful third nerve palsy with a dilated pupil (posterior communicating artery aneurysm)", node: "aneurysm", presents: ["ptosis", "diplopia"] },
      { text: "New focal deficit some days after the bleed", node: "dci", presents: ["limb-weakness"] },
    ],
    labs: [
      { text: "CT head: hyperdense blood in cisterns, sulci or ventricles", node: "tests" },
      { text: "CSF xanthochromia on spectrophotometry", node: "tests" },
      { text: "Low sodium; ECG changes and raised troponin", node: "hydro", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent non-contrast CT head",
        shows: {
          beginner: "Fresh blood shows up white around the base of the brain.",
          student: "Subarachnoid blood, and any hydrocephalus or haematoma. Sensitivity is very high in the first 6 hours and falls with time.",
        },
        node: "tests",
        claims: ["NEU-SAH-001"],
      },
    ],
    confirmatory: [
      { test: "Lumbar puncture, at least 12 hours after onset, if CT is negative and was done more than 6 hours after onset", shows: "Xanthochromia (bilirubin) confirms a bleed; a clear sample makes SAH very unlikely. After a negative CT within 6 hours, reported by a radiologist, lumbar puncture is not routinely offered; think of other diagnoses and seek advice.", node: "tests", claims: ["NEU-SAH-001"] },
    ],
    definitive: [
      { test: "CT angiography of the cerebral arteries without delay once SAH is confirmed (digital subtraction angiography, or MR angiography, if it is negative and an aneurysm is still suspected)", shows: "The aneurysm or other source, its size and neck, to plan coiling or clipping.", node: "aneurysm", claims: ["NEU-SAH-001"] },
      { test: "Sodium, renal function, clotting, ECG and troponin", shows: "Hyponatraemia, coagulopathy to correct, and cardiac effects of the catecholamine surge.", node: "hydro", claims: ["NEU-SAH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, neurological observations, effective analgesia including opioids if needed (noting their effect on pupils and sedation) and antiemetic; senior review; reverse any anticoagulation; urgent CT", claims: ["NEU-SAH-001","NEU-SAH-020"] },
      { action: "Once confirmed, discuss urgently with the neurosurgical centre; rebleeding risk is highest in the first 24 hours; do not decide on transfer from a severity score alone", claims: ["NEU-SAH-001"] },
    ],
    firstLine: [
      { action: "Consider enteral nimodipine (intravenous only in a specialist setting); the 21-day course length is from the product licence", claims: ["NEU-SAH-001","NEU-SAH-020"] },
      { action: "Maintain normal fluid volume, avoid hypotension, monitor sodium daily, and give venous thromboembolism prophylaxis as advised by the neurosurgical team", claims: ["NEU-SAH-020"] },
    ],
    definitive: [
      { action: "Secure the aneurysm as early as possible: endovascular coiling where suitable, otherwise surgical clipping, decided by the neurovascular team", claims: ["NEU-SAH-001"] },
      { action: "After discharge: stop smoking, treat blood pressure, follow-up imaging, and consider screening relatives when two or more first-degree relatives are affected", claims: ["NEU-SAH-020"] },
    ],
    escalation: [
      { action: "Acute hydrocephalus with falling consciousness: CSF drainage (external ventricular drain)", claims: ["NEU-SAH-001"] },
      { action: "Suspected delayed cerebral ischaemia: non-contrast CT first, ensure euvolaemia and consider a vasopressor if symptoms persist; transcranial Doppler is not used to guide care outside research", claims: ["NEU-SAH-001"] },
    ],
  },
  reasoning: [
    { answer: "Cerebral arteries cross a CSF-filled space inside a rigid skull; pressure in that space is normally low." },
    { answer: "An aneurysm ruptures and arterial blood floods the subarachnoid space." },
    { answer: "Pressure spikes and perfusion dips; later the blood irritates meninges, blocks CSF drainage and provokes arterial narrowing." },
    { answer: "Thunderclap headache with vomiting, then meningism; sometimes collapse, seizure or a third nerve palsy." },
    { answer: "Migraine, reversible cerebral vasoconstriction syndrome, arterial dissection, venous sinus thrombosis, meningitis, pituitary apoplexy, intracerebral haemorrhage." },
    { answer: "Reduced consciousness, focal signs, seizures and any later deterioration." },
    { answer: "Prove the bleed (CT, then lumbar puncture if needed), find the source (angiography), prevent rebleeding (coil or clip) and prevent delayed ischaemia (nimodipine)." },
    { answer: "Time from onset to CT decides whether a lumbar puncture is needed; hydrocephalus, anticoagulation or a negative angiogram change the next step." },
  ],
  twist: {
    change: "The same woman is seen two days after the headache began, and her CT head is normal.",
    consequence: "A normal CT this late does not exclude a bleed. She needs a lumbar puncture for xanthochromia; if it is positive, she is treated as SAH and has angiography.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why lumbar puncture for suspected subarachnoid haemorrhage is delayed until at least 12 hours after the headache began.",
      prompt: "What is being measured, and how long does it take to form?",
      keyPoints: ["Red cells in CSF could be from the needle", "Haemoglobin is broken down to bilirubin in vivo", "This takes about 12 hours", "Bilirubin (xanthochromia) proves blood was there before the puncture"],
      model: "Red cells alone cannot separate a true bleed from a traumatic tap. Inside the body, red cells in CSF lyse and haemoglobin is converted enzymatically to bilirubin, which takes about 12 hours to become detectable. Bilirubin on spectrophotometry therefore shows that blood was present well before the needle went in.",
      rule: "Xanthochromia needs time.",
    },
    q2: {
      kind: "recognition",
      stem: "Six days after a coiled aneurysmal bleed, a man who was recovering becomes confused and develops weakness of his left arm. A repeat CT shows no new blood and no hydrocephalus.",
      prompt: "What is the most likely complication?",
      keyPoints: ["Timing several days after the bleed", "New focal deficit or reduced consciousness", "No rebleed, no hydrocephalus", "Check sodium as well"],
      model: "Delayed cerebral ischaemia, associated with arterial vasospasm. It typically appears from a few days after the haemorrhage. Nimodipine reduces the risk; management is in a neurosurgical unit.",
      answerLabel: "Delayed cerebral ischaemia",
      rule: "Day 4 to 14 decline: think delayed ischaemia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 52-year-old has a thunderclap headache that began 3 hours ago. She is alert with no focal signs.",
      lead: "What is the first investigation?",
      options: [
        { text: "Non-contrast CT head", why: "Correct. It is fast and at its most sensitive early." },
        { text: "Immediate lumbar puncture", why: "Done only after a negative CT, and not before 12 hours.", errorType: "sequencing" },
        { text: "MRI of the cervical spine", why: "Does not look for intracranial blood.", errorType: "knowledge" },
        { text: "Erythrocyte sedimentation rate", why: "Tests for giant cell arteritis, which does not present like this.", errorType: "discrimination" },
        { text: "Discharge with triptan and headache diary", why: "A first thunderclap headache cannot be treated as migraine.", errorType: "application" },
      ],
      correct: 0,
      explanation: "CT first for every thunderclap headache; the need for lumbar puncture depends on when the CT was done.",
      rule: "Thunderclap: CT now.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "CT confirms subarachnoid blood in a 49-year-old. She is alert and stable, and has been referred to neurosurgery.",
      lead: "Which medicine is started to reduce the risk of delayed cerebral ischaemia?",
      options: [
        { text: "Nimodipine", why: "Correct. A calcium-channel blocker given enterally for three weeks." },
        { text: "Amlodipine", why: "Same class but not the agent with evidence in this setting.", errorType: "knowledge" },
        { text: "Aspirin", why: "Antiplatelets are avoided while the aneurysm is unsecured.", errorType: "mechanism" },
        { text: "Tranexamic acid long term", why: "Not standard treatment to prevent ischaemia.", errorType: "knowledge" },
        { text: "Dexamethasone", why: "No role in preventing delayed ischaemia.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Nimodipine improves neurological outcome after aneurysmal SAH.",
      rule: "SAH confirmed: nimodipine.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 38-year-old has a sudden severe headache and a right eye that is turned down and out, with a drooping lid and a large pupil that does not react.",
      lead: "Where is the aneurysm most likely to be?",
      options: [
        { text: "Posterior communicating artery", why: "Correct. It lies beside the oculomotor nerve and compresses the superficial pupillary fibres." },
        { text: "Anterior communicating artery", why: "The commonest site, but it does not cause a third nerve palsy.", errorType: "discrimination" },
        { text: "Middle cerebral artery bifurcation", why: "Causes hemiparesis or dysphasia if it bleeds into brain.", errorType: "discrimination" },
        { text: "Ophthalmic artery", why: "Affects the optic nerve and vision, not eye movement.", errorType: "mechanism" },
        { text: "Vertebral artery", why: "Lower cranial nerve or brainstem signs.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A painful third nerve palsy involving the pupil is a compressive lesion until proven otherwise.",
      rule: "Painful third nerve with a blown pupil: PCom aneurysm.",
    },
  },
  levels: {
    "Berry aneurysm at a circle of Willis branch point": { beginner: "A weak, ballooned spot on a brain artery" },
    "Rupture: arterial blood enters the subarachnoid space": { beginner: "It bursts and blood sprays around the brain" },
    "Abrupt rise in intracranial pressure": { beginner: "Pressure in the skull shoots up" },
    "Thunderclap headache, vomiting, collapse": { beginner: "Sudden worst-ever headache" },
    "Neck stiffness and photophobia after some hours": { beginner: "Stiff neck and dislike of light later on" },
    "CT: blood in the basal cisterns; CSF: xanthochromia": { beginner: "Scan or spinal fluid shows the blood" },
    "Rebleeding from the unsecured aneurysm": { beginner: "It can bleed again" },
    "Delayed cerebral ischaemia": { beginner: "Days later, parts of the brain run short of blood" },
    "Hydrocephalus and hyponatraemia": { beginner: "Fluid build-up and low salt" },
  },
  enquiry: {
    opening: "People who survive the bleed can worsen days later with no new bleeding, and the usual explanation, arteries in spasm, does not fully fit what is seen.",
    questions: [
      {
        question: "Is delayed cerebral ischaemia really caused by vasospasm?",
        status: "debated",
        answer: {
          beginner: "After a bleed, the big arteries often narrow for a while, and this was thought to be the whole story. But some people with narrowed arteries stay well and some worsen without much narrowing, so other things must also be going on in the small vessels and brain cells.",
          student: "Angiographic vasospasm is common after SAH but only some of those affected develop ischaemia, and infarcts can occur outside the territory of narrowed vessels. Nimodipine improves outcome without clearly reversing large-artery narrowing.",
          advanced: "Candidate mechanisms alongside large-vessel spasm include microcirculatory constriction, microthrombosis, loss of autoregulation, cortical spreading depolarisations and early brain injury from the initial pressure surge. Treatments that reduced angiographic spasm have not reliably improved functional outcome, which supports a multifactorial view.",
        },
        discriminate: "If spasm were sufficient, reversing it should prevent infarction; monitoring of cortical electrical activity and perfusion alongside angiography tests the alternatives.",
        limits: "The mechanisms are hard to study in people, definitions of delayed ischaemia vary between studies, and no page of teaching notes should be taken as the current trial position.",
        claims: ["NEU-SAH-010"],
      },
    ],
  },
  sources: [S.ng228, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-SAH-010", text: "Anatomy of the subarachnoid space and circle of Willis, formation and rupture of saccular aneurysms and their risk factors, the pressure surge at ictus, meningism, formation of xanthochromia, third nerve palsy from posterior communicating artery aneurysm, and the complications of rebleeding, delayed cerebral ischaemia, hydrocephalus and hyponatraemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-SAH-001", text: "NG228: thunderclap headache (peak within 1 to 5 minutes) is a red flag; refer from the community to the emergency department immediately; senior review; urgent non-contrast CT (most accurate within 6 hours); effective analgesia including opioids. Negative CT within 6 hours reported by a radiologist: no routine lumbar puncture. CT negative after 6 hours: consider lumbar puncture at least 12 hours after onset; xanthochromia on spectrophotometry confirms. CT angiography without delay; DSA or MRA if negative and aneurysm suspected. Discuss urgently with neurosurgery; rebleeding risk highest in 24 hours; no severity score alone. Consider enteral nimodipine. Secure the aneurysm at the earliest opportunity: coiling, or clipping if coiling unsuitable. Deterioration: CT first; drain CSF for acute hydrocephalus; euvolaemia and consider vasopressor for delayed cerebral ischaemia; no transcranial Doppler outside research. Written follow-up plan, rehabilitation and consider follow-up imaging.", source: "nice-ng228", locator: "Recommendations 1.1.2 to 1.1.23, 1.2.1 to 1.2.8, 1.3.1 to 1.3.6, 1.4.1 to 1.4.5", review: "unreviewed" },
    { id: "NEU-SAH-020", text: "Blood tests and ECG; anticoagulant reversal; nimodipine 21-day duration; sodium monitoring; screening relatives. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
