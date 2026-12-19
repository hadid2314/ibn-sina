import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Brain abscess. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const brainAbscess: TopicPage = {
  slug: "brain-abscess",
  vignette: {
    text:
      "A 34-year-old man has had a discharging left ear for three weeks. Over the past five days he has developed a worsening headache that is bad on waking, he has vomited twice, and today his partner noticed he was struggling to find words. His temperature is 37.9 °C. He has mild weakness of the right arm.",
    question: "How can an ear infection lead to a focal neurological deficit, and why is a lumbar puncture the wrong first test?",
    reveal:
      "Brain abscess, here in the left temporal lobe from spread of chronic ear infection. Bacteria reach the brain, a patch of infected brain softens and liquefies, and a capsule forms around a pocket of pus that behaves like a growing mass. He needs urgent contrast imaging, blood cultures, intravenous antibiotics and a neurosurgical opinion about drainage. Lumbar puncture risks herniation when there is a mass and adds little.",
  },
  summary: {
    beginner:
      "A brain abscess is a pocket of pus inside the brain. Germs usually arrive from a nearby infection in the ear, sinuses or teeth, or travel in the blood from elsewhere. The pocket presses on the brain around it, causing headache, sickness, fits or weakness. Treatment is draining the pus and a long course of antibiotics.",
    student:
      "A focal collection of pus within brain parenchyma. Sources: contiguous spread (otitis media, mastoiditis, sinusitis, dental infection), haematogenous spread (infective endocarditis, lung abscess or bronchiectasis, right-to-left shunts such as cyanotic congenital heart disease) and direct inoculation (penetrating trauma, neurosurgery). Typical organisms are streptococci (especially the Streptococcus anginosus group), anaerobes and Staphylococcus aureus; often mixed. Presents subacutely with headache, features of raised intracranial pressure (ICP), focal deficit and seizures; fever is often absent. Contrast-enhanced CT or MRI shows a ring-enhancing lesion. Treatment is neurosurgical aspiration or excision, prolonged intravenous antibiotics and treatment of the source. Avoid lumbar puncture.",
    advanced:
      "The classic triad of fever, headache and focal deficit is present in a minority, and inflammatory markers may be normal, so a normal temperature and C-reactive protein do not exclude the diagnosis. The main radiological differential of a ring-enhancing lesion is a necrotic tumour; restricted diffusion in the cavity on diffusion-weighted MRI favours pus. In immunocompromised people the differential widens to toxoplasmosis, fungi, Nocardia and tuberculoma.",
  },
  normal: {
    beginner: "The brain is normally free of germs. The skull, its coverings and a tight barrier around brain blood vessels keep infection out.",
    student:
      "The brain parenchyma is sterile and protected by the skull, meninges and blood-brain barrier. Healthy brain resists infection well; abscesses tend to form where tissue is already poorly perfused or damaged.",
    advanced: "The brain has limited immune surveillance and no lymphatic drainage in the usual sense, so once infection is established local defences are weak and antibiotic penetration into pus is poor.",
  },
  keyPoints: [
    "Headache plus focal signs or a seizure in someone with ear, sinus, dental, heart or lung infection: think brain abscess.",
    "Fever is often absent; normal inflammatory markers do not exclude it.",
    "Ring-enhancing lesion on contrast imaging: abscess, tumour (primary or metastasis) or, in immunocompromise, toxoplasmosis.",
    "Do not perform a lumbar puncture when a mass lesion is suspected.",
    "Treatment is drainage plus weeks of intravenous antibiotics, and finding the source.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Infection nearby, in the blood, or introduced directly",
      why: {
        beginner: "Germs come from an infected ear, sinus or tooth, from the bloodstream, or through a wound or operation.",
        student: "Contiguous (ear, mastoid, sinus, teeth), haematogenous (endocarditis, lung suppuration, right-to-left shunt) or direct (trauma, surgery). No source is found in a proportion.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "seed",
      kind: "process",
      label: "Bacteria reach brain parenchyma",
      from: [{ id: "source", verb: "seeds", type: "causes" }],
      why: {
        beginner: "The site of the pocket follows the source: ear infections reach the side or back of the brain, sinus and dental infections the front.",
        student: "Otogenic abscesses are typically temporal lobe or cerebellar; sinus and dental sources frontal. Haematogenous abscesses are often multiple, at the grey-white junction in middle cerebral artery territory.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "cerebritis",
      kind: "process",
      label: "Cerebritis: a patch of inflamed, softening brain",
      from: [{ id: "seed", verb: "sets up", type: "causes" }],
      why: {
        beginner: "The infected patch swells and the brain tissue in it starts to break down.",
        student: "Early cerebritis is poorly demarcated inflammation and oedema with neutrophil infiltration; the centre then necroses and liquefies.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "capsule",
      kind: "process",
      label: "Pus walled off by a vascular capsule",
      from: [{ id: "cerebritis", verb: "over about two weeks matures into", type: "causes" }],
      predict: "The capsule has many new, leaky blood vessels. What will it look like after intravenous contrast?",
      why: {
        beginner: "The body builds a wall around the pus. The wall has many leaky new blood vessels.",
        student: "Fibroblasts and new vessels form a collagen capsule, typically thinner on the ventricular side. The leaky capsule enhances; the pus inside does not.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "ring",
      kind: "lab",
      label: "Ring-enhancing lesion with surrounding oedema",
      from: [{ id: "capsule", verb: "is seen on contrast imaging as", type: "reveals" }],
      why: "A smooth, thin enhancing rim around a non-enhancing centre with vasogenic oedema. Restricted diffusion in the centre on MRI favours pus over necrotic tumour.",
      claims: ["NEU-ABS-010"],
    },
    {
      id: "mass",
      kind: "process",
      label: "Mass effect and raised intracranial pressure",
      from: [{ id: "capsule", verb: "with its oedema causes", type: "causes" }],
      why: {
        beginner: "The skull cannot stretch, so the pocket and the swelling around it squeeze the rest of the brain.",
        student: "Abscess plus vasogenic oedema occupy space in a fixed box; once compensation by displacement of cerebrospinal fluid and venous blood is exhausted, ICP rises steeply.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Headache, vomiting, drowsiness",
      from: [{ id: "mass", verb: "is felt as", type: "causes" }],
      why: "Headache worse on waking, lying flat or straining, with vomiting; drowsiness is a late and worrying feature. Papilloedema may be present.",
      claims: ["NEU-ABS-010"],
    },
    {
      id: "focal",
      kind: "sign",
      label: "Focal deficit and seizures",
      from: [{ id: "capsule", verb: "disrupts local cortex, causing", type: "causes" }],
      why: {
        beginner: "The part of the brain next to the pocket stops working properly or fires abnormally.",
        student: "Deficit depends on site: dysphasia or hemiparesis (temporal, frontal), ataxia and nystagmus (cerebellar). Cortical irritation causes focal or generalised seizures.",
      },
      claims: ["NEU-ABS-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Herniation or rupture into a ventricle",
      from: [
        { id: "mass", verb: "if unrelieved leads to", type: "risk" },
        { id: "capsule", verb: "can burst on its thin inner wall, causing", type: "risk" },
      ],
      why: "Herniation compresses the brainstem. Intraventricular rupture causes ventriculitis with sudden deterioration and carries a high mortality.",
      claims: ["NEU-ABS-010"],
    },
  ],
  mindMap: [
    { label: "Sources", items: ["Otitis media and mastoiditis", "Sinusitis", "Dental infection", "Infective endocarditis", "Lung abscess or bronchiectasis", "Right-to-left cardiac shunt", "Penetrating trauma or neurosurgery"] },
    { label: "Organisms", items: ["Streptococci", "Anaerobes", "Staphylococcus aureus", "Toxoplasma in immunocompromise"] },
    { label: "Features", items: ["Headache", "Vomiting", "Focal deficit", "Seizures", "Fever in some"] },
    { label: "Ring-enhancing differentials", items: ["Abscess", "High-grade glioma", "Metastasis", "Toxoplasmosis", "Tuberculoma"] },
    { label: "Treatment", items: ["Aspiration or excision", "Prolonged intravenous antibiotics", "Treat the source", "Seizure control"] },
  ],
  presentation: {
    symptoms: [
      { text: "Subacute, progressive headache, worse on waking", node: "headache", presents: ["headache"] },
      { text: "Nausea and vomiting", node: "headache", presents: ["vomiting"] },
      { text: "Seizure, focal or generalised", node: "focal", presents: ["fits-seizures"] },
      { text: "Weakness, speech difficulty or unsteadiness", node: "focal", presents: ["limb-weakness", "speech-and-language-problems"] },
      { text: "Symptoms of the source: ear discharge, facial pain, toothache", node: "source", presents: ["ear-and-nasal-discharge"] },
    ],
    signs: [
      { text: "Fever, often low grade or absent", node: "cerebritis", presents: ["fever"] },
      { text: "Focal neurological deficit matching the site", node: "focal" },
      { text: "Papilloedema or reduced conscious level", node: "mass", presents: ["decreased-loss-of-consciousness"] },
      { text: "New murmur, poor dentition or clubbing pointing to a distant source", node: "source", presents: ["heart-murmurs"] },
    ],
    labs: [
      { text: "White cell count and C-reactive protein raised in many but can be normal", node: "cerebritis" },
      { text: "Ring-enhancing lesion on contrast CT or MRI", node: "ring" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent CT head with contrast",
        shows: {
          beginner: "A scan with dye shows a bright ring around a dark centre, with swelling around it.",
          student: "Ring-enhancing lesion with surrounding oedema and mass effect; also shows sinus or mastoid disease as a source.",
        },
        node: "ring",
        claims: ["NEU-ABS-020"],
      },
      { test: "Blood cultures, full blood count, C-reactive protein", shows: "May identify the organism before antibiotics; normal inflammatory markers do not exclude an abscess.", node: "cerebritis", claims: ["NEU-ABS-020"] },
    ],
    confirmatory: [
      { test: "MRI brain with contrast and diffusion-weighted imaging", shows: "More sensitive for early cerebritis and small or multiple lesions; restricted diffusion in the cavity favours pus over necrotic tumour.", node: "ring", claims: ["NEU-ABS-020"] },
    ],
    definitive: [
      { test: "Neurosurgical aspiration with microscopy, culture and sensitivities", shows: "Confirms pus, identifies the organism or organisms and guides antibiotic choice; it is also treatment.", node: "capsule", claims: ["NEU-ABS-020"] },
      { test: "Search for the source: ear, sinus and dental examination, echocardiography, chest imaging, HIV test", shows: "An untreated source causes recurrence. Multiple abscesses suggest a blood-borne source.", node: "source", claims: ["NEU-ABS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, treat seizures, urgent imaging and same-day neurosurgical referral; do not perform a lumbar puncture", claims: ["NEU-ABS-001", "NEU-ABS-020"] },
      { action: "Empirical intravenous antibiotics on microbiology advice, typically a third-generation cephalosporin with metronidazole; take blood cultures first and do not delay if the patient is unwell", detail: "If aspiration is imminent and the patient is stable, antibiotics are sometimes held briefly until pus is obtained; this is a senior decision.", claims: ["NEU-ABS-020"] },
    ],
    firstLine: [
      { action: "Neurosurgical drainage: burr-hole aspiration (often image guided) or excision", claims: ["NEU-ABS-020"] },
      { action: "Prolonged antibiotics, intravenous for several weeks, tailored to culture results", claims: ["NEU-ABS-020"] },
    ],
    definitive: [
      { action: "Treat the source: ear, nose and throat or dental surgery, treatment of endocarditis or lung infection", claims: ["NEU-ABS-020"] },
      { action: "Serial imaging to confirm the cavity is shrinking; anti-seizure medicine if seizures have occurred; driving advice", claims: ["NEU-ABS-020"] },
    ],
    escalation: [
      { action: "Falling conscious level, new pupil change or sudden deterioration: emergency neurosurgical and critical care review, repeat imaging, measures to lower ICP; dexamethasone is reserved for significant mass effect", claims: ["NEU-ABS-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain is sterile and protected by skull, meninges and the blood-brain barrier." },
    { answer: "Bacteria from a nearby or distant infection seed the brain; cerebritis liquefies and is walled off as a capsule of pus." },
    { answer: "The abscess and its oedema act as a mass: raised ICP, focal dysfunction and cortical irritation." },
    { answer: "Subacute headache, vomiting, focal deficit or seizure, with or without fever, often with a recognisable source." },
    { answer: "Brain tumour or metastasis, subdural empyema, meningitis, encephalitis, stroke, toxoplasmosis in immunocompromise." },
    { answer: "Drowsiness, a dilating pupil, or sudden collapse with meningism (intraventricular rupture) are emergencies." },
    { answer: "Drain the pus to relieve pressure and identify the organism, give prolonged antibiotics, and treat the source." },
    { answer: "Immunocompromise widens the organisms; very small, multiple or deep abscesses may be treated with antibiotics alone and close imaging." },
  ],
  twist: {
    change: "The same scan appearance is found in a 41-year-old man with untreated HIV infection and a low CD4 count, who has several ring-enhancing lesions in the basal ganglia.",
    consequence: "Cerebral toxoplasmosis becomes the leading diagnosis. The usual approach is a trial of anti-toxoplasma treatment with repeat imaging, reserving biopsy for those who fail to improve, with primary central nervous system lymphoma the main alternative.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a brain abscess appears as a ring on a contrast-enhanced scan.",
      prompt: "What is in the wall, and what is in the centre?",
      keyPoints: ["Central necrosis and pus have no blood supply", "Capsule contains new, leaky vessels", "Contrast leaks into the capsule only", "Surrounding low density is vasogenic oedema"],
      model: "The centre is liquefied, avascular pus, so no contrast reaches it. The capsule is granulation tissue rich in new vessels without a normal blood-brain barrier, so contrast leaks out and the rim lights up. Around it the brain is swollen with vasogenic oedema.",
      rule: "Leaky wall, dead centre.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old with unrepaired cyanotic congenital heart disease has ten days of headache and a first focal seizure. He is afebrile.",
      prompt: "What diagnosis must be excluded, and why is he at risk?",
      keyPoints: ["Brain abscess", "Right-to-left shunt bypasses the lung filter", "Fever often absent", "Needs contrast imaging, not lumbar puncture"],
      model: "Brain abscess. A right-to-left shunt lets bacteria in venous blood bypass the pulmonary capillary filter and reach the brain. Absence of fever does not exclude it. He needs urgent contrast imaging.",
      answerLabel: "Brain abscess",
      rule: "Shunt plus headache plus seizure: image for abscess.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old with chronic sinusitis has a week of frontal headache, a change in personality and a temperature of 37.8 °C. There is early papilloedema.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "CT head with contrast", why: "Correct. A mass lesion must be looked for first; contrast shows the enhancing capsule." },
        { text: "Lumbar puncture", why: "Risks herniation with a mass lesion and raised ICP, and rarely gives the diagnosis.", errorType: "sequencing" },
        { text: "Electroencephalogram", why: "Does not identify a structural cause.", errorType: "application" },
        { text: "Plain sinus radiographs", why: "May show sinusitis but will not show the intracranial complication.", errorType: "discrimination" },
        { text: "Serum procalcitonin and review in 48 hours", why: "Blood markers can be normal and delay is unsafe.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Headache, frontal lobe change and papilloedema with a sinus source suggest a frontal abscess. Image before any lumbar puncture.",
      rule: "Focal signs or papilloedema: scan first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "Contrast CT shows a 3 cm ring-enhancing temporal lobe lesion with oedema in a man with chronic ear discharge. He is alert with mild dysphasia. Blood cultures have been taken.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Neurosurgical aspiration with intravenous antibiotics", why: "Correct. Drainage relieves mass effect and provides pus for culture; antibiotics are then tailored." },
        { text: "Oral antibiotics and outpatient ear clinic", why: "Inadequate for an intracranial collection of this size.", errorType: "application" },
        { text: "High-dose dexamethasone alone", why: "Steroids do not treat infection and may reduce antibiotic penetration; reserved for significant mass effect.", errorType: "mechanism" },
        { text: "Lumbar puncture to obtain an organism", why: "Unsafe with a mass lesion, and cerebrospinal fluid is usually unhelpful.", errorType: "sequencing" },
        { text: "Repeat imaging in six weeks", why: "Untreated, the abscess enlarges and may rupture or cause herniation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A sizeable, accessible abscess is drained and treated with prolonged intravenous antibiotics, and the ear disease is treated as the source.",
      rule: "Pus needs draining.",
    },
    q5: {
      kind: "discrimination",
      stem: "An MRI shows a single ring-enhancing lesion. The radiologist is deciding between an abscess and a necrotic high-grade tumour.",
      lead: "Which finding most favours an abscess?",
      options: [
        { text: "Restricted diffusion within the cavity", why: "Correct. Thick pus restricts water movement; necrotic tumour centres usually do not." },
        { text: "Surrounding vasogenic oedema", why: "Seen with both.", errorType: "discrimination" },
        { text: "A thick, irregular, nodular enhancing wall", why: "This favours tumour; abscess walls are typically thin and smooth.", errorType: "discrimination" },
        { text: "Mass effect with midline shift", why: "Seen with both.", errorType: "reading" },
        { text: "Onset of symptoms over several months", why: "A long history favours tumour; abscesses usually evolve over days to weeks.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Diffusion-weighted imaging is the most useful sequence for telling pus from necrotic tumour, though tissue is still needed.",
      rule: "Bright on diffusion: think pus.",
    },
  },
  levels: {
    "Infection nearby, in the blood, or introduced directly": { beginner: "Germs from the ear, sinuses, teeth, blood or a wound" },
    "Bacteria reach brain parenchyma": { beginner: "Germs get into the brain" },
    "Cerebritis: a patch of inflamed, softening brain": { beginner: "A patch of brain becomes inflamed" },
    "Pus walled off by a vascular capsule": { beginner: "A wall forms around a pocket of pus" },
    "Ring-enhancing lesion with surrounding oedema": { beginner: "A bright ring on the scan" },
    "Mass effect and raised intracranial pressure": { beginner: "Pressure builds inside the skull" },
    "Headache, vomiting, drowsiness": { beginner: "Headache, sickness, sleepiness" },
    "Focal deficit and seizures": { beginner: "Weakness, speech trouble or fits" },
    "Herniation or rupture into a ventricle": { beginner: "The brain is squeezed or the pocket bursts" },
  },
  enquiry: {
    opening: "A pocket of pus in the brain can sit there with a normal temperature and normal blood tests. Infection elsewhere rarely behaves so quietly.",
    questions: [
      {
        question: "Why do many people with a brain abscess have no fever?",
        status: "established",
        answer: {
          beginner: "The body walls the infection off, so little of it spills into the bloodstream where it would trigger a fever.",
          student: "Once encapsulated, the infection is contained and systemic inflammatory signalling is limited; symptoms come from mass effect, not sepsis. Fever is reported in only around half of cases.",
          advanced: "Case series consistently show the full triad in a minority. Why containment is so effective in some and fails in others (rupture, satellite abscesses) is less well explained; organism, host immunity and capsule quality on the ventricular side are all proposed.",
        },
        discriminate: "If containment explains it, fever and raised inflammatory markers should be commoner in early cerebritis and after rupture than in mature encapsulated abscesses.",
        limits: "The figures come from retrospective case series, which differ in how and when temperature was recorded.",
        claims: ["NEU-ABS-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-ABS-010", text: "Routes of infection and usual organisms, site by source, stages from cerebritis to encapsulated abscess, ring enhancement and diffusion restriction, mass effect and raised intracranial pressure, clinical features including the frequent absence of fever, complications (herniation, intraventricular rupture) and the differential of ring-enhancing lesions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-ABS-001", text: "NICE CG150: evaluate, and consider investigation or referral for, headache with any red flag: worsening headache with fever; sudden onset reaching maximum within 5 minutes; new neurological deficit, cognitive dysfunction or personality change; impaired consciousness; head trauma within about 3 months; headache triggered by cough, Valsalva, sneeze or exercise; orthostatic headache; features of giant cell arteritis or acute angle-closure glaucoma; or a substantial change in headache character. Also consider investigation or referral for new headache with compromised immunity, malignancy (under 20, or a cancer that spreads to the brain) or unexplained vomiting.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.2", review: "unreviewed" },
    { id: "NEU-ABS-020", text: "Urgent contrast CT then MRI with diffusion-weighted imaging; blood cultures; avoidance of lumbar puncture; neurosurgical aspiration or excision; empirical intravenous cephalosporin with metronidazole on microbiology advice, continued for several weeks and tailored to cultures; search for and treatment of the source; limited role of dexamethasone; approach to suspected toxoplasmosis in HIV. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
