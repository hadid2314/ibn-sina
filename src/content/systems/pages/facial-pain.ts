import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Facial pain: how the trigeminal nerve carries pain from the face, sinuses, teeth and jaw joint, and how to tell
 * sinusitis, dental pain, trigeminal neuralgia, temporomandibular disorder, herpes zoster and giant cell arteritis
 * apart, with the emergencies (giant cell arteritis, orbital and intracranial spread). Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance.
 */
export const facialPain: TopicPage = {
  slug: "facial-pain",
  vignette: {
    text:
      "A 63-year-old woman has had attacks of severe pain in her right cheek and lower jaw for two months. Each attack lasts a few seconds, feels like an electric shock and comes in runs, set off by brushing her teeth, a cold breeze or touching her upper lip. Between attacks she is pain-free. She has no nasal symptoms, sensation in her face is normal and the rest of the neurological examination is normal. A dentist found no dental cause.",
    question: "What is the most likely cause, and what is the first treatment?",
    reveal:
      "Trigeminal neuralgia in the maxillary and mandibular divisions. Brief, shock-like, unilateral paroxysms triggered by light touch, with normal sensation between attacks, are typical. The usual cause is a blood vessel compressing the trigeminal root near the brainstem, causing focal demyelination. The first-line treatment is carbamazepine. Features such as sensory loss, young age, bilateral pain or other neurological signs would point to a secondary cause (multiple sclerosis or a tumour) and need MRI and specialist referral.",
  },
  summary: {
    beginner:
      "Pain in the face can come from the sinuses, the teeth, the jaw joint, the nerve that supplies the face, or, in older people, inflamed arteries. The type of pain gives the biggest clue: short electric shocks suggest a nerve problem; a dull ache with a blocked nose suggests sinuses; pain on chewing suggests the jaw or arteries. A new headache with jaw pain in someone over 50 needs urgent treatment to protect their sight.",
    student:
      "Facial sensation is carried by the trigeminal nerve (V1 ophthalmic, V2 maxillary, V3 mandibular). Causes: acute or chronic rhinosinusitis (pressure, nasal obstruction, purulent discharge, reduced smell), dental (pulpitis, abscess: pain with hot, cold or biting), temporomandibular disorder (pain in front of the ear on chewing, clicking, limited opening), trigeminal neuralgia (seconds-long electric shocks triggered by touch), herpes zoster and postherpetic neuralgia (burning pain in a dermatome, vesicles), giant cell arteritis (GCA; over 50, temporal headache, jaw claudication, scalp tenderness, raised erythrocyte sedimentation rate (ESR) and C-reactive protein (CRP)), and less often cluster headache, salivary gland disease and malignancy. GCA is an emergency because of sudden permanent visual loss.",
    advanced:
      "Facial pain without nasal symptoms or endoscopic or CT evidence of sinus disease is rarely sinusitis, even when the person believes it is; persistent idiopathic facial pain and midfacial segment pain are recognised alternatives. Classical trigeminal neuralgia is linked to neurovascular compression with morphological change of the root on MRI, but compression is also seen in people without pain, so the relation is not simply causal.",
  },
  normal: {
    beginner: "One main nerve on each side carries feeling from the face, teeth, sinuses and jaw to the brain.",
    student:
      "The trigeminal nerve's three divisions supply the skin of the face, the nasal and sinus mucosa, the teeth and gums, and the temporomandibular joint (TMJ) and muscles of mastication. Its sensory fibres synapse in the trigeminal nuclei of the brainstem; the spinal trigeminal nucleus, which carries pain, converges with upper cervical inputs.",
    advanced: "Convergence of trigeminal and upper cervical afferents in the trigeminocervical complex explains referral of pain between the face, head and neck, and why dental, sinus and TMJ pain are often poorly localised.",
  },
  keyPoints: [
    "Seconds-long electric shocks triggered by touch, normal sensation: trigeminal neuralgia; carbamazepine first.",
    "Over 50 with new headache, jaw claudication or scalp tenderness: treat as GCA now to protect vision.",
    "Sinus pain comes with nasal obstruction, discharge or reduced smell; without them, think of other causes.",
    "Pain in front of the ear on chewing with clicking: temporomandibular disorder.",
    "Sensory loss, bilateral symptoms or other neurological signs: image for a secondary cause.",
  ],
  mechanism: [
    {
      id: "v",
      kind: "trigger",
      label: "Trigeminal afferents carry pain from face, sinuses, teeth and jaw",
      why: {
        beginner: "Pain signals from the face all travel along the same main nerve, so different problems can feel alike.",
        student: "Nociceptors in skin, sinus mucosa, dental pulp, TMJ and arteries send signals through V1 to V3 to the spinal trigeminal nucleus.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "sinus",
      kind: "process",
      label: "Blocked, inflamed sinuses build pressure (rhinosinusitis)",
      from: [{ id: "v", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Swollen sinuses trap mucus and cause a dull, full pain over the cheeks or forehead.",
        student: "Ostial obstruction traps infected secretions; pain over the cheek, forehead or between the eyes, worse bending forward, with obstruction, discoloured discharge and reduced smell.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "dental",
      kind: "process",
      label: "Pulp or periapical inflammation in a tooth (dental pain)",
      from: [{ id: "v", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "A decayed or infected tooth can cause pain that spreads across the face.",
        student: "Pulpitis gives pain provoked by hot, cold or sweet; a periapical abscess gives constant throbbing pain, tenderness on biting and sometimes facial swelling.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "tn",
      kind: "process",
      label: "Vessel compression demyelinates the trigeminal root (trigeminal neuralgia)",
      from: [{ id: "v", verb: "misfires when", type: "causes" }],
      predict: "Why can a light touch on the lip set off severe pain in trigeminal neuralgia?",
      why: {
        beginner: "A blood vessel presses on the nerve near the brain and wears away its insulation, so the nerve fires off sudden bursts of pain.",
        student: "Focal demyelination at the root entry zone allows ectopic and ephaptic transmission, so touch inputs trigger pain discharges. Secondary causes: multiple sclerosis plaque, cerebellopontine angle tumour.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "tmj",
      kind: "process",
      label: "Jaw joint and chewing muscles overloaded (temporomandibular disorder)",
      from: [{ id: "v", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Clenching or grinding the teeth strains the jaw joint and muscles, causing aching in front of the ear.",
        student: "Myofascial pain and disc displacement cause preauricular aching worse on chewing, clicking, limited opening and tender masseter and temporalis; often linked to bruxism and stress.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "gca",
      kind: "process",
      label: "Granulomatous inflammation of cranial arteries (giant cell arteritis)",
      from: [{ id: "v", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "In older people, inflamed arteries in the head cause headache, scalp tenderness and jaw pain on chewing.",
        student: "Large-vessel vasculitis of branches of the external carotid and the ophthalmic artery; over 50, new temporal headache, scalp tenderness, jaw claudication, systemic upset, often with polymyalgia rheumatica.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "shock",
      kind: "symptom",
      label: "Seconds-long electric shocks triggered by touch, normal sensation between",
      from: [{ id: "tn", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Very short, very severe shocks of pain, often set off by eating, talking or touching the face.",
        student: "Unilateral paroxysms in V2 or V3 (V1 less often), lasting a fraction of a second to two minutes, with refractory periods. Persistent sensory loss suggests a secondary cause.",
      },
      claims: ["ENP-FAP-010"],
    },
    {
      id: "esr",
      kind: "lab",
      label: "Raised ESR and CRP; temporal artery ultrasound or biopsy changes",
      from: [{ id: "gca", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation, and a scan or a small sample of the artery confirms it.",
        student: "Inflammatory markers are usually raised; temporal artery ultrasound (halo sign) or biopsy (granulomatous inflammation, possibly with skip lesions) confirms. Treatment should not wait for confirmation.",
      },
      claims: ["ENP-FAP-020"],
    },
    {
      id: "vision",
      kind: "complication",
      label: "Sudden visual loss, or orbital and intracranial spread of infection",
      from: [
        { id: "gca", verb: "can occlude the ophthalmic circulation, causing", type: "risk" },
        { id: "sinus", verb: "can spread, causing", type: "risk" },
      ],
      why: "GCA can cause anterior ischaemic optic neuropathy with sudden, often permanent, visual loss. Sinus infection can spread to the orbit (periorbital and orbital cellulitis) or intracranially (meningitis, abscess, venous sinus thrombosis); dental infection can spread to the deep neck spaces.",
      claims: ["ENP-FAP-010"],
    },
  ],
  mindMap: [
    { label: "Nose and sinuses", items: ["Acute rhinosinusitis", "Chronic rhinosinusitis", "Sinonasal tumour"] },
    { label: "Teeth and jaw", items: ["Pulpitis", "Dental abscess", "Temporomandibular disorder", "Salivary gland stone or infection"] },
    { label: "Nerve", items: ["Trigeminal neuralgia", "Herpes zoster and postherpetic neuralgia", "Persistent idiopathic facial pain", "Multiple sclerosis"] },
    { label: "Vascular and headache", items: ["Giant cell arteritis", "Cluster headache", "Migraine"] },
    { label: "Red flags", items: ["Over 50 with jaw claudication or visual symptoms", "Periorbital swelling or reduced eye movements", "Facial numbness or cranial nerve deficit", "Unilateral nasal obstruction with bleeding", "Fever with spreading facial swelling"] },
    { label: "Key tests", items: ["Nasal and dental examination", "Cranial nerve examination", "ESR and CRP", "Temporal artery ultrasound or biopsy", "CT sinuses", "MRI head"] },
  ],
  presentation: {
    symptoms: [
      { text: "Dull pressure over cheeks or forehead with blocked nose, discoloured discharge and reduced smell", node: "sinus", presents: ["nasal-obstruction", "ear-and-nasal-discharge", "anosmia"] },
      { text: "Toothache worse with hot, cold or biting", node: "dental" },
      { text: "Seconds-long shocks of pain triggered by touching the face, eating or talking", node: "shock" },
      { text: "Aching in front of the ear on chewing, jaw clicking, morning stiffness", node: "tmj", presents: ["painful-ear"] },
      { text: "New headache, scalp tenderness and jaw pain on chewing in someone over 50", node: "gca", presents: ["headache"] },
      { text: "Blurred or lost vision, or double vision", node: "vision", presents: ["vision-change-loss-acute-and-gradual", "diplopia"] },
    ],
    signs: [
      { text: "Nasal mucosal swelling or pus; tenderness over the sinuses", node: "sinus" },
      { text: "Tender, thickened or pulseless temporal artery", node: "gca" },
      { text: "Tender masseter and temporalis, deviated or limited jaw opening", node: "tmj" },
      { text: "Normal facial sensation between attacks", node: "shock" },
      { text: "Periorbital swelling, proptosis or painful, reduced eye movements", node: "vision", presents: ["facial-periorbital-swelling"] },
    ],
    labs: [
      { text: "Raised ESR and CRP; anaemia and raised platelets in GCA", node: "esr", claims: ["ENP-FAP-020"] },
      { text: "Halo sign on temporal artery ultrasound", node: "esr", claims: ["ENP-FAP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the pain's timing and triggers; examination of nose, mouth and teeth, TMJ, temporal arteries, eyes and cranial nerves",
        shows: {
          beginner: "Finds out what the pain is like and looks at the nose, teeth, jaw and eyes.",
          student: "Paroxysmal versus constant; triggers; nasal signs; dental tenderness; TMJ signs; temporal artery tenderness; visual acuity and fields; trigeminal sensation and corneal reflex.",
        },
        node: "v",
        claims: ["ENP-FAP-020"],
      },
      { test: "ESR and CRP (and full blood count) in anyone over 50 with new head or facial pain", shows: "Raised inflammatory markers support GCA.", node: "esr", claims: ["ENP-FAP-003", "ENP-FAP-020"] },
    ],
    confirmatory: [
      { test: "Urgent temporal artery ultrasound or biopsy through a fast-track GCA pathway", shows: "Halo sign or granulomatous arteritis.", node: "esr", claims: ["ENP-FAP-003", "ENP-FAP-020"] },
      { test: "Nasendoscopy (ENT), and CT sinuses for chronic or complicated sinus disease", shows: "Mucosal disease or polyps; orbital or intracranial spread when contrast-enhanced.", node: "sinus", claims: ["ENP-FAP-020"] },
    ],
    definitive: [
      { test: "MRI head for trigeminal neuralgia with atypical features or before surgery", shows: "Neurovascular compression, multiple sclerosis plaques or a cerebellopontine angle tumour.", node: "tn", claims: ["ENP-FAP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected GCA: start high-dose oral corticosteroid the same day without waiting for tests, and refer urgently to the specialist GCA service; visual symptoms need same-day ophthalmology", claims: ["ENP-FAP-003", "ENP-FAP-020"] },
      { action: "Periorbital swelling, reduced eye movements or neurological signs with sinusitis: admit for IV antibiotics, imaging and ENT and ophthalmology review", claims: ["ENP-FAP-004", "ENP-FAP-020"] },
    ],
    firstLine: [
      { action: "Trigeminal neuralgia: carbamazepine, started low and increased; refer if it fails, is not tolerated, or features are atypical", claims: ["ENP-FAP-002", "ENP-FAP-020"] },
      { action: "Acute sinusitis: analgesia and saline; intranasal corticosteroid if prolonged; antibiotics only if severe or bacterial features", claims: ["ENP-FAP-004", "ENP-FAP-020"] },
      { action: "Temporomandibular disorder: explanation, soft diet, jaw rest, heat, simple analgesia, address clenching; dental review for a splint if persistent", claims: ["ENP-FAP-001", "ENP-FAP-020"] },
    ],
    definitive: [
      { action: "Dental pain: dental review for treatment of the pulp or drainage of an abscess", claims: ["ENP-FAP-020"] },
      { action: "Refractory trigeminal neuralgia: neurosurgical options such as microvascular decompression or ablative procedures", claims: ["ENP-FAP-020"] },
    ],
    escalation: [
      { action: "Herpes zoster in the ophthalmic division (especially with nose-tip involvement): antiviral promptly and same-day eye assessment. Spreading dental infection with trismus or airway symptoms: emergency maxillofacial referral", claims: ["ENP-FAP-020"] },
    ],
  },
  reasoning: [
    { answer: "The trigeminal nerve carries pain from the face, sinuses, teeth, jaw joint and cranial arteries; its convergence with cervical input makes facial pain poorly localised." },
    { answer: "Sinus pressure, dental inflammation, trigeminal root demyelination, jaw joint overload, viral nerve injury or arteritis activates those fibres." },
    { answer: "Pain with eating, talking or sleep disturbance; visual loss in GCA; orbital, intracranial or deep neck spread of infection." },
    { answer: "Timing (seconds versus constant), triggers, nasal symptoms, relation to chewing, age, rash, visual or systemic symptoms." },
    { answer: "Common: dental pain, sinusitis, temporomandibular disorder. Dangerous: giant cell arteritis, orbital or intracranial spread of sinusitis, spreading dental infection, herpes zoster ophthalmicus, tumours and multiple sclerosis behind secondary trigeminal neuralgia." },
    { answer: "Over 50 with jaw claudication or visual symptoms, periorbital swelling, cranial nerve deficit, unilateral nasal obstruction with bleeding, fever with spreading swelling." },
    { answer: "Protect vision first in suspected GCA, treat infection by source, use carbamazepine for trigeminal neuralgia and conservative care for TMJ pain." },
    { answer: "Raised inflammatory markers or a positive ultrasound confirm GCA; atypical neuralgia needs MRI; sinus complications need imaging and surgery." },
  ],
  twist: {
    change: "A 74-year-old man has two weeks of right temple headache, aching in his jaw after chewing for a few minutes, and this morning blurred vision in his right eye.",
    consequence: "Giant cell arteritis with visual involvement. Start high-dose corticosteroid immediately and arrange same-day ophthalmology and GCA specialist review; do not wait for ESR, ultrasound or biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why light touch to the upper lip can trigger severe pain in trigeminal neuralgia.",
      prompt: "What has happened to the myelin at the trigeminal root?",
      keyPoints: ["Blood vessel compresses root entry zone", "Focal demyelination", "Ectopic impulse generation", "Cross-talk (ephaptic transmission) between touch and pain fibres", "Touch triggers a pain discharge"],
      model: "Neurovascular compression at the trigeminal root entry zone causes focal demyelination. Demyelinated axons fire ectopically and transmit across to neighbouring fibres, so impulses from light touch fibres spill into pain fibres and trigger a burst of severe, shock-like pain.",
      rule: "Stripped insulation, crossed wires.",
    },
    q2: {
      kind: "recognition",
      stem: "A 71-year-old woman has new left-sided headache, a tender scalp, pain in her jaw after chewing for a few minutes, and shoulder stiffness. She is tired and has lost weight.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Over 50", "New temporal headache and scalp tenderness", "Jaw claudication", "Polymyalgic symptoms and systemic upset", "Giant cell arteritis"],
      model: "Giant cell arteritis, with polymyalgia rheumatica. Start high-dose corticosteroid the same day, check ESR and CRP, and refer urgently for temporal artery ultrasound or biopsy; the danger is sudden visual loss.",
      answerLabel: "Giant cell arteritis",
      rule: "Over 50, jaw claudication: steroids before tests.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has aching in front of his right ear for three months, worse when chewing and in the morning, with a click on opening his mouth. His partner says he grinds his teeth at night. Otoscopy is normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Temporomandibular disorder", why: "Correct. Preauricular pain on chewing, clicking and bruxism with a normal ear." },
        { text: "Trigeminal neuralgia", why: "Gives brief electric shocks, not a constant ache with clicking.", errorType: "discrimination" },
        { text: "Otitis media", why: "Otoscopy is normal and there is no fever or hearing loss.", errorType: "reading" },
        { text: "Giant cell arteritis", why: "Very unlikely under 50; jaw claudication is ischaemic, not joint clicking.", errorType: "threshold" },
        { text: "Maxillary sinusitis", why: "No nasal symptoms, and pain is in front of the ear, not over the cheek.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Pain localised to the joint and muscles of chewing, with clicking and bruxism, is a temporomandibular disorder; ear pain with a normal ear is often referred from the TMJ.",
      rule: "Clicks and hurts on chewing: the jaw joint.",
    },
    q4: {
      kind: "investigation",
      stem: "A 32-year-old woman has brief shock-like pains in the left forehead and cheek. She also has numbness over the left cheek, and two years ago had an episode of blurred vision in one eye that recovered.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "MRI brain", why: "Correct. Young age, sensory loss and a past optic neuritis-like episode suggest multiple sclerosis or a structural cause." },
        { text: "CT sinuses", why: "There are no sinus symptoms.", errorType: "application" },
        { text: "ESR and CRP alone", why: "GCA is unlikely at 32 and would not explain the sensory loss.", errorType: "threshold" },
        { text: "Dental radiographs", why: "The neurological features point away from the teeth.", errorType: "discrimination" },
        { text: "No investigation; start carbamazepine", why: "Atypical features need imaging before attributing pain to classical neuralgia.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Trigeminal neuralgia with sensory loss, young age or other neurological history suggests a secondary cause, most often multiple sclerosis; MRI is needed.",
      rule: "Neuralgia plus numbness or youth: scan.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man has typical trigeminal neuralgia in his right cheek with normal examination and no red flags.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Carbamazepine", why: "Correct. The established first-line drug for trigeminal neuralgia." },
        { text: "Codeine", why: "Opioids are ineffective for neuralgic paroxysms.", errorType: "knowledge" },
        { text: "Amoxicillin", why: "There is no infection.", errorType: "mechanism" },
        { text: "Microvascular decompression", why: "Surgery is for pain that does not respond to or tolerate drug treatment.", errorType: "sequencing" },
        { text: "High-dose prednisolone", why: "This is for GCA, not neuralgia.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Carbamazepine stabilises the hyperexcitable demyelinated fibres; refer if it fails or is not tolerated.",
      rule: "Trigeminal neuralgia: carbamazepine first.",
    },
  },
  levels: {
    "Trigeminal afferents carry pain from face, sinuses, teeth and jaw": { beginner: "One nerve carries pain from the face" },
    "Blocked, inflamed sinuses build pressure (rhinosinusitis)": { beginner: "Blocked sinuses cause pressure" },
    "Pulp or periapical inflammation in a tooth (dental pain)": { beginner: "A bad tooth" },
    "Vessel compression demyelinates the trigeminal root (trigeminal neuralgia)": { beginner: "A pressed nerve fires off pain" },
    "Jaw joint and chewing muscles overloaded (temporomandibular disorder)": { beginner: "A strained jaw joint" },
    "Granulomatous inflammation of cranial arteries (giant cell arteritis)": { beginner: "Inflamed arteries in the head" },
    "Seconds-long electric shocks triggered by touch, normal sensation between": { beginner: "Short electric shocks of pain" },
    "Raised ESR and CRP; temporal artery ultrasound or biopsy changes": { beginner: "Tests show inflamed arteries" },
    "Sudden visual loss, or orbital and intracranial spread of infection": { beginner: "Loss of sight or spreading infection" },
  },
  enquiry: {
    opening: "Many people with facial pain are sure they have sinusitis, yet their sinuses look normal on scans.",
    questions: [
      {
        question: "Why do many people with long-standing facial pain have normal sinuses?",
        status: "debated",
        answer: {
          beginner: "The face shares nerves with the head and neck, so pain can be felt over the sinuses even when the sinuses are healthy.",
          student: "Midfacial segment pain and persistent idiopathic facial pain are thought to reflect altered pain processing in the trigeminal system, similar to tension-type headache, rather than sinus disease. Sinus surgery does not help them.",
          advanced: "Central sensitisation, convergence in the trigeminocervical complex and psychological factors have all been proposed; the classification of these conditions and the best treatment are not settled.",
        },
        discriminate: "Do people with facial pain and normal sinus CT show markers of central sensitisation (for example widespread lowered pain thresholds) more often than people with proven sinusitis?",
        limits: "Incidental mucosal thickening on CT is common in people without symptoms, which blurs the line between sinus disease and coincidence.",
        claims: ["ENP-FAP-010"],
      },
    ],
  },
  sources: [S.ng79, S.cksGCA, S.cg173, S.cksTMD, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-FAP-010", text: "Trigeminal innervation of the face and convergence with cervical afferents; mechanisms and features of rhinosinusitis, dental pain, trigeminal neuralgia (neurovascular compression and demyelination; secondary causes), temporomandibular disorder, herpes zoster and giant cell arteritis; complications including visual loss and orbital, intracranial and deep neck spread; midfacial segment and persistent idiopathic facial pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-FAP-001", text: "CKS temporomandibular disorders: myogenous, arthrogenous or combined; chronic if over 3 months; a common cause of chronic orofacial pain. Suspect with pain around the TMJ or masticatory muscles worse with jaw use, reproducible clicking, popping or crepitus, temporal headache worse with jaw function, or ear pain reproduced by TMJ palpation without ear disease. Biopsychosocial assessment; exclude other causes and red flags. Refer to oral and maxillofacial surgery for TMJ trauma or fracture, closed lock, recurrent dislocation, persistent or worsening symptoms, inability to manage a normal diet, or severe pain unresponsive to conservative measures. Otherwise: dental and TMJ assessment by a dentist, reassurance (usually non-progressive), soft diet, avoid parafunction, heat, massage, jaw rest, paracetamol or NSAID; consider psychology or physiotherapy.", source: "nice-cks-temporomandibular-disorders-tmds", locator: "Summary", review: "unreviewed" },
    { id: "ENP-FAP-002", text: "NICE CG173 (adults, non-specialist settings): offer a choice of amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain other than trigeminal neuralgia, switching to another of the four if ineffective or not tolerated; tramadol only as acute rescue; capsaicin cream for localised pain in people avoiding oral treatment; do not start cannabis extract, capsaicin patch, lacosamide, lamotrigine, levetiracetam and similar without specialist advice; offer carbamazepine first for trigeminal neuralgia (following MHRA pregnancy advice) and seek specialist advice or refer early if it fails, is not tolerated or is contraindicated; consider a pain or condition-specific service for severe or limiting pain; review early after starting and regularly.", source: "nice-cg173", locator: "Recommendations 1.1.1-1.1.14", review: "unreviewed" },
    { id: "ENP-FAP-003", text: "Giant cell arteritis is a granulomatous vasculitis of medium and large arteries, usually over 50; cranial disease involves extracranial carotid branches and large-vessel disease the aorta and its branches. Complications: vision loss, aortic aneurysm, dissection and stenosis, stroke. Suspect at 50 or over with new headache, temporal artery abnormalities, visual disturbance, scalp tenderness, jaw or tongue claudication, systemic features, PMR features or large-vessel signs. New vision loss or diplopia: same-day ophthalmology (the specialist may advise a one-off high-dose steroid in primary care). Without visual involvement: urgent specialist discussion and fast-track referral, and start oral prednisolone 40 to 60 mg daily if strongly suspected; FBC, ESR and CRP before or straight after starting, without delaying referral. Specialist follow-up, tapering once in remission, monitoring for relapse and steroid adverse effects; reconsider the diagnosis if no rapid response.", source: "nice-cks-giant-cell-arteritis", locator: "CKS Giant cell arteritis: Summary", review: "unreviewed" },
    { id: "ENP-FAP-004", text: "NG79 (acute sinusitis): usual course 2 to 3 weeks; no antibiotic for symptoms of 10 days or less. Around 10 days or more without improvement: consider a high-dose nasal corticosteroid for 14 days (12 and over) and no antibiotic or a back-up antibiotic (use if no improvement within 7 days or worse). Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or intraorbital, periorbital or intracranial complications. Adults: phenoxymethylpenicillin 5 days first choice; co-amoxiclav if very unwell or high risk; doxycycline or clarithromycin if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen; little evidence for saline or decongestants.", source: "nice-ng79", locator: "Recommendations 1.1.1 to 1.1.9, 1.2.1 (table 1), 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "ENP-FAP-020", text: "Focused history and examination of nose, teeth, TMJ, temporal arteries, eyes and cranial nerves; ESR and CRP in those over 50; fast-track temporal artery ultrasound or biopsy; nasendoscopy and CT sinuses; MRI for atypical trigeminal neuralgia; same-day high-dose corticosteroid for suspected GCA without waiting for tests; admission for complicated sinusitis; carbamazepine for trigeminal neuralgia; conservative sinusitis care; conservative TMJ care and splints; dental treatment; microvascular decompression or ablation; antivirals and eye assessment for ophthalmic zoster; emergency referral for spreading dental infection. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
