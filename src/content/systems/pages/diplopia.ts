import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diplopia: how binocular single vision fails, and how to separate monocular (optical) double vision from binocular
 * double vision caused by cranial nerve palsy, neuromuscular junction disease, orbital disease or brainstem lesions.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const diplopia: TopicPage = {
  slug: "diplopia",
  vignette: {
    text:
      "A 52-year-old woman has had double vision since waking this morning, with a severe headache behind her right eye. Her right upper lid has drooped so far she has to lift it to see. With the lid lifted, the right eye rests down and out and cannot move up or in. The right pupil is larger than the left and reacts poorly to light. Covering either eye abolishes the double image.",
    question: "What is causing her double vision, and what must happen first?",
    reveal:
      "A painful right third (oculomotor) nerve palsy with pupil involvement. The double vision is binocular, because covering either eye abolishes it. The pupillomotor fibres run on the outside of the nerve, so a dilated pupil suggests compression, classically by a posterior communicating artery aneurysm. This needs same-day vascular imaging of the brain (CT or MR angiography) and urgent neurosurgical referral, because an expanding aneurysm can rupture and cause a subarachnoid haemorrhage.",
  },
  summary: {
    beginner:
      "Double vision happens when the two eyes stop pointing at the same thing, so the brain receives two different pictures. Less often, a problem inside one eye splits the picture even with the other eye shut. Most causes are not dangerous, but a few, such as a swelling on a blood vessel pressing on an eye nerve, need emergency care.",
    student:
      "First ask whether diplopia is monocular (persists with the other eye covered: optical causes such as cataract, uncorrected astigmatism or corneal irregularity) or binocular (abolished by covering either eye: misalignment). Binocular diplopia comes from cranial nerve III, IV or VI palsy, neuromuscular junction disease (myasthenia gravis), restrictive orbital disease (thyroid eye disease, orbital floor fracture, orbital inflammation or tumour) or a supranuclear or brainstem lesion (for example internuclear ophthalmoplegia, INO). A painful third nerve palsy with a dilated pupil is an aneurysm until proven otherwise. In people over about 50, consider giant cell arteritis (GCA).",
    advanced:
      "The 'pupil rule' is a guide, not a guarantee: compressive lesions can spare the pupil early, and microvascular palsies occasionally affect it slightly, so partial or evolving third nerve palsies still need imaging. A sixth nerve palsy can be a false localising sign of raised intracranial pressure. Myasthenia can mimic any pattern of ocular weakness, including an isolated nerve palsy or INO, but never affects the pupil.",
  },
  normal: {
    beginner: "Six small muscles turn each eye. The brain keeps both eyes pointing at the same spot so their two pictures fuse into one.",
    student:
      "Each eye has six extraocular muscles: the lateral rectus is supplied by the abducens (VI) nerve, the superior oblique by the trochlear (IV) nerve, and the rest, with levator palpebrae superioris and the pupillary constrictor, by the oculomotor (III) nerve. Brainstem gaze centres yoke the two eyes so that the image falls on corresponding points of each retina, giving binocular single vision.",
    advanced: "The medial longitudinal fasciculus links the sixth nerve nucleus to the opposite third nerve nucleus for horizontal gaze; a lesion here gives INO, with failure of adduction on the side of the lesion and nystagmus of the abducting eye.",
  },
  keyPoints: [
    "Cover each eye: diplopia that persists with one eye covered is monocular and optical, not neurological.",
    "Painful third nerve palsy with a dilated pupil: urgent vascular imaging for a posterior communicating artery aneurysm.",
    "Fatigable diplopia and ptosis with normal pupils: think myasthenia gravis and check for bulbar and breathing weakness.",
    "Sixth nerve palsy may be a false localising sign of raised intracranial pressure: look at the optic discs.",
    "Over about 50 with new diplopia: ask about headache, jaw claudication and scalp tenderness, and check ESR and CRP.",
  ],
  mechanism: [
    {
      id: "binoc",
      kind: "trigger",
      label: "Aligned eyes and a clear optical path give one image",
      why: {
        beginner: "Both eyes must point at the same target and each eye must focus a single clear image.",
        student: "Binocular single vision needs a clear optical path in each eye, intact extraocular muscles, nerves and neuromuscular junctions, and supranuclear coordination. A failure in any part produces diplopia.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "mono",
      kind: "process",
      label: "Optical fault in one eye splits the image (monocular)",
      from: [{ id: "binoc", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Something in the front of one eye, such as a cloudy lens, bends light into two images.",
        student: "Cataract, uncorrected astigmatism, keratoconus, corneal scarring, dry eye or a displaced lens scatter light so one eye sees a ghost image. It persists when the other eye is covered and often improves through a pinhole.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "nerve",
      kind: "process",
      label: "Cranial nerve III, IV or VI palsy weakens eye muscles",
      from: [{ id: "binoc", verb: "fails when", type: "causes" }],
      predict: "Why does a compressive third nerve lesion usually dilate the pupil, while a diabetic one often spares it?",
      why: {
        beginner: "A nerve that moves the eye stops working, so one eye lags behind the other.",
        student: "Microvascular ischaemia (diabetes, hypertension) infarcts the core of the nerve; compression (aneurysm, tumour, raised pressure) damages its surface first. Pupillomotor fibres run superficially in the third nerve, so compression tends to dilate the pupil. Trauma and GCA are other causes.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "nmj",
      kind: "process",
      label: "Neuromuscular junction fails with use (myasthenia gravis)",
      from: [{ id: "binoc", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The signal from nerve to muscle gets weaker the more the eye muscles work, so double vision builds through the day.",
        student: "Antibodies against the acetylcholine receptor (or related proteins) reduce the safety margin of transmission, so contraction fades with repeated use. Ocular muscles are often affected first, giving variable diplopia and ptosis with normal pupils.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "orbit",
      kind: "process",
      label: "Orbital disease tethers or pushes the muscles (thyroid eye disease, fracture)",
      from: [{ id: "binoc", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Swollen or trapped eye muscles cannot stretch, so the eye cannot turn fully.",
        student: "Thyroid eye disease enlarges and stiffens the muscles (often the inferior rectus, limiting upgaze); an orbital floor blowout fracture can trap the inferior rectus; orbital cellulitis, inflammation or tumour push and restrict the globe. Movement is restricted rather than weak.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "binsign",
      kind: "sign",
      label: "Double vision abolished by covering either eye, worst in one direction",
      from: [
        { id: "nerve", verb: "shows as", type: "causes" },
        { id: "nmj", verb: "shows as", type: "causes" },
        { id: "orbit", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "Covering either eye removes the second picture, and the gap is widest when looking towards the weak muscle.",
        student: "Separation is greatest in the field of action of the weak muscle. Sixth nerve: horizontal diplopia worse on looking to the affected side. Fourth nerve: vertical or tilted diplopia worse looking down (stairs, reading), with a head tilt away from the affected side. Third nerve: eye down and out, ptosis, with or without a dilated pupil.",
      },
      claims: ["EYP-DIP-010"],
    },
    {
      id: "pupil",
      kind: "sign",
      label: "Painful third nerve palsy with a dilated pupil",
      from: [{ id: "nerve", verb: "can present as", type: "reveals" }],
      why: {
        beginner: "A droopy lid, an eye turned down and out and a big pupil, often with headache, suggest something pressing on the nerve.",
        student: "The classic compressive lesion is a posterior communicating artery aneurysm. Pupil involvement and pain make compression likely and demand same-day vascular imaging.",
      },
      claims: ["EYP-DIP-010", "EYP-DIP-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Imaging, antibody, thyroid and inflammatory tests identify the cause",
      from: [
        { id: "nerve", verb: "is clarified by", type: "reveals" },
        { id: "nmj", verb: "is confirmed by", type: "reveals" },
        { id: "orbit", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Scans of the brain and eye socket and blood tests show which part has failed.",
        student: "CT or MR angiography for a possible aneurysm; MRI for brainstem, demyelination or tumour; acetylcholine receptor antibodies for myasthenia; thyroid function and antibodies with orbital imaging for thyroid eye disease; ESR and CRP for GCA; glucose and blood pressure for microvascular risk.",
      },
      claims: ["EYP-DIP-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Aneurysm rupture, raised pressure, stroke or myasthenic crisis",
      from: [
        { id: "nerve", verb: "can herald", type: "risk" },
        { id: "nmj", verb: "can progress to", type: "risk" },
      ],
      why: "An expanding aneurysm can rupture (subarachnoid haemorrhage); diplopia may be the first sign of raised intracranial pressure, brainstem stroke or GCA (which can then blind); myasthenia can spread to bulbar and respiratory muscles.",
      claims: ["EYP-DIP-010"],
    },
  ],
  mindMap: [
    { label: "Monocular (optical)", items: ["Cataract", "Uncorrected astigmatism", "Keratoconus or corneal scarring", "Dry eye", "Lens dislocation"] },
    { label: "Cranial nerve palsy", items: ["Microvascular (diabetes, hypertension)", "Posterior communicating artery aneurysm", "Raised intracranial pressure (sixth nerve)", "Head trauma (fourth nerve)", "Giant cell arteritis"] },
    { label: "Neuromuscular and muscle", items: ["Myasthenia gravis", "Botulism (rare)"] },
    { label: "Orbital", items: ["Thyroid eye disease", "Orbital floor blowout fracture", "Orbital cellulitis", "Orbital tumour or inflammation"] },
    { label: "Brainstem and supranuclear", items: ["Internuclear ophthalmoplegia (multiple sclerosis, stroke)", "Brainstem stroke", "Wernicke encephalopathy"] },
    { label: "Red flags", items: ["Dilated pupil", "Severe headache", "Papilloedema", "Other neurological signs", "Bulbar or breathing weakness", "Jaw claudication"] },
    { label: "Key tests", items: ["Cover test and eye movements", "CT or MR angiography", "MRI brain and orbits", "Acetylcholine receptor antibodies", "Thyroid function", "ESR and CRP"] },
  ],
  presentation: {
    symptoms: [
      { text: "Double vision that persists with one eye covered (monocular)", node: "mono", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Double vision that goes when either eye is covered, worse in one direction of gaze", node: "binsign" },
      { text: "Sudden severe headache or eye pain with the double vision", node: "pupil", presents: ["headache"] },
      { text: "Double vision and droopy lids that worsen through the day or with reading", node: "nmj", presents: ["ptosis"] },
      { text: "Difficulty swallowing, slurred speech or breathlessness with eye weakness", node: "danger", presents: ["swallowing-problems", "breathlessness"] },
      { text: "Gritty, bulging eyes, or a recent blow to the eye or face", node: "orbit", presents: ["eye-trauma"] },
    ],
    signs: [
      { text: "Eye down and out with ptosis; check the pupil", node: "pupil", presents: ["ptosis"] },
      { text: "Failure of abduction (sixth nerve) or head tilt with vertical diplopia (fourth nerve)", node: "binsign" },
      { text: "Fatigable ptosis on sustained upgaze with normal pupils", node: "nmj" },
      { text: "Proptosis, lid retraction and restricted upgaze, or infraorbital numbness after trauma", node: "orbit" },
      { text: "Papilloedema or other cranial nerve, cerebellar or long tract signs", node: "danger", presents: ["unsteadiness", "limb-weakness"] },
    ],
    labs: [
      { text: "Aneurysm, mass or demyelination on imaging", node: "tests", claims: ["EYP-DIP-020"] },
      { text: "Positive acetylcholine receptor antibodies; abnormal thyroid function; raised ESR and CRP", node: "tests", claims: ["EYP-DIP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Cover each eye in turn, examine eye movements, pupils, lids and fundi, and complete a neurological examination",
        shows: {
          beginner: "Shows whether the problem is in one eye or in how the eyes line up, and which muscle or nerve is weak.",
          student: "Separates monocular from binocular diplopia, maps the weak muscle, checks pupil involvement and fatigability, and looks for papilloedema and other neurological signs.",
        },
        node: "binsign",
        claims: ["EYP-DIP-020"],
      },
      { test: "Capillary glucose, blood pressure, ESR and CRP (in people over about 50)", shows: "Microvascular risk factors, and raised inflammatory markers that point to giant cell arteritis.", node: "tests", claims: ["EYP-DIP-020"] },
      { test: "Thyroid function and acetylcholine receptor antibodies when the pattern suggests them", shows: "Thyroid eye disease or myasthenia gravis; antibodies can be negative in purely ocular myasthenia.", node: "tests", claims: ["EYP-DIP-020"] },
    ],
    confirmatory: [
      { test: "Same-day CT or MR angiography for a pupil-involving or painful third nerve palsy", shows: "A posterior communicating artery or other intracranial aneurysm.", node: "pupil", claims: ["EYP-DIP-020"] },
      { test: "MRI brain and orbits (CT orbits after trauma)", shows: "Brainstem lesion, demyelination, tumour, orbital muscle enlargement or floor fracture with entrapment.", node: "orbit", claims: ["EYP-DIP-020"] },
    ],
    definitive: [
      { test: "Orthoptic assessment, and neurophysiology (repetitive stimulation, single-fibre studies) for suspected myasthenia", shows: "Quantifies the deviation over time; confirms a neuromuscular transmission defect.", node: "nmj", claims: ["EYP-DIP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Painful or pupil-involving third nerve palsy: same-day vascular imaging and urgent neurosurgical referral", claims: ["EYP-DIP-020"] },
      { action: "Suspected myasthenia with bulbar or breathing symptoms: measure forced vital capacity and involve neurology and critical care early", claims: ["EYP-DIP-001", "EYP-DIP-020"] },
      { action: "Suspected giant cell arteritis: start high-dose corticosteroid without waiting for biopsy and refer the same day", claims: ["EYP-DIP-020"] },
    ],
    firstLine: [
      { action: "Isolated pupil-sparing palsy in a person with vascular risk factors: control glucose, blood pressure and lipids, and review closely; image if atypical, progressive or not recovering", claims: ["EYP-DIP-020"] },
      { action: "Relieve symptoms meanwhile by patching one eye or using temporary prisms; advise against driving while diplopic", claims: ["EYP-DIP-020"] },
    ],
    definitive: [
      { action: "Treat the cause: aneurysm coiling or clipping; myasthenia with acetylcholinesterase inhibitors and immunotherapy; thyroid eye disease through a joint thyroid and eye clinic; orbital fracture repair when entrapment persists", claims: ["EYP-DIP-020"] },
      { action: "Monocular diplopia: refraction and treatment of the optical cause (for example cataract surgery)", claims: ["EYP-DIP-020"] },
    ],
    escalation: [
      { action: "Emergency referral for new diplopia with headache, papilloedema, other neurological signs, a dilated pupil or bulbar weakness; urgent ophthalmology or orthoptics for the rest", claims: ["EYP-DIP-001", "EYP-DIP-020"] },
    ],
  },
  reasoning: [
    { answer: "A clear optical path in each eye plus coordinated nerves, junctions and muscles keep the two images on corresponding retinal points." },
    { answer: "An optical fault in one eye splits the image, or a nerve, junction, muscle, orbital or brainstem problem misaligns the eyes." },
    { answer: "Two images, worst in the field of the weak muscle; the underlying cause may threaten life (aneurysm, raised pressure) or sight (giant cell arteritis)." },
    { answer: "Monocular or binocular, horizontal or vertical, constant or fatigable, painful or painless, with any ptosis, pupil change or other neurology." },
    { answer: "Common: microvascular cranial nerve palsy, thyroid eye disease, optical monocular diplopia. Dangerous: aneurysm, raised intracranial pressure, brainstem stroke, giant cell arteritis, myasthenia with bulbar weakness." },
    { answer: "Dilated pupil, severe headache, papilloedema, other neurological signs, bulbar or respiratory symptoms, jaw claudication." },
    { answer: "Decide monocular or binocular, localise the lesion, exclude the dangerous causes with targeted imaging and bloods, then treat the cause and relieve symptoms." },
    { answer: "Pupil involvement, pain, age, vascular risk factors, fatigability and the presence of other signs decide how urgently to image." },
  ],
  twist: {
    change: "The same woman's pupils are equal and reactive, her ptosis is worse in the evening, and she has started to choke on drinks.",
    consequence: "Myasthenia gravis with bulbar involvement becomes likely. Measure forced vital capacity, involve neurology urgently, and watch for respiratory failure; check acetylcholine receptor antibodies and image the thymus.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why weakness of one extraocular muscle causes two images, and why the separation is greatest in one direction of gaze.",
      prompt: "Where does the image fall on the retina of the weak eye?",
      keyPoints: ["Fusion needs images on corresponding retinal points", "Weak muscle lets the eye lag", "Image falls on a non-corresponding point", "Brain sees two images", "Lag is greatest in the weak muscle's field of action"],
      model: "The brain fuses two images only when they fall on corresponding points of each retina. When one muscle is weak, that eye lags as gaze moves into the muscle's field of action, so the image lands on a non-corresponding point and is seen as a second image. The lag, and so the separation, is greatest where the weak muscle normally does most of the work.",
      rule: "Diplopia is worst looking towards the weak muscle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 47-year-old man has sudden severe headache and double vision. His left lid droops, the left eye is down and out, and the left pupil is dilated and unreactive.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Third nerve palsy", "Pupil involved", "Painful and sudden", "Compression suspected", "Posterior communicating artery aneurysm"],
      model: "A compressive left third nerve palsy from a posterior communicating artery aneurysm until proven otherwise. Arrange same-day CT or MR angiography and urgent neurosurgical referral.",
      answerLabel: "Posterior communicating artery aneurysm",
      rule: "Third nerve palsy plus a blown pupil: image the vessels today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman has double vision that is worse in the evening, with drooping lids that alternate sides. Pupils are normal. On sustained upgaze the lids fall further.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Myasthenia gravis", why: "Correct. Fatigable, variable ptosis and diplopia with normal pupils." },
        { text: "Microvascular third nerve palsy", why: "Constant, one-sided and in an older person with vascular risk; not fatigable.", errorType: "discrimination" },
        { text: "Thyroid eye disease", why: "Causes lid retraction and restriction, not fatigable ptosis.", errorType: "discrimination" },
        { text: "Horner syndrome", why: "Mild ptosis with a small pupil; no diplopia.", errorType: "knowledge" },
        { text: "Cataract", why: "Causes monocular diplopia without lid or movement problems.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Variability through the day and fatigue on sustained effort, with spared pupils, are the hallmarks of a neuromuscular junction disorder.",
      rule: "Fatigable and pupils spared: myasthenia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old man has 2 days of double vision on looking to the right. His right eye cannot abduct. He has had new headaches, scalp tenderness and pain in his jaw when chewing.",
      lead: "What is the most important first investigation?",
      options: [
        { text: "ESR and CRP", why: "Correct. Giant cell arteritis can cause cranial nerve palsy and threatens sight; treat without delay." },
        { text: "Acetylcholine receptor antibodies", why: "The story points to giant cell arteritis, not myasthenia.", errorType: "discrimination" },
        { text: "Thyroid function tests", why: "Not the priority with headache and jaw claudication.", errorType: "application" },
        { text: "Temporal artery biopsy before any treatment", why: "Treatment should not wait for biopsy.", errorType: "sequencing" },
        { text: "Repeat the examination in 3 months", why: "Watchful waiting is only for isolated microvascular palsy without red flags.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Headache, scalp tenderness and jaw claudication in an older person mean giant cell arteritis; inflammatory markers and same-day steroids protect the other eye.",
      rule: "Over 50, new diplopia and jaw pain: think GCA.",
    },
    q5: {
      kind: "management",
      stem: "A 64-year-old man with type 2 diabetes woke with horizontal double vision. His left eye cannot abduct. Pupils, discs and the rest of the neurological examination are normal, and ESR and CRP are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Optimise vascular risk factors, patch one eye for comfort and review; image if it progresses or does not recover", why: "Correct. An isolated sixth nerve palsy with vascular risk factors and no red flags is usually microvascular." },
        { text: "Emergency CT angiography for aneurysm", why: "That urgency is for painful or pupil-involving third nerve palsy.", errorType: "application" },
        { text: "Start pyridostigmine", why: "No features of myasthenia.", errorType: "discrimination" },
        { text: "Strabismus surgery now", why: "Surgery is only considered for a stable deviation that has not recovered.", errorType: "sequencing" },
        { text: "Reassure that he may keep driving", why: "He should not drive while he has diplopia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Microvascular palsies usually recover over weeks to months; the safety net is imaging if new signs appear or recovery does not occur.",
      rule: "Isolated, painless, risk factors: watch closely, image if atypical.",
      safetyCritical: true,
    },
  },
  levels: {
    "Aligned eyes and a clear optical path give one image": { beginner: "Two eyes, one picture" },
    "Optical fault in one eye splits the image (monocular)": { beginner: "A problem inside one eye" },
    "Cranial nerve III, IV or VI palsy weakens eye muscles": { beginner: "An eye nerve stops working" },
    "Neuromuscular junction fails with use (myasthenia gravis)": { beginner: "Muscles tire with use" },
    "Orbital disease tethers or pushes the muscles (thyroid eye disease, fracture)": { beginner: "Eye muscles are stuck or squashed" },
    "Double vision abolished by covering either eye, worst in one direction": { beginner: "Covering one eye fixes it" },
    "Painful third nerve palsy with a dilated pupil": { beginner: "Droopy lid, big pupil, headache" },
    "Imaging, antibody, thyroid and inflammatory tests identify the cause": { beginner: "Scans and blood tests find the cause" },
    "Aneurysm rupture, raised pressure, stroke or myasthenic crisis": { beginner: "Some causes are emergencies" },
  },
  enquiry: {
    opening: "The eye muscles are often the first to show myasthenia, and in some people they are the only muscles ever affected.",
    questions: [
      {
        question: "Why are the extraocular muscles so often the first to show myasthenia gravis?",
        status: "debated",
        answer: {
          beginner: "Eye muscles fire very fast and very often, and even a small weakness shows up straight away as double vision.",
          student: "Extraocular muscles have high firing rates and fewer acetylcholine receptors at some endplates, and tiny misalignments are noticed as diplopia, so a small loss of safety margin becomes visible early.",
          advanced: "Proposed factors include distinctive fibre types, lower endplate folding, differences in complement regulation and the sensitivity of binocular vision to small errors; how much each contributes, and why some people never progress beyond ocular disease, is not settled.",
        },
        discriminate: "Do differences in endplate structure or complement regulation predict which people with ocular myasthenia go on to generalise?",
        limits: "Human extraocular muscle is rarely available for study, and much of the evidence comes from animal models.",
        claims: ["EYP-DIP-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-DIP-010", text: "Binocular single vision and extraocular muscle innervation; monocular optical diplopia; microvascular versus compressive cranial nerve palsy and the superficial pupillomotor fibres of the third nerve; patterns of third, fourth and sixth nerve palsy; myasthenia gravis and fatigable weakness; restrictive orbital disease; internuclear ophthalmoplegia; dangerous complications; why ocular muscles show myasthenia early. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-DIP-001", text: "NICE NG127 (children): refer immediately a child with new-onset squint and loss of the red reflex (ophthalmology) or with ataxia, vomiting or headache (acute paediatrics); refer urgently a paralytic squint for neurological assessment even without other signs of raised intracranial pressure; refer non-paralytic squint to ophthalmology. Adults with progressive bulbar or limb weakness: neuromuscular referral, immediately if breathless at rest or lying flat.", source: "nice-ng127", locator: "Recommendations 1.30.1 to 1.30.4, 1.7.5, 1.13.2", review: "unreviewed" },
    { id: "EYP-DIP-020", text: "Cover test, eye movement, pupil, fundal and neurological examination; glucose, blood pressure, ESR and CRP; thyroid function and acetylcholine receptor antibodies; same-day CT or MR angiography for painful or pupil-involving third nerve palsy; MRI brain and orbits; orthoptic and neurophysiological assessment; forced vital capacity and early neurology and critical care input for bulbar myasthenia; high-dose corticosteroid without waiting for biopsy in suspected giant cell arteritis; observation with risk factor control for isolated microvascular palsy; patching or prisms; no driving while diplopic; treatment of the cause; referral urgency. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
