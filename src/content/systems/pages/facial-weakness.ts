import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Facial weakness (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * Bell palsy has its own condition page.
 */
export const facialWeakness: TopicPage = {
  slug: "facial-weakness",
  vignette: {
    text:
      "A 38-year-old man woke this morning to find the left side of his face drooping. He cannot close his left eye fully, cannot raise his left eyebrow, and drinks dribble from the left side of his mouth. Sounds seem loud in his left ear. His speech is clear, his limbs are normal, and there is no rash in or around the ear.",
    question: "Is this an upper or lower motor neurone problem, what is the likely cause, and what should be done first?",
    reveal:
      "Weakness of the whole of one side of the face, including the forehead, is a lower motor neurone (LMN) facial nerve palsy. With no rash, ear disease, other neurological signs or systemic features, the likely cause is Bell's palsy. Start oral prednisolone if he presents within 72 hours of onset, protect the eye (lubricants and taping at night), and review; refer if atypical or not improving.",
  },
  summary: {
    beginner:
      "The facial nerve moves the muscles of the face. If the problem is in the brain, as in a stroke, the forehead usually still moves because it gets signals from both sides of the brain. If the nerve itself is damaged, the whole side of the face is weak, including the forehead.",
    student:
      "First decide upper motor neurone (UMN) or LMN. UMN facial weakness spares the forehead (bilateral cortical supply to the upper face) and usually comes with arm or speech signs: stroke until proven otherwise. LMN weakness involves the forehead. Causes: Bell's palsy (idiopathic, the commonest), Ramsay Hunt syndrome (varicella zoster: vesicles in the ear or palate, ear pain, worse prognosis), ear disease (acute otitis media, cholesteatoma), parotid tumour, trauma (temporal bone fracture), cerebellopontine angle tumour, Lyme disease, and diabetes. Bilateral facial weakness suggests Guillain-Barré syndrome, sarcoidosis, Lyme disease or a neuromuscular junction or muscle disorder such as myasthenia gravis.",
    advanced:
      "The site of an LMN lesion can be inferred from what else is lost: hyperacusis (nerve to stapedius), loss of taste on the anterior two-thirds of the tongue (chorda tympani) and reduced lacrimation (greater petrosal nerve) indicate a lesion at or proximal to those branches. Recovery in Bell's palsy is usually good, but aberrant regeneration can cause synkinesis and 'crocodile tears'.",
  },
  normal: {
    beginner: "Signals start in the brain, travel down to the brainstem, and then run along the facial nerve through the skull and the salivary gland to the face muscles.",
    student:
      "Corticobulbar fibres from the motor cortex reach the facial nucleus in the pons. The part of the nucleus supplying the upper face receives input from both hemispheres; the part supplying the lower face receives mainly contralateral input. The nerve passes through the internal auditory meatus and facial canal, gives off branches for lacrimation, stapedius and taste, exits at the stylomastoid foramen and divides in the parotid gland.",
    advanced: "The narrow labyrinthine segment of the facial canal is thought to be where swelling compresses the nerve in Bell's palsy.",
  },
  keyPoints: [
    "Forehead spared: UMN (stroke until proven otherwise). Forehead involved: LMN.",
    "Bell's palsy: oral prednisolone within 72 hours of onset, and eye protection.",
    "Vesicles in the ear or on the palate with ear pain: Ramsay Hunt syndrome; add an antiviral.",
    "Examine the ear and parotid in every LMN palsy.",
    "Bilateral facial weakness is not Bell's palsy: think Guillain-Barré, sarcoidosis, Lyme disease, myasthenia.",
  ],
  mechanism: [
    {
      id: "pathway",
      kind: "trigger",
      label: "Cortex, pons and facial nerve drive the facial muscles",
      why: {
        beginner: "Messages from the brain travel down one nerve on each side to move the face.",
        student: "Bilateral cortical input to the upper facial nucleus means the site of the lesion changes whether the forehead is involved.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "umn",
      kind: "process",
      label: "UMN lesion: lower face weak, forehead spared",
      from: [{ id: "pathway", verb: "if damaged above the pons gives", type: "causes" }],
      predict: "A stroke in the left motor cortex weakens the right face. Will the right forehead still wrinkle?",
      why: {
        beginner: "In a stroke the forehead still moves because the other side of the brain still supplies it.",
        student: "Stroke, tumour, multiple sclerosis. Usually with arm weakness, dysarthria or dysphasia on the same side as the facial weakness.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "bell",
      kind: "process",
      label: "Idiopathic swelling of the nerve: Bell's palsy",
      from: [{ id: "pathway", verb: "is compressed in the facial canal in", type: "causes" }],
      why: {
        beginner: "The nerve swells for an unknown reason, possibly a virus, and stops working for a while.",
        student: "Acute unilateral LMN palsy developing over hours to a few days, sometimes with ear or mastoid ache, hyperacusis and altered taste. More common in pregnancy and diabetes. A diagnosis of exclusion.",
      },
      uncertain: true,
      claims: ["NEP-FACE-010"],
    },
    {
      id: "hunt",
      kind: "process",
      label: "Varicella zoster reactivation: Ramsay Hunt syndrome",
      from: [{ id: "pathway", verb: "is inflamed at the geniculate ganglion in", type: "causes" }],
      why: {
        beginner: "The chickenpox virus wakes up in the nerve, causing a painful rash in the ear and facial weakness.",
        student: "Severe ear pain, vesicles in the external ear canal, pinna or palate, sometimes vertigo and hearing loss. Recovery is less complete than in Bell's palsy.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "secondary",
      kind: "process",
      label: "Secondary LMN causes: ear, parotid, trauma, tumour",
      from: [{ id: "pathway", verb: "is damaged along its course by", type: "causes" }],
      why: {
        beginner: "Ear infections, growths in the salivary gland, head injuries and tumours can damage the nerve.",
        student: "Acute otitis media or cholesteatoma, parotid malignancy (often gradual and may affect only some branches), temporal bone fracture, cerebellopontine angle tumour (with hearing loss), Lyme disease.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "bilateral",
      kind: "process",
      label: "Bilateral weakness: neuropathy, sarcoid, neuromuscular junction",
      from: [{ id: "pathway", verb: "is affected on both sides in", type: "causes" }],
      why: {
        beginner: "Weakness on both sides of the face points to a body-wide nerve or muscle problem.",
        student: "Guillain-Barré syndrome, sarcoidosis, Lyme disease, HIV, myasthenia gravis (fatigable, with ptosis and diplopia), myopathies.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "forehead",
      kind: "sign",
      label: "Forehead sparing, ear and parotid examination separate the causes",
      from: [
        { id: "umn", verb: "shows", type: "reveals" },
        { id: "hunt", verb: "shows vesicles on", type: "reveals" },
        { id: "secondary", verb: "shows ear or parotid findings on", type: "reveals" },
      ],
      why: {
        beginner: "Whether the forehead moves, and what the ear and cheek look like, tell the causes apart.",
        student: "Ask the patient to raise the eyebrows and screw the eyes shut. Examine the ear canal and drum, palate, parotid, other cranial nerves and limbs.",
      },
      claims: ["NEP-FACE-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Glucose, blood pressure, imaging when atypical",
      from: [{ id: "forehead", verb: "decides the need for", type: "reveals" }],
      why: {
        beginner: "Most people with Bell's palsy need few tests; unusual features need scans or blood tests.",
        student: "Check blood pressure and glucose. CT or MRI for UMN signs, other cranial nerve signs, gradual progression or no recovery; Lyme serology if exposure; audiometry if hearing is affected.",
      },
      claims: ["NEP-FACE-020"],
    },
    {
      id: "eye",
      kind: "complication",
      label: "Corneal exposure, ulceration and incomplete recovery",
      from: [
        { id: "bell", verb: "with poor eye closure causes", type: "risk" },
        { id: "hunt", verb: "more often leaves", type: "risk" },
      ],
      why: {
        beginner: "An eye that cannot close can dry out and be damaged; some people do not fully recover movement.",
        student: "Incomplete closure and reduced tear production expose the cornea to drying and ulceration. Aberrant regeneration causes synkinesis.",
      },
      claims: ["NEP-FACE-010"],
    },
  ],
  mindMap: [
    { label: "UMN", items: ["Stroke", "Tumour", "Multiple sclerosis"] },
    { label: "LMN unilateral", items: ["Bell's palsy", "Ramsay Hunt syndrome", "Otitis media or cholesteatoma", "Parotid tumour", "Temporal bone fracture", "Cerebellopontine angle tumour", "Lyme disease"] },
    { label: "Bilateral", items: ["Guillain-Barré syndrome", "Sarcoidosis", "Lyme disease", "Myasthenia gravis", "Myopathy"] },
    { label: "Red flags", items: ["Forehead sparing with limb or speech signs", "Other cranial nerve signs", "Gradual onset or no recovery", "Parotid mass", "Bilateral weakness"] },
    { label: "Key tests", items: ["Forehead movement", "Otoscopy and palate", "Parotid examination", "Blood pressure and glucose", "Imaging if atypical"] },
  ],
  presentation: {
    symptoms: [
      { text: "Speed of onset: sudden (stroke), hours to days (Bell's palsy), gradual over weeks (tumour)", node: "pathway" },
      { text: "Arm or leg weakness, speech or swallowing difficulty", node: "umn", presents: ["limb-weakness", "speech-and-language-problems"] },
      { text: "Ear pain, rash or hearing loss", node: "hunt", presents: ["painful-ear", "hearing-loss"] },
      { text: "Sounds too loud, altered taste, dry eye", node: "bell" },
      { text: "Weakness spreading up from the legs, or double vision that worsens through the day", node: "bilateral", presents: ["neuromuscular-weakness", "diplopia", "ptosis"] },
    ],
    signs: [
      { text: "Forehead spared on the weak side", node: "umn" },
      { text: "Whole half of face weak, cannot close the eye, eye rolls up on attempted closure (Bell's phenomenon)", node: "bell" },
      { text: "Vesicles in the ear canal, pinna or palate", node: "hunt", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Discharging ear, abnormal drum or parotid mass", node: "secondary", presents: ["neck-lump"] },
    ],
    labs: [
      { text: "Raised glucose or abnormal findings on imaging in atypical cases", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination: forehead, eye closure, ear, palate, parotid, other cranial nerves and limbs",
        shows: {
          beginner: "A careful look at the face, ear and nerves shows the type and usual cause.",
          student: "UMN versus LMN; vesicles, ear disease or parotid mass; other neurological signs. Bell's palsy is diagnosed when examination finds nothing else.",
        },
        node: "forehead",
        claims: ["NEP-FACE-001", "NEP-FACE-020"],
      },
      { test: "Blood pressure and blood glucose", shows: "Hypertension and diabetes.", node: "tests", claims: ["NEP-FACE-020"] },
    ],
    confirmatory: [
      { test: "Urgent brain imaging if UMN pattern or other neurological signs (stroke pathway)", shows: "Infarct or haemorrhage, tumour.", node: "umn", claims: ["NEP-FACE-002", "NEP-FACE-020"] },
    ],
    definitive: [
      { test: "MRI of the facial nerve course, audiometry or parotid imaging for atypical, progressive or non-recovering palsy", shows: "Tumour, cholesteatoma or other structural cause.", node: "secondary", claims: ["NEP-FACE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "UMN facial weakness with limb or speech signs: treat as acute stroke (emergency referral to stroke service)", claims: ["NEP-FACE-002", "NEP-FACE-020"] },
      { action: "Eye protection for incomplete closure: lubricating drops by day, ointment and taping the eyelid closed at night, sunglasses", claims: ["NEP-FACE-020"] },
    ],
    firstLine: [
      { action: "Bell's palsy presenting within 72 hours: a short course of oral prednisolone", claims: ["NEP-FACE-001", "NEP-FACE-020"] },
      { action: "Ramsay Hunt syndrome: oral antiviral and corticosteroid, analgesia; ENT input", claims: ["NEP-FACE-020"] },
    ],
    definitive: [
      { action: "Treat secondary causes: otitis media or cholesteatoma (ENT), parotid tumour (head and neck team), Lyme disease (antibiotics)", claims: ["NEP-FACE-020"] },
    ],
    escalation: [
      { action: "Urgent referral if eye pain, redness or visual change (corneal damage); ENT or neurology referral if atypical, bilateral, recurrent, or no improvement after about three weeks", claims: ["NEP-FACE-001", "NEP-FACE-020"] },
    ],
  },
  reasoning: [
    { answer: "Corticobulbar fibres drive the facial nucleus, the upper face with input from both hemispheres; the facial nerve carries the output to the face." },
    { answer: "A lesion above the nucleus spares the forehead; a lesion of the nucleus or nerve weakens the whole side." },
    { answer: "Facial asymmetry, poor eye closure with corneal risk, drooling, hyperacusis, altered taste, and distress." },
    { answer: "Facial droop noticed on waking or over hours; the forehead and associated signs define the type." },
    { answer: "Most likely: Bell's palsy, stroke, Ramsay Hunt syndrome. Most dangerous: stroke, parotid or skull base tumour, cholesteatoma, Guillain-Barré syndrome." },
    { answer: "Forehead sparing with limb or speech signs, other cranial nerve palsies, bilateral weakness, gradual onset, parotid mass, no recovery." },
    { answer: "Exclude stroke, protect the eye, give prednisolone early for Bell's palsy, add an antiviral for Ramsay Hunt, treat secondary causes." },
    { answer: "Atypical features or no improvement turn a diagnosis of exclusion into a search for a structural cause." },
  ],
  twist: {
    change: "The same man's forehead wrinkles normally on both sides, and his left hand has become clumsy and his speech slurred over the last hour.",
    consequence: "Forehead sparing with arm and speech involvement is an UMN pattern: acute stroke. Call the stroke team now; steroids for Bell's palsy would be the wrong treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a stroke causing right-sided facial weakness usually spares the right forehead, while Bell's palsy does not.",
      prompt: "Which part of the facial nucleus gets input from both hemispheres?",
      keyPoints: ["Upper facial nucleus receives input from both motor cortices", "Lower facial nucleus receives mainly contralateral input", "A cortical lesion leaves the other hemisphere supplying the forehead", "A nerve lesion cuts all output on that side, including the forehead"],
      model: "The part of the facial nucleus supplying the forehead receives input from both hemispheres, so one damaged cortex leaves the forehead supplied by the other. The lower face depends mainly on the opposite cortex and becomes weak. In Bell's palsy the nerve itself is damaged after the nucleus, so every muscle on that side, including the forehead, is weak.",
      rule: "Forehead spared: think brain. Forehead weak: think nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old has sudden right facial droop with a wrinkling forehead, a weak right arm and difficulty finding words.",
      prompt: "What is the diagnosis and what should be done?",
      keyPoints: ["Sudden onset", "Forehead sparing (UMN)", "Arm weakness and dysphasia", "Acute stroke: emergency stroke pathway"],
      model: "Acute stroke (left hemisphere). Call an emergency ambulance or the stroke team immediately; time matters for reperfusion treatment.",
      answerLabel: "Acute stroke",
      rule: "Face, arm, speech: time to call.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old has severe left ear pain for two days, then left facial weakness involving the forehead. There are vesicles in the left ear canal, and he feels the room spinning.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Ramsay Hunt syndrome", why: "Correct. LMN palsy with ear pain and vesicles: varicella zoster at the geniculate ganglion." },
        { text: "Bell's palsy", why: "Vesicles and severe pain point to a specific cause; Bell's is a diagnosis of exclusion.", errorType: "discrimination" },
        { text: "Stroke", why: "The forehead is involved, so this is LMN.", errorType: "mechanism" },
        { text: "Parotid tumour", why: "Usually gradual, without vesicles.", errorType: "reading" },
        { text: "Myasthenia gravis", why: "Fatigable, often bilateral, no rash.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Look in the ear: vesicles change the diagnosis, the treatment (add an antiviral) and the prognosis.",
      rule: "Always look in the ear.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old has had slowly increasing weakness of the lower branches of the right facial nerve over three months, and a firm swelling in front of the right ear.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral for imaging of the parotid and specialist assessment", why: "Correct. A gradual palsy with a parotid mass suggests malignancy." },
        { text: "Prednisolone for Bell's palsy", why: "Gradual onset and a mass are not Bell's palsy.", errorType: "discrimination" },
        { text: "Reassure and review in six months", why: "Delays diagnosis of a possible cancer.", errorType: "threshold" },
        { text: "Lyme serology alone", why: "Does not address the mass.", errorType: "application" },
        { text: "EEG", why: "Irrelevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bell's palsy is sudden and complete within days; gradual or partial palsy, or a mass, needs imaging.",
      rule: "Slow facial palsy is a tumour until proven otherwise.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old presents 24 hours after the onset of a typical left Bell's palsy. She cannot close her left eye.",
      lead: "Which management is most appropriate?",
      options: [
        { text: "Oral prednisolone and eye protection", why: "Correct. Steroids within 72 hours improve recovery; the eye needs protecting." },
        { text: "Eye protection alone", why: "Misses the benefit of early steroids.", errorType: "knowledge" },
        { text: "Antiviral alone", why: "Antivirals alone are not effective in Bell's palsy.", errorType: "knowledge" },
        { text: "Urgent CT head", why: "Not needed in a typical LMN palsy with a normal examination.", errorType: "application" },
        { text: "Wait one week to see if it settles, then start steroids", why: "The benefit is in early treatment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Prednisolone within 72 hours, eye care, and review; refer if atypical or not improving.",
      rule: "Bell's within 72 hours: steroids and protect the eye.",
    },
  },
  levels: {
    "Cortex, pons and facial nerve drive the facial muscles": { beginner: "Brain and nerve move the face" },
    "UMN lesion: lower face weak, forehead spared": { beginner: "Brain problem: forehead still moves" },
    "Idiopathic swelling of the nerve: Bell's palsy": { beginner: "The nerve swells for unknown reasons" },
    "Varicella zoster reactivation: Ramsay Hunt syndrome": { beginner: "Shingles virus in the ear nerve" },
    "Secondary LMN causes: ear, parotid, trauma, tumour": { beginner: "Ear, gland, injury or growth" },
    "Bilateral weakness: neuropathy, sarcoid, neuromuscular junction": { beginner: "Both sides weak: a body-wide problem" },
    "Forehead sparing, ear and parotid examination separate the causes": { beginner: "Forehead and ear checks tell the cause" },
    "Glucose, blood pressure, imaging when atypical": { beginner: "Few tests unless unusual" },
    "Corneal exposure, ulceration and incomplete recovery": { beginner: "Eye damage or lasting weakness" },
  },
  enquiry: {
    opening: "Bell's palsy is named after a surgeon who described it two centuries ago, yet its cause is still not settled.",
    questions: [
      {
        question: "What causes the facial nerve to swell in Bell's palsy?",
        status: "debated",
        answer: {
          beginner: "Many think a virus that lives quietly in the nerve wakes up and inflames it, but this has not been proven.",
          student: "Reactivation of herpes simplex virus in the geniculate ganglion is the leading hypothesis, supported by inflammation of the nerve on imaging and the benefit of steroids. Antivirals alone do not help, which weakens a simple viral model.",
          advanced: "Viral DNA has been detected in some studies but not consistently, and ischaemic and immune mechanisms are also proposed. Whether adding an antiviral to steroids helps severe cases remains debated.",
        },
        discriminate: "Consistent detection of viral replication at onset, and benefit of early antivirals in severe cases in well-powered trials, would support the viral hypothesis.",
        limits: "The nerve cannot be sampled during the illness in living patients.",
        claims: ["NEP-FACE-010"],
      },
    ],
  },
  sources: [S.ng128, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-FACE-010", text: "Corticobulbar supply and bilateral innervation of the upper face; UMN versus LMN facial weakness; course and branches of the facial nerve; features of Bell's palsy, Ramsay Hunt syndrome, ear and parotid causes, trauma, cerebellopontine angle tumour and bilateral causes; corneal exposure and synkinesis; hypotheses on the cause of Bell's palsy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-FACE-001", text: "NICE NG127: do not routinely refer adults with an uncomplicated episode of Bell's palsy (unilateral lower motor neurone weakness of the whole face including eye closure) without evidence of another cause such as middle ear disease; advise on eye care and explain that recovery rates vary and maximum recovery can take several months; consider referral if aberrant reinnervation develops (for example gustatory sweating or jaw-winking).", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.11 to 1.7.13", review: "unreviewed" },
    { id: "NEP-FACE-002", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "NEP-FACE-020", text: "Assessment and management of facial weakness: examination of forehead, ear, palate, parotid, cranial nerves and limbs; blood pressure and glucose; imaging for UMN, atypical or non-recovering palsy; stroke pathway for UMN weakness; eye protection; oral prednisolone within 72 hours for Bell's palsy; antiviral with steroid for Ramsay Hunt syndrome; treatment of secondary causes; referral for eye symptoms, atypical features or no improvement after about three weeks. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
