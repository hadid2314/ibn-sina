import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Trigeminal neuralgia. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const trigeminalNeuralgia: TopicPage = {
  slug: "trigeminal-neuralgia",
  vignette: {
    text:
      "A 67-year-old woman has three months of sudden, electric-shock pains in her right cheek and upper lip. Each lasts a few seconds and she may have dozens in a day, set off by brushing her teeth, a cold wind or touching the side of her nose. Between attacks she is pain-free. She has stopped washing that side of her face and has lost weight because chewing brings it on. A dentist found nothing wrong. Facial sensation, the corneal reflex and the rest of the cranial nerves are normal.",
    question: "Why can a feather-light touch on the face produce such severe pain?",
    reveal:
      "Trigeminal neuralgia in the maxillary (V2) division. A blood vessel loop commonly compresses the trigeminal root where it enters the pons, stripping myelin from a short segment. Bare fibres carrying light touch then cross-talk with pain fibres and fire in bursts, so touch is felt as a shock. Carbamazepine, which steadies overactive sodium channels, is first line. A normal examination is expected; any sensory loss or other deficit calls for imaging to look for a secondary cause.",
  },
  summary: {
    beginner:
      "The trigeminal nerve carries feeling from the face. In trigeminal neuralgia a damaged patch of the nerve misfires, causing sudden, very severe stabs of pain on one side of the face, lasting seconds and set off by light touch, eating, talking or a breeze. An anti-seizure tablet calms the nerve, and surgery is an option if tablets fail.",
    student:
      "Trigeminal neuralgia is recurrent, unilateral, brief (a fraction of a second to two minutes), electric-shock-like pain in one or more divisions of the trigeminal nerve (cranial nerve V), most often maxillary (V2) or mandibular (V3), triggered by innocuous stimuli, with pain-free intervals and a normal neurological examination. Classical cases are due to neurovascular compression at the root entry zone; secondary cases are due to multiple sclerosis or a cerebellopontine angle tumour; some are idiopathic. Diagnosis is clinical. First-line treatment is carbamazepine. Refer if it fails, is not tolerated, or there are red flags (sensory change, other cranial nerve signs, bilateral pain, young onset, ophthalmic-division-only pain, optic neuritis or family history of multiple sclerosis). MRI looks for secondary causes and vascular contact. Surgical options include microvascular decompression and ablative procedures.",
    advanced:
      "The 'ignition' model holds that focal demyelination at the transition from central to peripheral myelin allows ectopic impulse generation and ephaptic transmission from large touch fibres to nociceptive fibres, with after-discharge producing the paroxysm and a refractory period after it. Neurovascular contact is also common on the asymptomatic side and in pain-free people, so contact alone is insufficient; root distortion or atrophy correlates better. Some patients have continuous background pain between paroxysms, respond less well to treatment, and may involve central sensitisation.",
  },
  normal: {
    beginner: "The trigeminal nerve has three branches, to the forehead, cheek and jaw. It carries touch and pain from the face to the brainstem and works the chewing muscles.",
    student:
      "Cranial nerve V has ophthalmic (V1), maxillary (V2) and mandibular (V3) divisions with cell bodies in the trigeminal (Gasserian) ganglion; the sensory root enters the lateral pons. Touch travels in large myelinated fibres and pain in small fibres, kept electrically separate by myelin. V3 also carries motor fibres to the muscles of mastication.",
    advanced: "Near the pons the root's myelin changes from Schwann cell to oligodendrocyte type; this transition zone is thought to be mechanically vulnerable to pulsatile compression.",
  },
  keyPoints: [
    "Seconds-long, unilateral, electric-shock facial pain with light-touch triggers and pain-free gaps.",
    "The examination is normal; sensory loss or other deficits mean a secondary cause.",
    "Carbamazepine is first line; it is diagnostic as well as therapeutic when it works.",
    "Younger patient or bilateral pain: think multiple sclerosis.",
    "Do not extract teeth for it; exclude dental causes properly first.",
    "Severe pain causes weight loss, depression and risk of suicide: ask.",
  ],
  mechanism: [
    {
      id: "compress",
      kind: "trigger",
      label: "Vascular loop, plaque or tumour at the trigeminal root",
      why: {
        beginner: "A blood vessel, or less often a patch of multiple sclerosis or a growth, presses on or damages the nerve near the brainstem.",
        student: "Classical: an arterial loop (commonly the superior cerebellar artery) compresses the root entry zone. Secondary: demyelinating plaque in the pons or a cerebellopontine angle tumour. Incidence rises with age.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "demyelination",
      kind: "process",
      label: "Focal demyelination of the sensory root",
      from: [{ id: "compress", verb: "strips myelin, causing", type: "causes" }],
      why: {
        beginner: "The insulation wears off a short stretch of the nerve.",
        student: "Pulsatile compression produces a zone of bare, closely apposed axons at the root entry zone.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "ephaptic",
      kind: "process",
      label: "Ectopic firing and cross-talk between touch and pain fibres",
      from: [{ id: "demyelination", verb: "allows", type: "causes" }],
      predict: "Touch fibres and pain fibres now lie bare side by side. What will a light touch on the face feel like?",
      uncertain: true,
      why: {
        beginner: "Bare fibres spark by themselves and pass signals sideways, so a touch signal jumps onto pain fibres and sets off a burst.",
        student: "Hyperexcitable demyelinated axons generate ectopic impulses and ephaptic transmission; a small input ignites a synchronised after-discharge, followed by a refractory period.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Paroxysms of unilateral electric-shock facial pain",
      from: [{ id: "ephaptic", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Sudden stabs of very severe pain in the cheek or jaw on one side, each lasting seconds, with normal feeling in between.",
        student: "Confined to one or more trigeminal divisions (V2, V3 more than V1), never crossing the midline, lasting up to two minutes, often in volleys, with remissions of weeks to months.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "trigger",
      kind: "sign",
      label: "Trigger zones: light touch, chewing, talking, cold wind",
      from: [{ id: "ephaptic", verb: "makes harmless input set off pain, seen as", type: "causes" }],
      why: {
        beginner: "Washing, shaving, brushing teeth, eating or a breeze sets it off, so people guard the face.",
        student: "Innocuous stimulation of small perioral or nasal trigger zones provokes attacks; a brief refractory period follows. Examination is otherwise normal.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI: neurovascular contact, or a plaque or tumour",
      from: [{ id: "compress", verb: "may be shown by", type: "reveals" }],
      why: {
        beginner: "A scan can show a vessel pressing on the nerve, or another cause that needs different treatment.",
        student: "MRI brain with fine cuts through the posterior fossa excludes secondary causes and demonstrates neurovascular conflict before surgery. Contact is also seen in people without pain.",
      },
      claims: ["PNS-TN-010", "PNS-TN-020"],
    },
    {
      id: "burden",
      kind: "complication",
      label: "Weight loss, depression and suicide risk",
      from: [{ id: "pain", verb: "and fear of triggering it lead to", type: "risk" }],
      why: {
        beginner: "People avoid eating, washing and going out, and the pain can make life feel unbearable.",
        student: "Avoidance of eating and oral hygiene causes weight loss and dental disease; severe uncontrolled pain is associated with depression and suicidal thoughts.",
      },
      claims: ["PNS-TN-010"],
    },
    {
      id: "drugharm",
      kind: "complication",
      label: "Treatment harms: carbamazepine toxicity, facial numbness after surgery",
      from: [{ id: "pain", verb: "requires treatment that can cause", type: "risk" }],
      why: {
        beginner: "The tablets can cause dizziness, low blood salt and rashes, and nerve-numbing operations can leave a numb face.",
        student: "Carbamazepine: ataxia, drowsiness, hyponatraemia, blood dyscrasias, rash including Stevens-Johnson syndrome (higher risk with HLA-B*1502), enzyme induction and teratogenicity. Ablative procedures cause sensory loss and rarely anaesthesia dolorosa.",
      },
      claims: ["PNS-TN-010", "PNS-TN-020"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Classical (neurovascular compression)", "Secondary (multiple sclerosis, tumour)", "Idiopathic"] },
    { label: "Triggers", items: ["Light touch", "Washing and shaving", "Brushing teeth", "Chewing and talking", "Cold wind"] },
    { label: "Red flags", items: ["Sensory loss", "Other cranial nerve signs", "Bilateral pain", "Young onset", "Ophthalmic division only", "Optic neuritis", "Family history of multiple sclerosis"] },
    { label: "Look-alikes", items: ["Dental pain", "Temporomandibular disorder", "Post-herpetic neuralgia", "Giant cell arteritis", "Cluster headache and SUNCT", "Persistent idiopathic facial pain"] },
    { label: "Medicines", items: ["Carbamazepine", "Oxcarbazepine", "Lamotrigine", "Baclofen", "Gabapentin"] },
    { label: "Procedures", items: ["Microvascular decompression", "Percutaneous rhizotomy", "Balloon compression", "Stereotactic radiosurgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden, severe, shock-like pain on one side of the face lasting seconds", node: "pain", presents: ["facial-pain"] },
      { text: "Attacks set off by touch, eating, talking or cold air", node: "trigger" },
      { text: "Pain-free between attacks, with remissions", node: "pain" },
      { text: "Avoiding eating and losing weight", node: "burden", presents: ["weight-loss"] },
      { text: "Low mood and hopelessness", node: "burden", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Normal facial sensation, corneal reflex and jaw power", node: "trigger" },
      { text: "Wincing or freezing during an attack; guarding the face", node: "pain" },
      { text: "Unwashed or unshaven patch on the affected side", node: "trigger" },
    ],
    labs: [
      { text: "MRI brain: neurovascular contact, or demyelination or tumour in secondary cases", node: "mri" },
      { text: "On carbamazepine: sodium, full blood count and liver function", node: "drugharm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical history and cranial nerve examination",
        shows: {
          beginner: "The story of brief, triggered, one-sided shocks with a normal examination makes the diagnosis.",
          student: "Diagnosis is clinical: character, duration, distribution, triggers and refractory period. Any trigeminal sensory deficit or other neurological sign suggests secondary disease.",
        },
        node: "pain",
        claims: ["PNS-TN-010"],
      },
      { test: "Dental and oral assessment", shows: "Excludes dental and temporomandibular causes, which are far commoner and are worsened by hot, cold or biting rather than light touch.", node: "trigger", claims: ["PNS-TN-020"] },
    ],
    confirmatory: [
      { test: "MRI brain including the posterior fossa", shows: "Looks for multiple sclerosis or a cerebellopontine angle lesion; arranged for red flags, atypical features or treatment failure, and before surgery.", node: "mri", claims: ["PNS-TN-020"] },
      { test: "ESR or CRP in older adults with jaw pain on chewing or scalp tenderness", shows: "Helps exclude giant cell arteritis, whose jaw claudication can be mistaken for triggered pain.", node: "pain", claims: ["PNS-TN-020"] },
    ],
    definitive: [
      { test: "High-resolution MRI with angiographic sequences", shows: "Defines neurovascular conflict and root distortion when microvascular decompression is planned.", node: "compress", claims: ["PNS-TN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess mood, nutrition and risk of suicide in severe uncontrolled pain; seek same-day specialist advice if pain prevents eating or drinking", claims: ["PNS-TN-020"] },
    ],
    firstLine: [
      { action: "Carbamazepine, started low and titrated to pain control, then reduced in remission; warn about dizziness, rash and interactions; check sodium, blood count and liver function", claims: ["PNS-TN-001", "PNS-TN-020"] },
      { action: "Before starting carbamazepine in people of Han Chinese or Thai family origin, test for HLA-B*1502; discuss contraception and pregnancy plans", claims: ["PNS-TN-001", "PNS-TN-020"] },
    ],
    definitive: [
      { action: "Refer to neurology or a facial pain service if carbamazepine is ineffective, not tolerated or contraindicated, or if there are red flags; specialists use oxcarbazepine, lamotrigine, baclofen or gabapentin", claims: ["PNS-TN-001", "PNS-TN-020"] },
      { action: "Microvascular decompression for classical trigeminal neuralgia in people fit for posterior fossa surgery", claims: ["PNS-TN-020"] },
    ],
    escalation: [
      { action: "Ablative options when decompression is unsuitable or fails: percutaneous rhizotomy, balloon compression or stereotactic radiosurgery, accepting some facial numbness", claims: ["PNS-TN-020"] },
      { action: "Secondary causes: treat the underlying multiple sclerosis or tumour alongside pain control", claims: ["PNS-TN-020"] },
    ],
  },
  reasoning: [
    { answer: "The trigeminal nerve carries touch and pain from the face in separate, myelin-insulated fibres to the pons." },
    { answer: "Compression or demyelination of the root lets touch fibres ignite pain fibres." },
    { answer: "Harmless stimuli provoke bursts of severe pain; fear of triggers leads to weight loss and depression." },
    { answer: "Seconds-long unilateral shocks in V2 or V3, triggered by light touch, pain-free between, normal examination." },
    { answer: "Dental pain, temporomandibular disorder, post-herpetic neuralgia, giant cell arteritis, cluster headache and related autonomic headaches, sinusitis, persistent idiopathic facial pain." },
    { answer: "Sensory loss, other cranial nerve or brainstem signs, bilateral pain, young onset, ophthalmic-only pain, or visual symptoms: look for multiple sclerosis or tumour, or giant cell arteritis in older adults." },
    { answer: "Damp down ectopic firing with a sodium channel blocker; if that fails, relieve the compression or partly lesion the nerve." },
    { answer: "Red flags, drug failure or intolerance, HLA-B*1502 risk, pregnancy plans and fitness for surgery change the plan." },
  ],
  twist: {
    change: "The patient is 29, the shocks have affected each side of her face at different times, and last year she lost vision in one eye for three weeks.",
    consequence: "Young onset, bilateral attacks and previous optic neuritis point to multiple sclerosis with a pontine plaque. She needs MRI and neurology referral; pain is still treated with carbamazepine, but microvascular decompression is less likely to help.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how compression of the trigeminal root can make light touch produce severe pain.",
      prompt: "Follow the signal from a touch fibre to a pain fibre.",
      keyPoints: ["Vascular loop compresses the root entry zone", "Focal demyelination leaves bare, adjacent axons", "Ectopic impulses and ephaptic cross-talk from touch to pain fibres", "Synchronised burst gives a paroxysm, then a refractory period"],
      model: "A pulsating vessel loop strips myelin from a short segment of the root. The bare axons become hyperexcitable and lie against each other, so impulses in large touch fibres spread sideways to nociceptive fibres and ignite a synchronised burst. The brain reads this as a shock of pain in that division; the fibres are then briefly refractory.",
      rule: "Lost insulation lets touch ignite pain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man gets second-long stabbing pains in the left lower jaw when shaving or chewing. He is well between attacks and cranial nerve examination is normal.",
      prompt: "What is the diagnosis and the first-line medicine?",
      keyPoints: ["Paroxysmal, unilateral, V3 distribution", "Light-touch trigger", "Normal examination", "Carbamazepine"],
      model: "Trigeminal neuralgia of the mandibular division; start carbamazepine after excluding a dental cause.",
      answerLabel: "Trigeminal neuralgia",
      rule: "Seconds of shock on touch: trigeminal neuralgia.",
    },
    q3: {
      kind: "management",
      stem: "A 68-year-old woman has typical trigeminal neuralgia with a normal examination and no red flags.",
      lead: "Which medicine is first line?",
      options: [
        { text: "Carbamazepine", why: "Correct. A sodium channel blocker that suppresses ectopic firing; standard first-line treatment." },
        { text: "Paracetamol", why: "Simple analgesics do not help neuralgic paroxysms.", errorType: "mechanism" },
        { text: "Morphine", why: "Opioids are ineffective for this pain and carry harm.", errorType: "application" },
        { text: "Sumatriptan", why: "A migraine and cluster headache treatment.", errorType: "discrimination" },
        { text: "Prednisolone", why: "Used for giant cell arteritis, not trigeminal neuralgia.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Unlike other neuropathic pain, trigeminal neuralgia is treated first with carbamazepine rather than amitriptyline or gabapentinoids.",
      rule: "Trigeminal neuralgia: carbamazepine first.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 75-year-old woman has two weeks of right-sided jaw pain that builds while chewing and eases when she stops, a tender scalp and a new headache. Light touch does not provoke it.",
      lead: "Which diagnosis must be excluded urgently?",
      options: [
        { text: "Giant cell arteritis", why: "Correct. Jaw claudication is ischaemic pain that builds with chewing; untreated it threatens sight." },
        { text: "Trigeminal neuralgia", why: "That is an instant shock on touch, not pain that builds with muscle use.", errorType: "discrimination" },
        { text: "Temporomandibular disorder", why: "Possible, but does not explain scalp tenderness and new headache at this age.", errorType: "reading" },
        { text: "Dental abscess", why: "Would give localised tooth tenderness and swelling.", errorType: "discrimination" },
        { text: "Cluster headache", why: "Gives orbital pain with autonomic features lasting much longer than seconds.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Timing separates them: neuralgia is immediate on touch; claudication develops after sustained chewing.",
      rule: "Jaw pain that builds with chewing in the elderly: giant cell arteritis.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 34-year-old woman has shock-like pain in the left cheek triggered by touch. Examination shows reduced pinprick sensation over the left cheek.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "MRI brain and referral to neurology", why: "Correct. Young onset and a sensory deficit suggest a secondary cause such as multiple sclerosis or a tumour." },
        { text: "Start carbamazepine and review in six months", why: "Pain relief is reasonable, but red flags must not be left uninvestigated.", errorType: "sequencing" },
        { text: "Refer for dental extraction", why: "Extraction does not treat neuralgia and the sensory loss is not dental.", errorType: "application" },
        { text: "Reassure that the examination is typical", why: "The examination should be normal in classical disease.", errorType: "knowledge" },
        { text: "Temporal artery biopsy", why: "Giant cell arteritis is a disease of older adults.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Classical trigeminal neuralgia has no deficit; any abnormal sign needs imaging.",
      rule: "Neuralgia plus numbness: scan.",
    },
  },
  levels: {
    "Vascular loop, plaque or tumour at the trigeminal root": { beginner: "Something presses on the face nerve near the brain" },
    "Focal demyelination of the sensory root": { beginner: "A patch of the nerve loses its insulation" },
    "Ectopic firing and cross-talk between touch and pain fibres": { beginner: "Touch signals jump onto pain fibres" },
    "Paroxysms of unilateral electric-shock facial pain": { beginner: "Sudden shocks of pain on one side of the face" },
    "Trigger zones: light touch, chewing, talking, cold wind": { beginner: "Light touch, eating or a breeze sets it off" },
    "MRI: neurovascular contact, or a plaque or tumour": { beginner: "A scan may show the cause" },
    "Weight loss, depression and suicide risk": { beginner: "Not eating, low mood and despair" },
    "Treatment harms: carbamazepine toxicity, facial numbness after surgery": { beginner: "Side effects of tablets and operations" },
  },
  enquiry: {
    opening: "A vessel touching the trigeminal root is found on the painless side of many patients, and in many people who never have facial pain at all.",
    questions: [
      {
        question: "If a vessel pressing on the nerve is the cause, why do so many people with the same contact have no pain?",
        status: "debated",
        answer: {
          beginner: "Simply touching the nerve does not seem to be enough. The vessel probably has to dent or wear the nerve at a sensitive spot, and some nerves may be more excitable than others.",
          student: "Imaging studies find simple neurovascular contact frequently on asymptomatic sides, whereas contact with root displacement or atrophy is much more specific for the painful side. Location at the root entry zone, arterial rather than venous contact, and individual differences in sodium channel behaviour are proposed modifiers.",
          advanced: "The ignition hypothesis explains paroxysms, triggers and refractory periods, and pain relief after decompression supports a peripheral generator. It struggles with cases that have no contact, with recurrence after technically successful surgery, and with continuous background pain, which suggest additional central mechanisms. Rare familial cases and reported ion channel variants hint at intrinsic excitability, but their contribution is unproven.",
        },
        discriminate: "If morphological root change rather than contact is what matters, its presence on imaging should predict surgical outcome better than contact alone; surgical series suggest it does.",
        limits: "Surgical outcome data are mostly observational, without sham-controlled trials.",
        claims: ["PNS-TN-010"],
      },
    ],
  },
  sources: [S.cg173, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-TN-010", text: "Trigeminal anatomy and divisions; neurovascular compression, focal demyelination and the ignition and ephaptic transmission hypothesis; clinical features, triggers and refractory period; classical, secondary and idiopathic types; red flags for multiple sclerosis or tumour; differential diagnosis including giant cell arteritis; adverse effects of carbamazepine including the HLA-B*1502 association; psychological burden; imaging findings in asymptomatic people. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-TN-001", text: "NICE CG173 (adults, non-specialist settings): offer a choice of amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain other than trigeminal neuralgia, switching to another of the four if ineffective or not tolerated; tramadol only as acute rescue; capsaicin cream for localised pain in people avoiding oral treatment; do not start cannabis extract, capsaicin patch, lacosamide, lamotrigine, levetiracetam and similar without specialist advice; offer carbamazepine first for trigeminal neuralgia (following MHRA pregnancy advice) and seek specialist advice or refer early if it fails, is not tolerated or is contraindicated; consider a pain or condition-specific service for severe or limiting pain; review early after starting and regularly.", source: "nice-cg173", locator: "Recommendations 1.1.1-1.1.14", review: "unreviewed" },
    { id: "PNS-TN-020", text: "Dental assessment, MRI indications, ESR or CRP for giant cell arteritis, HLA-B*1502 testing and monitoring on carbamazepine, oxcarbazepine and other specialist medicines, microvascular decompression and ablative procedures. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
