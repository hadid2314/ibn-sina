import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Headache (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const headache: TopicPage = {
  slug: "headache",
  vignette: {
    text:
      "A 46-year-old woman is brought to the emergency department after a headache that came on while she was lifting shopping. She says it reached its worst within a minute, like being hit on the back of the head, and she vomited twice. She has never had a headache like it. She is alert, her temperature is 37.1 °C and her neck is stiff on flexion. There is no rash.",
    question: "What is the most likely cause of this headache, and what should be done first?",
    reveal:
      "A sudden, severe headache reaching its peak within about a minute (a thunderclap headache) is a subarachnoid haemorrhage until proven otherwise. Blood in the subarachnoid space irritates the meninges, causing neck stiffness and vomiting. Assess airway, breathing, circulation and conscious level, give analgesia and antiemetic, and arrange an urgent non-contrast CT head. If the CT is normal, a lumbar puncture looking for xanthochromia is usually needed, and a confirmed bleed goes to neurosurgery.",
  },
  summary: {
    beginner:
      "Most headaches are not dangerous: migraine and tension-type headache are by far the commonest. The brain itself feels no pain; the pain comes from its coverings and blood vessels. A few headaches are warnings of something serious, such as bleeding around the brain, infection, a growth raising the pressure inside the skull, or inflamed arteries in an older person. Doctors look for warning signs in the story and examination to pick these out.",
    student:
      "Headache is classed as primary (migraine, tension-type, cluster) or secondary (subarachnoid haemorrhage (SAH), meningitis and encephalitis, raised intracranial pressure (ICP) from a mass, hydrocephalus or idiopathic intracranial hypertension (IIH), giant cell arteritis (GCA), venous sinus thrombosis, carbon monoxide poisoning, medication overuse). Red flags: thunderclap onset, fever with neck stiffness or rash, new headache over 50, papilloedema or focal deficit, headache worse lying or on waking with vomiting, jaw claudication or scalp tenderness, immunosuppression or cancer, pregnancy or postpartum, and a new headache after head injury. Primary headaches have a normal examination; secondary causes need targeted tests (CT head, lumbar puncture, ESR and CRP).",
    advanced:
      "Pain is carried by trigeminal and upper cervical afferents that converge in the trigeminocervical complex, which is why posterior fossa and neck pathology refers to the occiput and frontal region, and why the site of pain localises poorly. Migraine involves sensitisation of this pathway with release of calcitonin gene-related peptide (CGRP), which is the basis of the newer CGRP-targeted treatments. A normal CT does not exclude SAH late after onset, venous sinus thrombosis or IIH, and a normal examination does not exclude GCA.",
  },
  normal: {
    beginner: "The brain has no pain nerves. Its coverings, big blood vessels and the scalp do, and they send pain signals mainly through the nerve that supplies feeling to the face.",
    student:
      "Pain-sensitive intracranial structures are the dura (especially around the venous sinuses), large cerebral and dural arteries and the proximal cranial nerves. Supratentorial structures refer pain through the trigeminal nerve; posterior fossa structures through the upper cervical roots.",
    advanced: "Trigeminal and C1 to C3 afferents converge on second-order neurones in the trigeminocervical complex, so pain arising in the neck or posterior fossa may be felt in the forehead and vice versa.",
  },
  keyPoints: [
    "Most headaches are primary (migraine or tension-type) with a normal examination.",
    "Thunderclap headache: subarachnoid haemorrhage until proven otherwise; urgent CT head.",
    "Fever, neck stiffness, rash or confusion: suspect meningitis and treat without delay.",
    "Headache worse lying or on waking, with vomiting or papilloedema: suspect raised intracranial pressure.",
    "New headache over 50 with jaw claudication or scalp tenderness: check ESR and CRP and start steroids for giant cell arteritis.",
    "Frequent painkiller use can itself cause daily headache (medication overuse headache).",
  ],
  mechanism: [
    {
      id: "pain",
      kind: "trigger",
      label: "Meninges and vessels send pain via the trigeminal nerve",
      why: {
        beginner: "The brain's coverings and big blood vessels have pain nerves; the brain itself does not.",
        student: "Dura, venous sinuses and proximal arteries are innervated by trigeminal and upper cervical afferents converging in the trigeminocervical complex.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "primary",
      kind: "process",
      label: "Trigeminovascular activation (primary headache)",
      from: [{ id: "pain", verb: "in migraine is sensitised by", type: "causes" }],
      why: {
        beginner: "In migraine the pain pathway itself becomes over-sensitive, without any damage to the brain.",
        student: "Trigeminal activation releases CGRP and other neuropeptides, with central sensitisation; tension-type headache is less well understood.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "episodic",
      kind: "symptom",
      label: "Recurrent stereotyped attacks, normal examination",
      from: [{ id: "primary", verb: "produces", type: "causes" }],
      why: {
        beginner: "The same kind of headache comes back again and again, and the doctor finds nothing abnormal between attacks.",
        student: "Migraine: unilateral, throbbing, nausea, photophobia, with or without aura. Tension-type: bilateral band-like pressure. Cluster: short severe unilateral orbital attacks with autonomic features.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "meningeal",
      kind: "process",
      label: "Blood or infection irritates the meninges",
      from: [{ id: "pain", verb: "is activated when", type: "causes" }],
      why: {
        beginner: "Blood leaking around the brain, or infection of its coverings, inflames the pain-sensitive lining.",
        student: "Subarachnoid haemorrhage (usually a ruptured berry aneurysm) or bacterial or viral meningitis; both cause headache, vomiting, photophobia and neck stiffness.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "csf",
      kind: "lab",
      label: "Blood on CT, xanthochromia or inflammatory CSF",
      from: [{ id: "meningeal", verb: "is shown by", type: "reveals" }],
      predict: "A CT head done three days after a thunderclap headache is normal. Is a bleed excluded?",
      why: {
        beginner: "A scan shows fresh blood; later, a sample of spinal fluid shows yellow breakdown products of blood or signs of infection.",
        student: "CT is most sensitive early after SAH; later a lumbar puncture shows xanthochromia. Bacterial meningitis gives a turbid CSF with neutrophils, raised protein and low glucose.",
      },
      claims: ["NEP-HEAD-010", "NEP-HEAD-020"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Raised intracranial pressure stretches pain-sensitive structures",
      from: [{ id: "pain", verb: "is stretched when", type: "causes" }],
      why: {
        beginner: "A growth, blocked fluid drainage or a clot in a brain vein raises the pressure in the skull and pulls on the sensitive linings.",
        student: "Tumour, abscess, hydrocephalus, venous sinus thrombosis or idiopathic intracranial hypertension. Pressure rises further when lying flat and with coughing or straining.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "papilloedema",
      kind: "sign",
      label: "Papilloedema; headache worse lying and on waking",
      from: [{ id: "icp", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The back of the eye shows a swollen optic disc, and the headache is worst first thing in the morning, often with vomiting.",
        student: "Swollen optic discs, vomiting, worsening with cough or straining; late signs are falling consciousness, sixth nerve palsy and Cushing response. Herniation (coning) is the fatal end point.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "gca",
      kind: "process",
      label: "Inflamed cranial arteries in older adults",
      from: [{ id: "pain", verb: "is triggered by", type: "causes" }],
      why: {
        beginner: "In people over 50, the arteries of the scalp can become inflamed, causing headache and a tender scalp.",
        student: "Giant cell arteritis: granulomatous vasculitis of large and medium arteries. New temporal headache, scalp tenderness, jaw claudication, raised ESR and CRP, sometimes polymyalgia symptoms.",
      },
      claims: ["NEP-HEAD-010"],
    },
    {
      id: "vision",
      kind: "complication",
      label: "Sudden permanent loss of vision",
      from: [{ id: "gca", verb: "if untreated can block the eye's arteries, causing", type: "risk" }],
      why: {
        beginner: "The inflamed arteries can block the blood supply to the eye, causing blindness that does not recover.",
        student: "Anterior ischaemic optic neuropathy from posterior ciliary artery occlusion; this is why steroids start before the biopsy result.",
      },
      claims: ["NEP-HEAD-010", "NEP-HEAD-020"],
    },
  ],
  mindMap: [
    { label: "Primary", items: ["Migraine", "Tension-type headache", "Cluster headache", "Medication overuse headache"] },
    { label: "Meningeal irritation", items: ["Subarachnoid haemorrhage", "Bacterial meningitis", "Viral meningitis or encephalitis"] },
    { label: "Raised pressure", items: ["Tumour or abscess", "Hydrocephalus", "Venous sinus thrombosis", "Idiopathic intracranial hypertension"] },
    { label: "Other secondary", items: ["Giant cell arteritis", "Carbon monoxide poisoning", "Acute angle-closure glaucoma", "Sinusitis", "Pre-eclampsia"] },
    { label: "Red flags", items: ["Thunderclap onset", "Fever, neck stiffness, rash", "Papilloedema or focal signs", "New headache over 50", "Worse lying or on waking", "Immunosuppression or cancer", "Pregnancy or postpartum"] },
    { label: "Key tests", items: ["Fundoscopy and neurological examination", "Temperature and blood pressure", "ESR and CRP", "CT head", "Lumbar puncture"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset: sudden (seconds to a minute) or gradual; first or worst ever", node: "meningeal", claims: ["NEP-HEAD-010"] },
      { text: "Pattern: recurrent identical attacks with aura, nausea or light sensitivity", node: "episodic", presents: ["nausea"] },
      { text: "Fever, neck stiffness, rash or confusion", node: "meningeal", presents: ["fever", "neck-pain-stiffness", "purpuric-petechial-rash", "confusion-acute-and-chronic"] },
      { text: "Worse lying down, on waking or with coughing, with vomiting", node: "icp", presents: ["vomiting"] },
      { text: "Jaw pain on chewing, scalp tenderness, visual disturbance in someone over 50", node: "gca", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Painkiller use on most days of the month", node: "primary" },
    ],
    signs: [
      { text: "Neck stiffness and photophobia", node: "meningeal" },
      { text: "Papilloedema, focal neurological deficit, falling conscious level", node: "papilloedema", presents: ["decreased-loss-of-consciousness", "limb-weakness"] },
      { text: "Tender, thickened or pulseless temporal artery", node: "gca" },
      { text: "Normal examination between attacks", node: "episodic" },
    ],
    labs: [
      { text: "CT head: blood in the subarachnoid space, mass or hydrocephalus", node: "csf" },
      { text: "Raised ESR and CRP", node: "gca" },
      { text: "CSF: xanthochromia (SAH) or neutrophils with low glucose (bacterial meningitis)", node: "csf" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history, observations, neurological examination and fundoscopy",
        shows: {
          beginner: "The story and a careful check, including looking at the back of the eyes, pick out most dangerous headaches.",
          student: "Screens for red flags: onset, fever, focal signs, papilloedema, blood pressure, temporal artery tenderness. A normal examination with a typical history supports a primary headache.",
        },
        node: "pain",
        claims: ["NEP-HEAD-020"],
      },
      { test: "ESR and CRP in a new headache over 50", shows: "Raised in giant cell arteritis.", node: "gca", claims: ["NEP-HEAD-020"] },
    ],
    confirmatory: [
      { test: "Urgent non-contrast CT head", shows: "Blood in the subarachnoid space, a mass, hydrocephalus. Needed for thunderclap headache, focal signs or reduced consciousness.", node: "csf", claims: ["NEP-HEAD-020"] },
      { test: "Lumbar puncture (after CT if there are signs of raised pressure)", shows: "Xanthochromia after SAH when CT is normal; cell count, protein, glucose and culture in suspected meningitis.", node: "csf", claims: ["NEP-HEAD-020"] },
    ],
    definitive: [
      { test: "CT or MR angiography, MR venography, temporal artery biopsy or ultrasound", shows: "Aneurysm source of SAH, venous sinus thrombosis, or arteritis in GCA.", node: "gca", claims: ["NEP-HEAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Thunderclap headache or reduced consciousness: ABCDE assessment, analgesia and antiemetic, urgent CT head and neurosurgical referral if SAH is confirmed", claims: ["NEP-HEAD-020"] },
      { action: "Suspected bacterial meningitis: blood cultures and immediate intravenous antibiotics; do not delay antibiotics for imaging or lumbar puncture", claims: ["NEP-HEAD-020"] },
    ],
    firstLine: [
      { action: "Suspected giant cell arteritis: start high-dose corticosteroid the same day, before biopsy, and refer urgently; same-day ophthalmology review if vision is affected", claims: ["NEP-HEAD-020"] },
      { action: "Primary headache: explain the diagnosis, a triptan with an NSAID or paracetamol for migraine attacks, simple analgesia for tension-type headache, no opioids, and a headache diary for 8 weeks; no imaging solely for reassurance", claims: ["NEP-HEAD-001", "NEP-HEAD-020"] },
    ],
    definitive: [
      { action: "Treat the cause: aneurysm coiling or clipping, antimicrobials, tumour surgery, anticoagulation for venous sinus thrombosis, steroids for GCA", claims: ["NEP-HEAD-020"] },
      { action: "Medication overuse headache: stop the overused painkillers abruptly for at least 1 month and consider prophylaxis for the underlying headache", claims: ["NEP-HEAD-001", "NEP-HEAD-020"] },
    ],
    escalation: [
      { action: "Falling conscious level, new focal deficit or signs of herniation: senior and critical care help, neurosurgical opinion", claims: ["NEP-HEAD-020"] },
      { action: "Frequent or disabling migraine: consider propranolol, topiramate or amitriptyline, reviewed at 3 to 6 months; specialist options after 3 preventives fail", claims: ["NEP-HEAD-001", "NEP-HEAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Pain comes from the meninges, venous sinuses and large vessels, carried by the trigeminal and upper cervical nerves; the brain itself is insensitive." },
    { answer: "Either the pain pathway is sensitised without damage (primary headache) or a structure is irritated, stretched or inflamed (secondary headache)." },
    { answer: "Meningeal irritation gives neck stiffness and vomiting; raised pressure gives papilloedema and falling consciousness; arteritis threatens sight." },
    { answer: "Onset, pattern, triggers, associated features and examination (including fundi) separate the groups." },
    { answer: "Commonest: tension-type, migraine, medication overuse. Most dangerous: subarachnoid haemorrhage, meningitis, raised intracranial pressure, giant cell arteritis, venous sinus thrombosis, carbon monoxide poisoning." },
    { answer: "Thunderclap onset, fever with neck stiffness or rash, papilloedema or focal signs, new headache over 50, worse lying or on waking, immunosuppression, pregnancy." },
    { answer: "Exclude the dangerous causes first with targeted tests, treat time-critical causes (antibiotics, steroids) without waiting, then manage the primary headache." },
    { answer: "Red flags or an abnormal examination move the plan from reassurance to imaging and lumbar puncture; frequent painkiller use points to medication overuse." },
  ],
  twist: {
    change: "Instead, a 72-year-old man has had a new right-sided headache for three weeks, aches in his shoulders and pain in his jaw when he chews.",
    consequence: "This suggests giant cell arteritis: check ESR and CRP, start high-dose corticosteroid the same day and refer urgently, because delay risks permanent loss of vision.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a brain tumour causes a headache even though brain tissue has no pain receptors.",
      prompt: "What does a growing mass do to the structures that can feel pain?",
      keyPoints: ["Brain parenchyma is insensitive", "Meninges, sinuses and large vessels are pain-sensitive", "A mass raises intracranial pressure and distorts them", "Worse lying and with straining as pressure rises"],
      model: "Pain comes from the dura, venous sinuses and large vessels, supplied by the trigeminal and upper cervical nerves. A mass raises intracranial pressure and pulls on these structures, so the headache is worse when pressure rises further: lying flat overnight, coughing and straining.",
      rule: "The brain does not hurt; its coverings do.",
    },
    q2: {
      kind: "recognition",
      stem: "A 38-year-old man has a headache that reached maximum intensity within a minute during exercise. He is alert with a normal examination.",
      prompt: "What must be excluded and how?",
      keyPoints: ["Thunderclap onset", "Subarachnoid haemorrhage until proven otherwise", "Urgent CT head", "Lumbar puncture for xanthochromia if CT is normal"],
      model: "Subarachnoid haemorrhage must be excluded with an urgent CT head, followed by a lumbar puncture for xanthochromia if the CT is normal. A normal examination does not exclude a bleed.",
      answerLabel: "Exclude SAH: urgent CT head",
      rule: "Thunderclap means scan.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman has had headaches for five years: one-sided, throbbing, lasting a day, with nausea and sensitivity to light. She lies in a dark room. Examination is normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Migraine without aura", why: "Correct. Recurrent unilateral throbbing attacks with nausea and photophobia and a normal examination." },
        { text: "Tension-type headache", why: "Usually bilateral, pressing, without nausea and not worsened by activity.", errorType: "discrimination" },
        { text: "Cluster headache", why: "Attacks are short (under a few hours), orbital, with tearing and restlessness rather than lying still.", errorType: "discrimination" },
        { text: "Idiopathic intracranial hypertension", why: "Daily headache with papilloedema; examination would not be normal.", errorType: "reading" },
        { text: "Subarachnoid haemorrhage", why: "A single sudden severe headache, not years of similar attacks.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stereotyped recurrent attacks with a normal examination point to a primary headache; the features fit migraine.",
      rule: "Same headache, many times, normal exam: primary.",
    },
    q4: {
      kind: "management",
      stem: "A 19-year-old student has headache, fever, neck stiffness and a non-blanching rash. Blood pressure is 95/60 mmHg.",
      lead: "What is the most important immediate step?",
      options: [
        { text: "Intravenous antibiotics without delay", why: "Correct. Suspected meningococcal disease: treat at once after blood cultures if they do not delay treatment." },
        { text: "CT head before any treatment", why: "Imaging must not delay antibiotics.", errorType: "sequencing" },
        { text: "Lumbar puncture before antibiotics", why: "Delays treatment and may be unsafe in shock or with a rash.", errorType: "sequencing" },
        { text: "Oral antibiotics and review tomorrow", why: "This is a life-threatening emergency.", errorType: "application" },
        { text: "Triptan and antiemetic", why: "Treats migraine, not meningitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bacterial meningitis and septicaemia kill quickly; antibiotics come before tests.",
      rule: "Fever, neck, rash: antibiotics first.",
    },
    q5: {
      kind: "investigation",
      stem: "A 70-year-old woman has a new temporal headache, scalp tenderness and jaw pain on chewing. Vision is normal.",
      lead: "Which is the most useful first test?",
      options: [
        { text: "ESR and CRP", why: "Correct. Usually raised in giant cell arteritis; steroids are started the same day without waiting for biopsy." },
        { text: "Lumbar puncture", why: "Not indicated; no features of meningitis or SAH.", errorType: "application" },
        { text: "MRI brain with contrast", why: "Does not test for arteritis as a first step.", errorType: "knowledge" },
        { text: "Plain skull radiograph", why: "Has no role in headache assessment.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Does not address the threat to vision.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Inflammatory markers support the diagnosis; temporal artery biopsy or ultrasound confirms it.",
      rule: "Over 50, new headache: ESR and CRP.",
    },
  },
  levels: {
    "Meninges and vessels send pain via the trigeminal nerve": { beginner: "The brain's linings and vessels feel pain" },
    "Trigeminovascular activation (primary headache)": { beginner: "The pain pathway becomes over-sensitive" },
    "Recurrent stereotyped attacks, normal examination": { beginner: "The same headache keeps coming back" },
    "Blood or infection irritates the meninges": { beginner: "Blood or infection inflames the linings" },
    "Blood on CT, xanthochromia or inflammatory CSF": { beginner: "Scan or spinal fluid shows the cause" },
    "Raised intracranial pressure stretches pain-sensitive structures": { beginner: "Pressure in the skull rises" },
    "Papilloedema; headache worse lying and on waking": { beginner: "Swollen optic discs, morning headache" },
    "Inflamed cranial arteries in older adults": { beginner: "Scalp arteries become inflamed" },
    "Sudden permanent loss of vision": { beginner: "Blindness can follow" },
  },
  enquiry: {
    opening: "Migraine was once blamed on blood vessels widening. That idea has largely given way to a nerve-centred explanation.",
    questions: [
      {
        question: "Is migraine mainly a disorder of blood vessels or of the nervous system?",
        status: "established",
        answer: {
          beginner: "Most experts now think migraine starts in the brain's pain and sensory systems; changes in blood vessels follow rather than cause it.",
          student: "Aura is explained by cortical spreading depression, and pain by trigeminovascular activation with CGRP release and central sensitisation; vessel dilatation is neither necessary nor sufficient.",
          advanced: "The success of CGRP-targeted treatments supports a neural mechanism, but why the brainstem and hypothalamus switch into an attack, and how genetics shapes this in common migraine, remain unknown.",
        },
        discriminate: "If vasodilatation caused the pain, vasodilators should reliably provoke attacks in everyone, not mainly in people with migraine.",
        limits: "Much of the evidence comes from imaging and provocation studies in selected groups; the link from aura to pain is still debated.",
        claims: ["NEP-HEAD-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-HEAD-010", text: "Pain-sensitive intracranial structures and trigeminocervical convergence; trigeminovascular mechanism of migraine and cortical spreading depression; clinical features of migraine, tension-type and cluster headache; mechanisms and features of subarachnoid haemorrhage, meningitis, raised intracranial pressure and giant cell arteritis including CSF findings and ischaemic optic neuropathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-HEAD-001", text: "Red flag features in headache needing evaluation or referral; headache diary; no imaging solely for reassurance in primary headache; acute migraine and tension-type headache treatment; no opioids; abrupt withdrawal for medication overuse headache; migraine preventives and review.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.4, 1.3.3, 1.3.7, 1.3.8, 1.3.10, 1.3.16, 1.3.18, 1.3.27, 1.3.43, 1.3.45", review: "unreviewed" },
    { id: "NEP-HEAD-020", text: "Red flag screening in headache; urgent non-contrast CT for thunderclap headache with lumbar puncture for xanthochromia if CT is normal; immediate antibiotics in suspected bacterial meningitis without delay for imaging or lumbar puncture; ESR, CRP and same-day high-dose corticosteroid before biopsy in suspected giant cell arteritis with urgent ophthalmology review for visual symptoms; acute migraine treatment with analgesia or a triptan; withdrawal of overused medicines in medication overuse headache; referral and escalation criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
