import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neck pain and stiffness: how the cervical spine and meninges produce pain and stiffness, and how to separate
 * mechanical neck pain and radiculopathy from cervical myelopathy, meningism (meningitis, subarachnoid haemorrhage),
 * cervical artery dissection, infection, malignancy and unstable injury. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const neckPainStiffness: TopicPage = {
  slug: "neck-pain-stiffness",
  vignette: {
    text:
      "A 19-year-old university student is brought to the emergency department by her flatmate. Since the morning she has had a worsening headache, fever and vomiting, and she says her neck is too stiff to bend forward. Light hurts her eyes. She is drowsy, temperature 39.1 °C, heart rate 124 per minute, blood pressure 92/54 mmHg, and there are a few non-blanching spots on her legs.",
    question: "What is causing her neck stiffness, and what must be done first?",
    reveal:
      "Bacterial meningitis with meningococcal sepsis. Inflammation of the meninges makes stretching them painful, so the neck muscles protectively resist flexion (meningism). A non-blanching rash and hypotension mean septicaemia. Give IV antibiotics immediately (a third-generation cephalosporin such as ceftriaxone) after blood cultures, without waiting for imaging or lumbar puncture, resuscitate with fluids and call senior and critical care help. Lumbar puncture is deferred while she is shocked. Public health must be informed so close contacts can receive prophylaxis.",
  },
  summary: {
    beginner:
      "Most neck pain comes from strained muscles and stiff joints and settles within weeks. A trapped nerve can send pain and tingling down the arm, and wear in the neck can squeeze the spinal cord, causing clumsy hands and unsteady walking. A stiff neck with fever, headache and dislike of light can mean meningitis, and a sudden severe headache with a stiff neck can mean bleeding around the brain. Both are emergencies.",
    student:
      "Separate mechanical neck pain (strain, cervical spondylosis, whiplash), cervical radiculopathy (disc or osteophyte compressing a root: dermatomal arm pain, myotomal weakness, reflex loss), cervical myelopathy (cord compression: clumsy hands, gait disturbance, upper motor neurone signs), meningism (meningitis, subarachnoid haemorrhage (SAH)), cervical artery dissection (neck pain and headache with stroke symptoms or Horner syndrome), and serious structural causes (fracture after trauma, discitis or epidural abscess, metastases, atlantoaxial instability in rheumatoid arthritis). Red flags: fever, thunderclap headache, neurological deficit, trauma, past cancer, immunosuppression, weight loss. Mechanical pain needs no imaging; meningism needs immediate antibiotics or CT; myelopathy and suspected injury need MRI or CT.",
    advanced:
      "Classical meningeal signs (Kernig and Brudzinski) have low sensitivity, so their absence does not exclude meningitis, while neck stiffness in older adults may be due to cervical spondylosis or parkinsonism rather than meningism. Cervical myelopathy progresses insidiously and is often misattributed to carpal tunnel syndrome or ageing, delaying decompression. Clinical decision rules for imaging after neck trauma apply only to alert, stable patients.",
  },
  normal: {
    beginner: "The neck is seven small bones with discs between them, held by muscles and ligaments, protecting the spinal cord and the nerves to the arms. The brain and cord are covered by thin layers called the meninges.",
    student:
      "Pain-sensitive structures include facet joints, discs, ligaments, muscles, nerve roots and the dura and meninges. Cervical roots C5 to C8 and T1 supply the upper limb. Flexing the neck stretches the spinal meninges, which is painful when they are inflamed or contain blood.",
    advanced: "Upper cervical afferents converge with trigeminal afferents in the trigeminocervical nucleus, so neck pathology refers to the head and some headaches are felt in the neck.",
  },
  keyPoints: [
    "Neck stiffness with fever, headache or rash: meningitis; antibiotics immediately.",
    "Sudden severe headache with neck stiffness: subarachnoid haemorrhage until proven otherwise.",
    "Dermatomal arm pain with reflex loss: cervical radiculopathy.",
    "Clumsy hands, unsteady gait and brisk reflexes: cervical myelopathy; MRI.",
    "Neck pain and headache with Horner syndrome or stroke symptoms: cervical artery dissection.",
  ],
  mechanism: [
    {
      id: "struct",
      kind: "trigger",
      label: "Pain-sensitive cervical structures and the meninges",
      why: {
        beginner: "Muscles, joints, discs, nerves and the coverings of the brain and cord can all cause neck pain.",
        student: "Facet joints, discs, ligaments and muscles give local and referred pain; roots give radicular pain; the cord gives myelopathy; meninges give meningism when inflamed or irritated by blood.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "mech",
      kind: "process",
      label: "Muscle strain, facet joint and disc degeneration (mechanical neck pain)",
      from: [{ id: "struct", verb: "are irritated when", type: "causes" }],
      why: {
        beginner: "Strained muscles or worn joints make the neck sore and stiff.",
        student: "Posture, sudden movement (whiplash) and cervical spondylosis cause pain that varies with movement, sometimes referred to the shoulder or head, without neurological deficit.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "compress",
      kind: "process",
      label: "Disc or osteophyte compresses a root or the cord (radiculopathy, myelopathy)",
      from: [{ id: "struct", verb: "are compressed when", type: "causes" }],
      predict: "Why does cervical cord compression cause brisk reflexes in the legs but may reduce one reflex in the arm?",
      why: {
        beginner: "A bulging disc or bony spur pinches a nerve to the arm or squeezes the spinal cord.",
        student: "Root compression (commonly C6 or C7) gives dermatomal pain, numbness and lower motor neurone signs at that level. Canal narrowing compresses the cord, causing upper motor neurone signs below it.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "mening",
      kind: "process",
      label: "Infection or blood inflames the meninges (meningitis, subarachnoid haemorrhage)",
      from: [{ id: "struct", verb: "are inflamed when", type: "causes" }],
      why: {
        beginner: "Germs or blood around the brain irritate its covering, so bending the neck hurts.",
        student: "Bacterial (meningococcus, pneumococcus) or viral meningitis, or blood from a ruptured aneurysm, irritates the meninges; flexion stretches them, producing reflex resistance.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "serious",
      kind: "process",
      label: "Fracture, infection, tumour, instability or arterial dissection",
      from: [{ id: "struct", verb: "are damaged when", type: "causes" }],
      why: {
        beginner: "A broken neck bone, an infection or cancer in the spine, or a tear in a neck artery.",
        student: "Trauma causes fractures and ligament injury; discitis and epidural abscess occur with bacteraemia and injecting drug use; metastases destroy vertebrae; rheumatoid arthritis erodes the atlantoaxial joint; a tear in the carotid or vertebral artery wall causes pain and can embolise.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "arm",
      kind: "symptom",
      label: "Arm pain, numbness or weakness, or clumsy hands and unsteady gait",
      from: [{ id: "compress", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Shooting arm pain and tingling, or hands that fumble buttons and legs that feel unsteady.",
        student: "Radiculopathy: dermatomal pain and paraesthesia, myotomal weakness, reduced reflex at that level. Myelopathy: loss of dexterity, gait disturbance, hyperreflexia, Hoffmann sign, upgoing plantars, sometimes sphincter change.",
      },
      claims: ["MSP-NCK-010"],
    },
    {
      id: "meningism",
      kind: "sign",
      label: "Neck stiffness to flexion with headache, photophobia, fever or a rash",
      from: [{ id: "mening", verb: "is recognised by", type: "reveals" }],
      why: "Resistance to passive neck flexion, photophobia, fever, reduced consciousness and a non-blanching rash in meningococcal disease; thunderclap headache peaking within moments in SAH.",
      claims: ["MSP-NCK-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "CT, MRI, lumbar puncture and blood cultures identify the cause",
      from: [
        { id: "mening", verb: "is shown by", type: "reveals" },
        { id: "serious", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Scans and a sample of spinal fluid show infection, bleeding or damage to the spine.",
        student: "CT head for suspected SAH (lumbar puncture for xanthochromia if CT is negative and timing is appropriate); lumbar puncture and blood cultures for meningitis; MRI for myelopathy, infection or tumour; CT cervical spine after significant trauma; CT or MR angiography for dissection.",
      },
      claims: ["MSP-NCK-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Septic shock, rebleeding, stroke or cord injury",
      from: [
        { id: "mening", verb: "can cause", type: "risk" },
        { id: "serious", verb: "can cause", type: "risk" },
      ],
      why: "Meningococcal sepsis can kill within hours; an aneurysm can rebleed; dissection can cause stroke; unstable fractures, abscesses and tumours can compress the cord, causing tetraplegia.",
      claims: ["MSP-NCK-010"],
    },
  ],
  mindMap: [
    { label: "Mechanical", items: ["Muscle strain", "Cervical spondylosis", "Whiplash", "Torticollis"] },
    { label: "Neurological compression", items: ["Cervical radiculopathy", "Degenerative cervical myelopathy"] },
    { label: "Meningism", items: ["Bacterial meningitis", "Viral meningitis", "Subarachnoid haemorrhage"] },
    { label: "Serious structural and vascular", items: ["Cervical fracture", "Discitis and epidural abscess", "Metastases", "Atlantoaxial instability", "Carotid or vertebral artery dissection"] },
    { label: "Other", items: ["Polymyalgia rheumatica", "Deep neck space infection", "Referred cardiac pain"] },
    { label: "Red flags", items: ["Fever or rash", "Thunderclap headache", "Neurological deficit", "Trauma", "Past cancer", "Immunosuppression or injecting drug use", "Horner syndrome"] },
    { label: "Key tests", items: ["Blood cultures", "CT head", "Lumbar puncture", "MRI cervical spine", "CT cervical spine", "CT or MR angiography"] },
  ],
  presentation: {
    symptoms: [
      { text: "Neck pain varying with movement, no neurological symptoms", node: "mech" },
      { text: "Shooting arm pain with pins and needles", node: "arm", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Clumsy hands, dropping things, unsteady walking", node: "arm", presents: ["abnormal-gait", "unsteadiness"] },
      { text: "Fever, headache, photophobia and vomiting", node: "meningism", presents: ["headache", "fever", "vomiting"], claims: ["MSP-NCK-020"] },
      { text: "Sudden, worst-ever headache with neck stiffness", node: "meningism", presents: ["headache"] },
      { text: "Neck pain after a fall or road traffic collision", node: "serious", presents: ["minor-trauma", "major-trauma"] },
      { text: "Neck pain and headache with a droopy eyelid or stroke symptoms", node: "serious", presents: ["ptosis", "limb-weakness"] },
    ],
    signs: [
      { text: "Resistance to passive neck flexion, photophobia", node: "meningism" },
      { text: "Non-blanching rash", node: "meningism", presents: ["purpuric-petechial-rash"] },
      { text: "Dermatomal sensory loss, reduced biceps or triceps reflex", node: "arm" },
      { text: "Hyperreflexia, Hoffmann sign, upgoing plantars", node: "arm" },
      { text: "Midline cervical tenderness or a focal deficit after trauma", node: "serious" },
    ],
    labs: [
      { text: "Turbid CSF with high neutrophils, high protein and low glucose", node: "imaging", claims: ["MSP-NCK-020"] },
      { text: "Blood in the subarachnoid space on CT, or xanthochromia", node: "imaging", claims: ["MSP-NCK-020"] },
      { text: "Cord compression on MRI", node: "imaging", claims: ["MSP-NCK-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, temperature, conscious level, skin check for rash, full neurological examination",
        shows: {
          beginner: "Finds the people who are seriously ill or have nerve damage.",
          student: "Fever with meningism or rash triggers the sepsis and meningitis pathway; neurological signs separate radiculopathy from myelopathy.",
        },
        node: "meningism",
        claims: ["MSP-NCK-020"],
      },
      { test: "Blood cultures, full blood count, CRP, lactate, glucose and meningococcal PCR when meningitis is suspected", shows: "Infection and severity.", node: "imaging", claims: ["MSP-NCK-020"] },
      { test: "No imaging for mechanical neck pain without red flags", shows: "Degenerative changes are common and incidental.", node: "mech", claims: ["MSP-NCK-001", "MSP-NCK-020"] },
    ],
    confirmatory: [
      { test: "CT head for suspected SAH, then lumbar puncture if CT is negative and the history is convincing; lumbar puncture for meningitis when safe", shows: "Subarachnoid blood, xanthochromia, CSF cell count, protein, glucose and culture.", node: "imaging", claims: ["MSP-NCK-002", "MSP-NCK-020"] },
      { test: "CT cervical spine after significant trauma, guided by a decision rule", shows: "Fracture or malalignment.", node: "serious", claims: ["MSP-NCK-020"] },
    ],
    definitive: [
      { test: "MRI cervical spine for myelopathy, progressive radiculopathy, infection or tumour; CT or MR angiography for dissection or aneurysm", shows: "Cord or root compression, abscess, tumour, arterial tear, aneurysm.", node: "compress", claims: ["MSP-NCK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected bacterial meningitis or meningococcal sepsis: blood cultures, then IV antibiotics immediately without waiting for lumbar puncture or imaging; fluid resuscitation; senior and critical care help; notify public health", claims: ["MSP-NCK-003", "MSP-NCK-020"] },
      { action: "Suspected cervical spine injury: immobilise the cervical spine and image before moving it", claims: ["MSP-NCK-020"] },
      { action: "Confirmed SAH: neurosurgical referral, blood pressure management and nimodipine as directed", claims: ["MSP-NCK-002", "MSP-NCK-020"] },
    ],
    firstLine: [
      { action: "Mechanical neck pain: reassurance, keep moving, simple analgesia, short-term NSAID if suitable; physiotherapy if persistent", claims: ["MSP-NCK-001", "MSP-NCK-020"] },
      { action: "Cervical radiculopathy: analgesia including options for neuropathic pain, physiotherapy, review for progression", claims: ["MSP-NCK-001", "MSP-NCK-020"] },
    ],
    definitive: [
      { action: "Myelopathy or progressive radiculopathy: spinal surgical decompression; epidural abscess: drainage and antibiotics; dissection: antithrombotic treatment under stroke specialists", claims: ["MSP-NCK-020"] },
    ],
    escalation: [
      { action: "Critical care for septic shock or reduced consciousness; neurosurgery for SAH; spinal surgery for myelopathy, instability or abscess; stroke team for dissection", claims: ["MSP-NCK-020"] },
    ],
  },
  reasoning: [
    { answer: "The cervical spine supports the head and protects the cord and roots; the meninges cover the brain and cord and are pain-sensitive." },
    { answer: "Mechanical strain, root or cord compression, meningeal inflammation by infection or blood, or structural damage from injury, infection, tumour or dissection." },
    { answer: "Pain and stiffness; arm symptoms or myelopathy; sepsis, rebleeding, stroke or cord injury." },
    { answer: "Onset (sudden or gradual), fever, headache, arm or leg symptoms, trauma and systemic features." },
    { answer: "Common: mechanical neck pain, cervical spondylosis, radiculopathy. Dangerous: bacterial meningitis, SAH, cervical fracture, epidural abscess, cervical artery dissection, myelopathy." },
    { answer: "Fever, rash, thunderclap headache, reduced consciousness, neurological deficit, trauma, past cancer, immunosuppression." },
    { answer: "Treat meningitis before tests, image after trauma and for neurological signs, and manage mechanical pain conservatively." },
    { answer: "Fever or rash changes it to the sepsis pathway; sudden headache to CT; long-tract signs to MRI and surgery." },
  ],
  twist: {
    change: "Instead of fever, the patient developed a sudden, severe occipital headache while lifting weights, reaching its peak within a minute, followed by neck stiffness and vomiting.",
    consequence: "Subarachnoid haemorrhage is the main concern: urgent non-contrast CT head, lumbar puncture for xanthochromia if CT is negative and the timing is right, and neurosurgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with meningitis resists flexion of the neck.",
      prompt: "What happens to the spinal meninges when the neck is flexed?",
      keyPoints: ["Neck flexion stretches the meninges and roots", "Inflamed meninges are pain-sensitive", "Stretch causes pain", "Paraspinal muscles contract reflexively", "Resistance to flexion is felt"],
      model: "Flexing the neck pulls the spinal cord, roots and meninges upward, stretching them. When the meninges are inflamed by infection or blood, this stretch is painful and the neck extensors contract reflexively to prevent it, so the neck resists flexion.",
      rule: "Inflamed meninges hate being stretched.",
    },
    q2: {
      kind: "recognition",
      stem: "A 64-year-old man has a year of numb, clumsy hands, difficulty doing up buttons and unsteady walking. He has brisk reflexes in all four limbs and a positive Hoffmann sign.",
      prompt: "What is the most likely diagnosis and why does it matter?",
      keyPoints: ["Loss of hand dexterity", "Gait disturbance", "Upper motor neurone signs", "Cervical cord compression", "Progressive; needs MRI and surgical referral"],
      model: "Degenerative cervical myelopathy: spondylotic narrowing compresses the cervical cord. It is progressive and damage may be permanent, so he needs an MRI of the cervical spine and spinal surgical referral.",
      answerLabel: "Degenerative cervical myelopathy",
      rule: "Clumsy hands plus brisk reflexes: think the neck.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 42-year-old woman has neck pain radiating to her right thumb and index finger with pins and needles there. Her right biceps reflex is reduced and elbow flexion is slightly weak. Plantars are flexor.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "C6 cervical radiculopathy", why: "Correct. Thumb and index paraesthesia with reduced biceps reflex." },
        { text: "Cervical myelopathy", why: "Would give upper motor neurone signs below the level.", errorType: "discrimination" },
        { text: "Carpal tunnel syndrome", why: "Does not cause neck pain or a reduced biceps reflex.", errorType: "discrimination" },
        { text: "C8 radiculopathy", why: "C8 affects the little finger and finger flexors.", errorType: "knowledge" },
        { text: "Mechanical neck pain", why: "Would not cause neurological signs.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Dermatomal symptoms in the thumb and index finger with a reduced biceps reflex localise to the C6 root.",
      rule: "Root signs at one level: radiculopathy.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old has a sudden, severe headache that peaked within a minute, with neck stiffness. Neurological examination is normal.",
      lead: "What is the first investigation?",
      options: [
        { text: "Non-contrast CT head", why: "Correct. Most sensitive soon after onset for subarachnoid blood." },
        { text: "Lumbar puncture first", why: "Follows a negative CT at the appropriate time.", errorType: "sequencing" },
        { text: "MRI cervical spine", why: "Does not answer the question of SAH.", errorType: "application" },
        { text: "Cervical spine radiograph", why: "No trauma; does not show SAH.", errorType: "application" },
        { text: "Discharge with analgesia", why: "Thunderclap headache needs investigation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Thunderclap headache with neck stiffness is SAH until excluded: CT head first, then lumbar puncture if CT is negative.",
      rule: "Thunderclap: CT first.",
    },
    q5: {
      kind: "management",
      stem: "A 20-year-old has fever, neck stiffness, confusion and a spreading non-blanching rash. Blood pressure is low.",
      lead: "What is the most appropriate first step after blood cultures?",
      options: [
        { text: "IV antibiotics immediately with fluid resuscitation", why: "Correct. Meningococcal sepsis kills fast; treat without delay." },
        { text: "CT head before antibiotics", why: "Imaging must not delay antibiotics.", errorType: "sequencing" },
        { text: "Lumbar puncture before antibiotics", why: "Unsafe in shock and delays treatment.", errorType: "sequencing" },
        { text: "Oral antibiotics and review", why: "Inadequate for a life-threatening infection.", errorType: "threshold" },
        { text: "Wait for meningococcal PCR", why: "Results take too long.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In suspected meningococcal sepsis, IV antibiotics and resuscitation come first; investigations follow.",
      rule: "Rash, fever, stiff neck: antibiotics now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Pain-sensitive cervical structures and the meninges": { beginner: "Parts of the neck that can hurt" },
    "Muscle strain, facet joint and disc degeneration (mechanical neck pain)": { beginner: "Strained or worn neck" },
    "Disc or osteophyte compresses a root or the cord (radiculopathy, myelopathy)": { beginner: "A pinched nerve or squeezed cord" },
    "Infection or blood inflames the meninges (meningitis, subarachnoid haemorrhage)": { beginner: "Infection or bleeding around the brain" },
    "Fracture, infection, tumour, instability or arterial dissection": { beginner: "Serious damage in the neck" },
    "Arm pain, numbness or weakness, or clumsy hands and unsteady gait": { beginner: "Arm symptoms or clumsy hands" },
    "Neck stiffness to flexion with headache, photophobia, fever or a rash": { beginner: "Stiff neck with fever or headache" },
    "CT, MRI, lumbar puncture and blood cultures identify the cause": { beginner: "Scans and tests find the cause" },
    "Septic shock, rebleeding, stroke or cord injury": { beginner: "Life-threatening complications" },
  },
  enquiry: {
    opening: "Degenerative changes are found on neck scans of most older adults, yet only a few develop cord compression symptoms.",
    questions: [
      {
        question: "Why do some people with a narrowed cervical canal develop myelopathy while others do not?",
        status: "debated",
        answer: {
          beginner: "How narrow the canal is matters, but so does how much the neck moves and how well the cord tolerates being pressed.",
          student: "Static narrowing, dynamic compression during flexion and extension, and ischaemia of the cord all contribute; a congenitally narrow canal raises risk.",
          advanced: "Which patients with mild or asymptomatic compression will progress is uncertain, and the balance between watchful waiting and early surgery for mild myelopathy is debated.",
        },
        discriminate: "Do dynamic imaging or cord signal changes predict progression in people with asymptomatic compression?",
        limits: "Natural history cohorts are small and follow-up periods are limited.",
        claims: ["MSP-NCK-010"],
      },
    ],
  },
  sources: [S.ng240, S.ng228, S.cksNeckRadic, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-NCK-010", text: "Pain-sensitive cervical structures and meninges; mechanical neck pain, whiplash and spondylosis; cervical radiculopathy and degenerative cervical myelopathy; meningeal irritation in meningitis and subarachnoid haemorrhage; cervical fracture, discitis, epidural abscess, metastases, atlantoaxial instability and arterial dissection; complications; natural history of cord compression. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-NCK-001", text: "CKS cervical radiculopathy: usually from disc herniation or spondylosis; most improve whatever the treatment (about 88% within 4 weeks without surgery). Exclude red flags; Spurling, arm squeeze and axial traction tests together raise the likelihood. X-rays and other imaging are not normally needed. Under 4 to 6 weeks without objective neurological signs: reassurance and advice, oral analgesia, consider amitriptyline, duloxetine, pregabalin or gabapentin, consider physiotherapy. Symptoms for 4 to 6 weeks or more, or objective neurological signs: refer for MRI and consideration of epidural injection or surgery. (Unlike lumbar sciatica under NG59, gabapentinoids remain an option here.)", source: "nice-cks-neck-pain-cervical-radiculopathy", locator: "Summary", review: "unreviewed" },
    { id: "MSP-NCK-002", text: "NG228: thunderclap headache (peak within 1 to 5 minutes) is a red flag; refer from the community to the emergency department immediately; senior review; urgent non-contrast CT (most accurate within 6 hours); effective analgesia including opioids. Negative CT within 6 hours reported by a radiologist: no routine lumbar puncture. CT negative after 6 hours: consider lumbar puncture at least 12 hours after onset; xanthochromia on spectrophotometry confirms. CT angiography without delay; DSA or MRA if negative and aneurysm suspected. Discuss urgently with neurosurgery; rebleeding risk highest in 24 hours; no severity score alone. Consider enteral nimodipine. Secure the aneurysm at the earliest opportunity: coiling, or clipping if coiling unsuitable. Deterioration: CT first; drain CSF for acute hydrocephalus; euvolaemia and consider vasopressor for delayed cerebral ischaemia; no transcranial Doppler outside research. Written follow-up plan, rehabilitation and consider follow-up imaging.", source: "nice-ng228", locator: "Recommendations 1.1.2 to 1.1.23, 1.2.1 to 1.2.8, 1.3.1 to 1.3.6, 1.4.1 to 1.4.5", review: "unreviewed" },
    { id: "MSP-NCK-003", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "MSP-NCK-020", text: "ABCDE and neurological examination; blood cultures and sepsis bloods; no imaging for mechanical neck pain; CT head then lumbar puncture for suspected SAH; lumbar puncture for meningitis when safe; CT cervical spine after trauma by decision rule; MRI for myelopathy, infection or tumour; angiography for dissection; immediate IV antibiotics and resuscitation for meningitis and public health notification; spinal immobilisation; neurosurgical referral and nimodipine for SAH; conservative care for mechanical pain and radiculopathy; decompression, abscess drainage and antithrombotic treatment for dissection; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
