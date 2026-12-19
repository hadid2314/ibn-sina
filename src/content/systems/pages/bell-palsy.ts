import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bell palsy (idiopathic lower motor neurone facial nerve palsy). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const bellPalsy: TopicPage = {
  slug: "bell-palsy",
  vignette: {
    text:
      "A 34-year-old teacher woke with an ache behind her right ear. By the evening her partner noticed that the right side of her mouth drooped, and the next morning she could not close her right eye or wrinkle the right side of her forehead. Sounds seem uncomfortably loud on that side and food tastes odd. Her speech content is normal, her limbs are strong and there is no rash in or around the ear.",
    question: "Why does the fact that she cannot wrinkle her forehead make a stroke unlikely?",
    reveal:
      "Bell palsy. The whole of one side of the face is weak, including the forehead, which places the fault in the facial nerve itself rather than in the brain. The nerve swells inside a narrow bony canal and stops conducting. A short course of prednisolone started within 72 hours improves the chance of full recovery, and the eye must be protected until it can close.",
  },
  summary: {
    beginner:
      "Bell palsy is a sudden weakness of one side of the face. The nerve that moves the face becomes swollen where it passes through a tight tunnel in the skull bone. One side of the face droops, the eye will not close and the forehead will not wrinkle. Most people recover fully over weeks to months. Steroid tablets started early help, and the eye needs drops and taping at night so it does not dry out.",
    student:
      "Bell palsy is an acute, unilateral, idiopathic lower motor neurone (LMN) palsy of the facial nerve (cranial nerve VII), reaching its worst within about 72 hours. All facial muscles on one side are weak, including the forehead. Associated features: postauricular pain, hyperacusis, altered taste and a dry or watering eye. It is a diagnosis of exclusion: look for forehead sparing (upper motor neurone lesion, for example stroke), vesicles in the ear or palate (Ramsay Hunt syndrome), parotid mass, middle ear disease, bilateral weakness and other neurological signs. Treatment: prednisolone if presenting within 72 hours of onset, and eye protection (lubricants, ointment and taping at night). Most recover fully; arrange review and refer if there is no improvement after about three weeks.",
    advanced:
      "Reactivation of herpes simplex virus in the geniculate ganglion is the leading hypothesis but is unproven, and adding antivirals to corticosteroids has shown little or no convincing benefit. Severity at onset predicts outcome: an incomplete palsy almost always recovers, whereas complete palsy with axonal degeneration recovers slowly and may leave synkinesis from misdirected regrowth. Bell palsy is commoner in pregnancy and diabetes.",
  },
  normal: {
    beginner:
      "One facial nerve on each side leaves the brainstem, runs through a narrow bony tunnel near the ear and fans out across the face to move the muscles of expression. It also carries taste from the front of the tongue and controls tears.",
    student:
      "The facial nerve supplies the muscles of facial expression, stapedius, taste to the anterior two-thirds of the tongue (chorda tympani) and parasympathetic fibres to the lacrimal, submandibular and sublingual glands. The part of the facial nucleus supplying the upper face receives input from both cerebral hemispheres; the lower face receives input mainly from the opposite hemisphere.",
    advanced:
      "The labyrinthine segment of the facial canal is its narrowest point, so modest oedema there can compress the nerve and its blood supply. The site of a lesion can be inferred from which branches (greater petrosal, nerve to stapedius, chorda tympani) are affected.",
  },
  keyPoints: [
    "Forehead weak: lower motor neurone lesion. Forehead spared: think stroke.",
    "Onset over hours to 3 days; slower progression suggests a tumour.",
    "Prednisolone if within 72 hours of onset.",
    "Protect the eye: lubricating drops by day, ointment and taping at night.",
    "Look in the ear and mouth for vesicles (Ramsay Hunt syndrome) and feel the parotid.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Presumed viral reactivation in the facial nerve",
      uncertain: true,
      why: {
        beginner: "The cause is not certain. A dormant cold sore virus waking up in the nerve is the main suspect.",
        student: "Herpes simplex virus type 1 reactivation in the geniculate ganglion is the leading hypothesis; the condition remains idiopathic by definition. Pregnancy and diabetes increase risk.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Inflammation and swelling of the nerve in the facial canal",
      from: [{ id: "trigger", verb: "provokes", type: "causes" }],
      why: {
        beginner: "The nerve swells, but the bony tunnel around it cannot stretch.",
        student: "Oedema within the rigid facial canal, narrowest in its labyrinthine segment, raises pressure on the nerve and its vasa nervorum.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Compression and ischaemia block conduction",
      from: [{ id: "oedema", verb: "compresses the nerve, causing", type: "causes" }],
      predict: "The nerve is damaged after it has left the brainstem. Which parts of that side of the face will be weak?",
      why: {
        beginner: "A squeezed nerve cannot pass messages, so the muscles it supplies stop working.",
        student: "Mild cases are a conduction block (neurapraxia) that recovers within weeks. Severe compression causes axonal degeneration, with slower and less complete recovery.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "weak",
      kind: "sign",
      label: "Weakness of the whole of one side of the face, including the forehead",
      from: [{ id: "block", verb: "paralyses all branches, seen as", type: "causes" }],
      why: {
        beginner: "Every face muscle on that side is weak: the brow will not lift, the eye will not shut and the mouth droops.",
        student: "A lesion of the nerve is the final common pathway for upper and lower face. In an upper motor neurone lesion the forehead is spared because the upper facial nucleus has bilateral cortical input.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "branches",
      kind: "symptom",
      label: "Ear pain, loud sounds, altered taste, dry or watering eye",
      from: [{ id: "block", verb: "also affects the non-motor branches, causing", type: "causes" }],
      why: "Postauricular pain often precedes the weakness. Loss of stapedius causes hyperacusis; chorda tympani involvement alters taste; reduced lacrimation or poor tear drainage from a lax lower lid causes dryness or watering.",
      claims: ["PNS-BP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Clinical diagnosis: routine tests are normal",
      from: [{ id: "weak", verb: "with no other findings supports", type: "reveals" }],
      why: {
        beginner: "No blood test or scan proves it. The diagnosis rests on the pattern and on finding nothing else wrong.",
        student: "No test is needed in a typical case. Imaging and serology (for example for Lyme disease) are for atypical features. Neurophysiology in a complete palsy can show the degree of axonal loss.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "eye",
      kind: "complication",
      label: "Exposure keratopathy and corneal ulcer",
      from: [{ id: "weak", verb: "leaves the eye open, risking", type: "risk" }],
      why: {
        beginner: "An eye that cannot blink or close dries out and can be scratched or ulcerated.",
        student: "Lagophthalmos with reduced tear film and loss of the blink exposes the cornea, especially during sleep. A red, painful eye or reduced vision needs urgent ophthalmology review.",
      },
      claims: ["PNS-BP-010"],
    },
    {
      id: "regrowth",
      kind: "complication",
      label: "Incomplete recovery with synkinesis",
      from: [{ id: "block", verb: "if axons degenerate leads to", type: "risk" }],
      why: "Regrowing axons may reach the wrong muscle or gland: the eye closes when the person smiles, or tears flow during eating (crocodile tears). Residual weakness and contracture can also persist.",
      claims: ["PNS-BP-010"],
    },
  ],
  mindMap: [
    { label: "Features", items: ["Unilateral facial droop", "Cannot close the eye", "Forehead involved", "Postauricular pain", "Hyperacusis", "Altered taste"] },
    { label: "Other LMN causes", items: ["Ramsay Hunt syndrome", "Lyme disease", "Otitis media or cholesteatoma", "Parotid tumour", "Cerebellopontine angle tumour", "Sarcoidosis", "Guillain-Barré syndrome", "Trauma"] },
    { label: "UMN causes", items: ["Stroke", "Brain tumour", "Multiple sclerosis"] },
    { label: "Treatment", items: ["Prednisolone within 72 hours", "Lubricating eye drops", "Eye ointment and taping at night", "Review for recovery"] },
    { label: "Poorer outlook", items: ["Complete palsy", "Older age", "No recovery by three weeks", "Severe pain"] },
  ],
  presentation: {
    symptoms: [
      { text: "Drooping of one side of the face coming on over hours to three days", node: "weak", presents: ["facial-weakness"], claims: ["PNS-BP-010"] },
      { text: "Ache behind the ear, often before the weakness", node: "branches", presents: ["painful-ear"] },
      { text: "Sounds uncomfortably loud on the affected side", node: "branches" },
      { text: "Altered taste, drooling, food collecting in the cheek", node: "branches" },
      { text: "Dry, gritty or watering eye", node: "eye", presents: ["eye-pain-discomfort"] },
    ],
    signs: [
      { text: "Cannot raise the eyebrow, close the eye, puff the cheek or show the teeth on one side", node: "weak" },
      { text: "Bell phenomenon: the eye rolls up on attempted closure", node: "weak" },
      { text: "No vesicles in the ear canal, pinna or palate, normal eardrum and no parotid mass", node: "tests" },
      { text: "No limb weakness, speech disturbance or other cranial nerve signs", node: "tests" },
    ],
    labs: [
      { text: "No routine blood tests or imaging needed in a typical case", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of the face (including the forehead), ear, mouth, parotid, other cranial nerves and limbs",
        shows: {
          beginner: "Whether the whole side of the face is weak and whether anything else is wrong.",
          student: "LMN pattern with no vesicles, mass, middle ear disease or other neurological signs makes Bell palsy the working diagnosis.",
        },
        node: "weak",
        claims: ["PNS-BP-020"],
      },
      { test: "Eye assessment: closure, redness, pain and visual acuity", shows: "Whether the cornea is exposed or already damaged.", node: "eye", claims: ["PNS-BP-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests for atypical features: Lyme serology after tick exposure or in endemic areas, glucose or HbA1c, blood pressure in children", shows: "An alternative cause of an LMN facial palsy.", node: "tests", claims: ["PNS-BP-020"] },
    ],
    definitive: [
      { test: "MRI of the brain, internal acoustic meatus and parotid for slow progression, recurrence, other cranial nerve signs or no recovery", shows: "A tumour or other structural lesion along the course of the nerve.", node: "tests", claims: ["PNS-BP-020"] },
      { test: "Neurophysiology in specialist care for a complete palsy that is not recovering", shows: "The extent of axonal degeneration, which guides prognosis.", node: "block", claims: ["PNS-BP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Forehead-sparing weakness or any limb, speech or visual symptoms: manage as a suspected stroke with emergency assessment", claims: ["PNS-BP-020"] },
      { action: "Start eye protection at once: lubricating drops by day, ointment and taping the lid closed at night", claims: ["PNS-BP-001", "PNS-BP-020"] },
    ],
    firstLine: [
      { action: "Oral prednisolone for people presenting within 72 hours of onset", claims: ["PNS-BP-020"] },
      { action: "Explain the likely good recovery, advise on eye care and oral hygiene, and arrange review", claims: ["PNS-BP-001", "PNS-BP-020"] },
    ],
    definitive: [
      { action: "Antiviral treatment alone is not used; vesicles suggest Ramsay Hunt syndrome, which is treated with an antiviral and a corticosteroid", claims: ["PNS-BP-020"] },
      { action: "Refer urgently to ophthalmology if the cornea remains exposed, or the eye is red or painful or vision falls", claims: ["PNS-BP-020"] },
    ],
    escalation: [
      { action: "No improvement after about three weeks, diagnostic doubt or recurrence: refer urgently to ENT or neurology", claims: ["PNS-BP-001", "PNS-BP-020"] },
      { action: "Residual weakness or synkinesis after several months: facial physiotherapy, botulinum toxin or plastic surgery referral", claims: ["PNS-BP-020"] },
    ],
  },
  reasoning: [
    { answer: "The facial nerve moves all the muscles of expression on one side and carries taste, tear and stapedius fibres." },
    { answer: "The nerve becomes inflamed and swollen within its narrow bony canal, probably after viral reactivation." },
    { answer: "Conduction fails in every branch, so the whole side of the face is weak and the eye cannot close." },
    { answer: "Rapid-onset unilateral facial droop including the forehead, with ear ache, hyperacusis and altered taste." },
    { answer: "Stroke, Ramsay Hunt syndrome, Lyme disease, middle ear disease, parotid or cerebellopontine angle tumour, sarcoidosis, Guillain-Barré syndrome." },
    { answer: "Forehead sparing, other neurological signs, vesicles, a mass, bilateral weakness, gradual progression, or a red painful eye." },
    { answer: "Reduce nerve swelling early with prednisolone and protect the cornea while waiting for the nerve to recover." },
    { answer: "Presentation after 72 hours removes the steroid benefit; atypical features or failure to improve by three weeks prompt imaging and referral." },
  ],
  twist: {
    change: "The same woman has, in addition, small blisters in her ear canal, severe ear pain and vertigo.",
    consequence: "This is Ramsay Hunt syndrome (varicella zoster reactivation in the geniculate ganglion), not Bell palsy. It needs an antiviral with a corticosteroid, carries a poorer prognosis for facial recovery and may involve hearing and balance.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a stroke affecting the motor cortex spares the forehead but Bell palsy does not.",
      prompt: "Think about the cortical supply of the upper and lower parts of the facial nucleus.",
      keyPoints: ["Upper face part of the facial nucleus has bilateral cortical input", "Lower face part has mainly contralateral input", "A unilateral cortical lesion leaves the forehead working", "A nerve lesion interrupts the final common pathway to all muscles"],
      model: "The neurones supplying the upper face receive corticobulbar fibres from both hemispheres, so one-sided cortical damage leaves forehead movement intact and weakens only the lower face. The facial nerve carries the fibres for all the muscles on that side, so a lesion of the nerve weakens forehead, eye and mouth together.",
      rule: "Forehead spared: above the nucleus. Forehead weak: nucleus or nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has had a right facial droop for one day. He cannot wrinkle his right forehead or close his right eye. The ear and parotid are normal and there are no other neurological signs.",
      prompt: "What is the diagnosis and what two treatments does he need today?",
      keyPoints: ["LMN facial palsy with no other cause found", "Bell palsy", "Prednisolone within 72 hours", "Eye lubrication and night-time taping"],
      model: "Bell palsy. He is within 72 hours, so start oral prednisolone, and protect the eye with lubricating drops, ointment and taping at night.",
      answerLabel: "Bell palsy",
      rule: "Steroid for the nerve, cover for the eye.",
    },
    q3: {
      kind: "management",
      stem: "A 29-year-old woman presents 36 hours after the onset of a complete left lower motor neurone facial palsy. Examination of the ear, mouth and parotid is normal.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Oral prednisolone", why: "Correct. Corticosteroids started within 72 hours improve the chance of complete recovery." },
        { text: "Oral aciclovir alone", why: "Antivirals alone are not effective for Bell palsy.", errorType: "knowledge" },
        { text: "Urgent thrombolysis", why: "The forehead is involved, so this is not a stroke pattern.", errorType: "discrimination" },
        { text: "Oral amoxicillin", why: "There is no bacterial ear infection.", errorType: "application" },
        { text: "Reassurance only, review in three weeks", why: "Misses the window in which a steroid helps and leaves the eye unprotected.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Within 72 hours, prednisolone is the treatment with evidence of benefit. Eye care is given alongside.",
      rule: "Within 72 hours: prednisolone.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 68-year-old man with atrial fibrillation develops sudden drooping of the left side of his mouth. He can raise both eyebrows equally and close both eyes.",
      lead: "What is the most likely site of the lesion?",
      options: [
        { text: "Right cerebral hemisphere", why: "Correct. Forehead sparing indicates an upper motor neurone lesion, contralateral to the weakness." },
        { text: "Left facial nerve in the facial canal", why: "A nerve lesion would weaken the forehead and eye closure.", errorType: "discrimination" },
        { text: "Left parotid gland", why: "A parotid lesion affects the nerve branches, giving an LMN pattern.", errorType: "mechanism" },
        { text: "Left geniculate ganglion", why: "This gives an LMN palsy, often with vesicles.", errorType: "discrimination" },
        { text: "Left cerebral hemisphere", why: "Corticobulbar fibres cross, so the lesion is on the opposite side.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Sudden lower facial weakness with a preserved forehead in a man with atrial fibrillation is a stroke until proven otherwise.",
      rule: "Spared forehead is a brain problem.",
    },
    q5: {
      kind: "management",
      stem: "A woman with Bell palsy diagnosed five days ago returns with a red, painful eye on the affected side and blurred vision.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent same-day ophthalmology assessment", why: "Correct. These features suggest exposure keratopathy or corneal ulceration." },
        { text: "Increase the dose of prednisolone", why: "Does not treat corneal damage.", errorType: "application" },
        { text: "Chloramphenicol drops and review in a week", why: "Delays assessment of a sight-threatening complication.", errorType: "sequencing" },
        { text: "Reassure that redness is expected", why: "Pain and reduced vision are red flags.", errorType: "knowledge" },
        { text: "MRI of the brain", why: "The problem is the exposed cornea, not the diagnosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "An eye that cannot close is at risk; pain, redness or visual loss need urgent specialist review.",
      rule: "Red, painful or blurred: ophthalmology today.",
      safetyCritical: true,
    },
  },
  levels: {
    "Presumed viral reactivation in the facial nerve": { beginner: "Probably a dormant virus waking up" },
    "Inflammation and swelling of the nerve in the facial canal": { beginner: "The face nerve swells in its bony tunnel" },
    "Compression and ischaemia block conduction": { beginner: "The squeezed nerve stops carrying signals" },
    "Weakness of the whole of one side of the face, including the forehead": { beginner: "One whole side of the face is weak" },
    "Ear pain, loud sounds, altered taste, dry or watering eye": { beginner: "Ear ache, loud sounds, odd taste, eye trouble" },
    "Clinical diagnosis: routine tests are normal": { beginner: "Diagnosed from the pattern, not from a test" },
    "Exposure keratopathy and corneal ulcer": { beginner: "The open eye dries and can be damaged" },
    "Incomplete recovery with synkinesis": { beginner: "Nerves can regrow to the wrong muscles" },
  },
  enquiry: {
    opening: "The condition is named idiopathic, yet most textbooks blame a virus. If a virus were the whole story, antiviral medicines should help more than they do.",
    questions: [
      {
        question: "If herpes simplex virus causes Bell palsy, why do antivirals add so little to corticosteroids?",
        status: "debated",
        answer: {
          beginner: "The harm seems to come from the swelling that squeezes the nerve rather than from the virus itself, so calming the swelling matters more than attacking the virus.",
          student: "Viral reactivation in the geniculate ganglion is a hypothesis supported by indirect evidence. The damage is thought to be compressive and ischaemic, which corticosteroids address. Antivirals alone do not help, and any added benefit in combination is small and uncertain.",
          advanced: "Possible explanations include that viral replication is over by the time weakness appears, that the virus is only one of several triggers of a common inflammatory pathway, or that the viral hypothesis is wrong in many cases. Whether antivirals help the subgroup with complete palsy remains unsettled.",
        },
        discriminate: "Trials stratified by severity and by time from onset, with a reliable marker of viral reactivation, would show whether any subgroup benefits.",
        limits: "There is no routine test for viral reactivation in the nerve in life, so cases with different causes are grouped together.",
        claims: ["PNS-BP-010", "PNS-BP-020"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-BP-010", text: "Anatomy and branches of the facial nerve; bilateral cortical supply of the upper face and the upper versus lower motor neurone distinction; viral reactivation hypothesis; oedema and compression within the facial canal; neurapraxia versus axonal degeneration; associated symptoms from stapedius, chorda tympani and lacrimal fibres; exposure keratopathy; synkinesis and crocodile tears; differential diagnosis including Ramsay Hunt syndrome; associations with pregnancy and diabetes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-BP-001", text: "NICE NG127: do not routinely refer adults with an uncomplicated episode of Bell's palsy (unilateral lower motor neurone weakness of the whole face including eye closure) without evidence of another cause such as middle ear disease; advise on eye care and explain that recovery rates vary and maximum recovery can take several months; consider referral if aberrant reinnervation develops (for example gustatory sweating or jaw-winking).", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.11 to 1.7.13", review: "unreviewed" },
    { id: "PNS-BP-020", text: "Clinical diagnosis with examination of ear, mouth and parotid; targeted tests and imaging only for atypical features; prednisolone within 72 hours of onset; antivirals alone not used; eye lubrication and night-time taping; urgent ophthalmology referral for corneal exposure or a painful red eye; urgent referral if no improvement after about three weeks or atypical features; emergency stroke assessment for forehead-sparing weakness; treatment of Ramsay Hunt syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
