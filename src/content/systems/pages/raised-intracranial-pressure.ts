import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Raised intracranial pressure. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; emergency measures not yet checked against UK guidance.
 */
export const raisedIntracranialPressure: TopicPage = {
  slug: "raised-intracranial-pressure",
  vignette: {
    text:
      "A 54-year-old woman has had six weeks of headache that is worst when she wakes and when she coughs or bends down. For the past week she has vomited most mornings, and her husband says she has become vague and slow. Today she is drowsy, opening her eyes only when spoken to. Both optic discs are swollen with blurred margins. Her blood pressure is 178/96 mmHg and her pulse is 52 beats per minute.",
    question: "What do the morning pattern and the swollen discs tell you, and why are the pulse and blood pressure alarming?",
    reveal:
      "Raised intracranial pressure, here from a slowly growing mass. Pressure is highest after a night lying flat, and it is transmitted along the optic nerve sheaths to swell the discs. High blood pressure with a slow pulse is a late reflex response to a brainstem under pressure and warns of imminent herniation. She needs airway assessment, head-up positioning, an urgent CT head and neurosurgical advice; lumbar puncture would be dangerous.",
  },
  summary: {
    beginner:
      "The skull is a sealed box holding the brain, blood and a watery fluid. If anything extra takes up room, such as a tumour, a bleed, swelling or trapped fluid, the pressure inside rises. This causes headaches that are worse in the morning, vomiting and drowsiness, and it can squeeze the brain downwards onto the centres that control breathing. Treatment lowers the pressure quickly and then deals with the cause.",
    student:
      "Intracranial pressure (ICP) rises when the volume of brain, blood or cerebrospinal fluid (CSF) increases beyond the skull's compensatory reserve (Monro-Kellie doctrine). Causes: mass lesions (tumour, haematoma, abscess), cerebral oedema, hydrocephalus, venous sinus thrombosis and idiopathic intracranial hypertension. Features: headache worse on waking, lying down or straining; vomiting; papilloedema; sixth nerve palsy; falling Glasgow Coma Scale (GCS) score. Late: Cushing's triad of hypertension, bradycardia and irregular breathing, and herniation syndromes. Cerebral perfusion pressure (CPP) equals mean arterial pressure (MAP) minus ICP. Manage with airway protection, head-up positioning, avoidance of hypoxia, hypercapnia and hypotension, osmotic therapy (mannitol or hypertonic saline), dexamethasone for oedema around tumours, urgent imaging and neurosurgical treatment of the cause.",
    advanced:
      "Compliance falls as compensatory displacement of CSF and venous blood is exhausted, so the pressure-volume relation is exponential: a slowly growing tumour may reach a large size with little pressure rise, while a small acute haematoma is rapidly fatal. Autoregulation normally keeps cerebral blood flow constant across a range of perfusion pressures; when it is impaired, flow becomes pressure-passive. Arterial carbon dioxide is a potent determinant of cerebral blood volume, which is why hyperventilation lowers ICP quickly, at the cost of vasoconstriction and possible ischaemia if prolonged. Pressure gradients between compartments, rather than the global value, determine herniation.",
  },
  normal: {
    beginner: "Inside the skull there is just enough room for the brain, its blood and its fluid. A little fluid or blood can be pushed out to make space when needed.",
    student:
      "The adult skull is rigid, and its contents (brain tissue, blood and CSF) are nearly incompressible. Normal ICP in a resting supine adult is roughly 7 to 15 mmHg. Small increases in one component are buffered by displacing CSF into the spinal canal and venous blood out of the skull.",
    advanced: "Cerebral blood flow is held steady by autoregulation and is strongly influenced by arterial carbon dioxide tension and, when low, oxygen tension.",
  },
  keyPoints: [
    "Headache worse on waking, coughing or lying flat, with vomiting: think raised ICP.",
    "Papilloedema confirms it but takes time to develop; its absence does not exclude acute rises.",
    "Hypertension with bradycardia and irregular breathing is a pre-terminal sign.",
    "Do not perform lumbar puncture when a mass lesion is suspected.",
    "Cerebral perfusion pressure = mean arterial pressure minus ICP: protect blood pressure and oxygenation.",
  ],
  mechanism: [
    {
      id: "volume",
      kind: "trigger",
      label: "Extra volume inside the skull",
      why: {
        beginner: "A growth, a bleed, swelling of the brain or trapped fluid all take up room.",
        student: "Mass (tumour, haematoma, abscess); oedema (vasogenic around tumours and abscesses, cytotoxic after ischaemia or hypoxia); CSF (hydrocephalus, impaired absorption); blood (venous sinus thrombosis, hypercapnic vasodilatation).",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "buffer",
      kind: "compensation",
      label: "CSF and venous blood are displaced",
      from: [{ id: "volume", verb: "is at first offset as", type: "compensates" }],
      why: {
        beginner: "The skull makes room by pushing some fluid and vein blood out, so pressure hardly rises at first.",
        student: "CSF moves into the spinal subarachnoid space and venous sinuses are compressed. This buffer is small and is used up faster by rapidly expanding lesions.",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "rise",
      kind: "process",
      label: "Compensation exhausted: pressure rises exponentially",
      from: [{ id: "buffer", verb: "once used up means", type: "causes" }],
      predict: "CPP is MAP minus ICP. If ICP climbs towards arterial pressure, what happens to blood flow to the brain?",
      why: {
        beginner: "With no room left, a small extra volume sends the pressure soaring.",
        student: "On the steep part of the pressure-volume curve, small volume changes (a cough, a rise in carbon dioxide, further swelling) produce large rises in ICP.",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Headache worse in the morning, vomiting, drowsiness",
      from: [{ id: "rise", verb: "causes", type: "causes" }],
      why: {
        beginner: "Lying flat and breathing shallowly in sleep raise the pressure further, so mornings are worst.",
        student: "Recumbency raises venous pressure and mild nocturnal carbon dioxide retention dilates cerebral vessels. Traction on dura and vessels causes pain; pressure on the brainstem causes vomiting and reduced arousal.",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "disc",
      kind: "sign",
      label: "Papilloedema and sixth nerve palsy",
      from: [{ id: "rise", verb: "transmitted to the optic nerve sheath and cranial nerves gives", type: "causes" }],
      why: "Raised sheath pressure blocks axoplasmic flow at the optic disc over days. The abducens nerve is stretched along its long intracranial course, a false localising sign.",
      claims: ["NEU-ICP-010"],
    },
    {
      id: "cpp",
      kind: "process",
      label: "Cerebral perfusion pressure falls",
      from: [{ id: "rise", verb: "reduces the gradient driving flow, so", type: "causes" }],
      why: {
        beginner: "The pressure in the head pushes back against the blood trying to get in, so the brain is starved of oxygen.",
        student: "CPP = MAP minus ICP. Falling CPP causes ischaemia, which produces cytotoxic oedema and raises ICP further: a vicious circle.",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "cushing",
      kind: "sign",
      label: "Cushing's triad: hypertension, bradycardia, irregular breathing",
      from: [{ id: "cpp", verb: "with brainstem ischaemia triggers", type: "causes" }],
      why: {
        beginner: "The body forces blood pressure up to push blood into the brain; the heart slows in reflex. It is a last-ditch response.",
        student: "Brainstem ischaemia provokes a sympathetic surge that raises MAP to restore CPP; baroreceptors respond with bradycardia; medullary compression disturbs respiratory rhythm.",
      },
      claims: ["NEU-ICP-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT: mass effect, midline shift, effaced sulci and cisterns",
      from: [{ id: "volume", verb: "is shown by", type: "reveals" }],
      why: "Imaging shows the cause and its effect: compressed ventricles or hydrocephalus, loss of sulci and basal cisterns, shift of the midline.",
      claims: ["NEU-ICP-010"],
    },
    {
      id: "herniate",
      kind: "complication",
      label: "Brain herniation and death",
      from: [{ id: "rise", verb: "creates pressure gradients that cause", type: "risk" }],
      why: {
        beginner: "Brain is squeezed through the gaps between compartments and crushes the centres for consciousness and breathing.",
        student: "Subfalcine (cingulate gyrus under the falx), uncal (third nerve palsy with a fixed dilated pupil, then hemiparesis) and tonsillar (cerebellar tonsils through the foramen magnum, causing apnoea).",
      },
      claims: ["NEU-ICP-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Tumour", "Haematoma (extradural, subdural, intracerebral)", "Abscess", "Cerebral oedema after stroke, trauma or hypoxia", "Hydrocephalus", "Venous sinus thrombosis", "Idiopathic intracranial hypertension", "Meningitis and encephalitis"] },
    { label: "Symptoms", items: ["Headache worse on waking", "Worse on coughing or straining", "Vomiting", "Transient visual obscurations", "Drowsiness"] },
    { label: "Signs", items: ["Papilloedema", "Sixth nerve palsy", "Falling GCS", "Fixed dilated pupil", "Cushing's triad"] },
    { label: "Herniation", items: ["Subfalcine", "Uncal (transtentorial)", "Tonsillar (coning)"] },
    { label: "Lowering pressure", items: ["Head up 30 degrees", "Controlled ventilation with normal carbon dioxide", "Mannitol or hypertonic saline", "Dexamethasone for tumour oedema", "CSF drainage", "Surgical decompression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache worse on waking, lying down, coughing or straining", node: "symptoms", presents: ["headache"] },
      { text: "Vomiting, often without much nausea", node: "symptoms", presents: ["vomiting"] },
      { text: "Blurred or double vision; brief blackouts of vision on standing", node: "disc", presents: ["vision-change-loss-acute-and-gradual", "diplopia"] },
      { text: "Drowsiness, slowed thinking, confusion", node: "symptoms", presents: ["decreased-loss-of-consciousness", "confusion-acute-and-chronic"] },
      { text: "Seizures or focal symptoms from the underlying lesion", node: "volume", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Papilloedema", node: "disc" },
      { text: "Falling GCS score", node: "cpp", presents: ["decreased-loss-of-consciousness"] },
      { text: "Unilateral fixed dilated pupil", node: "herniate" },
      { text: "Hypertension, bradycardia, irregular breathing", node: "cushing" },
      { text: "Infants: bulging fontanelle, increasing head circumference, sunsetting eyes", node: "rise" },
    ],
    labs: [
      { text: "CT head: mass, shift, hydrocephalus or effaced cisterns", node: "ct" },
      { text: "Sodium and glucose: hyponatraemia worsens cerebral oedema", node: "volume" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE with GCS, pupils, limb power and fundoscopy, repeated frequently",
        shows: {
          beginner: "How awake the person is, whether the pupils are equal and whether the nerves at the back of the eye are swollen.",
          student: "Detects impending herniation and gives a baseline. Papilloedema may be absent in acute rises.",
        },
        node: "disc",
        claims: ["NEU-ICP-001", "NEU-ICP-020"],
      },
      { test: "Capillary glucose, urea and electrolytes, full blood count, clotting, blood gas", shows: "Hypoglycaemia, hyponatraemia, coagulopathy, hypoxia and hypercapnia are all correctable contributors.", node: "volume", claims: ["NEU-ICP-020"] },
    ],
    confirmatory: [
      { test: "Urgent CT head", shows: "Identifies the cause and the degree of mass effect, and guides neurosurgical decisions. Lumbar puncture is contraindicated until a mass lesion or obstructive hydrocephalus has been excluded.", node: "ct", claims: ["NEU-ICP-001", "NEU-ICP-020"] },
    ],
    definitive: [
      { test: "MRI with contrast and venography as indicated", shows: "Characterises tumours and abscesses and detects venous sinus thrombosis.", node: "volume", claims: ["NEU-ICP-020"] },
      { test: "Invasive ICP monitoring in neurocritical care", shows: "An intraventricular or intraparenchymal monitor gives continuous ICP and allows CPP to be calculated and targeted.", node: "cpp", claims: ["NEU-ICP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Airway and breathing: oxygen, and intubation with controlled ventilation if GCS is 8 or less or falling, aiming for normal oxygen and carbon dioxide levels", claims: ["NEU-ICP-020"] },
      { action: "Nurse head-up at about 30 degrees with the neck in a neutral position and nothing tight around it, to aid venous drainage", claims: ["NEU-ICP-020"] },
      { action: "Maintain blood pressure; avoid hypotension and hypotonic fluids", claims: ["NEU-ICP-020"] },
    ],
    firstLine: [
      { action: "Osmotic therapy with mannitol or hypertonic saline for signs of herniation or deterioration, on senior or neurosurgical advice", claims: ["NEU-ICP-020"] },
      { action: "Dexamethasone for vasogenic oedema around a tumour or abscess; not for traumatic brain injury or stroke", claims: ["NEU-ICP-020"] },
      { action: "Treat seizures, fever, pain and agitation, each of which raises cerebral metabolic demand or pressure", claims: ["NEU-ICP-020"] },
    ],
    definitive: [
      { action: "Urgent neurosurgical referral to treat the cause: evacuation of a haematoma, resection or debulking of a tumour, drainage of an abscess, or CSF diversion by external ventricular drain or shunt for hydrocephalus", claims: ["NEU-ICP-020"] },
    ],
    escalation: [
      { action: "Refractory rises in neurocritical care: deeper sedation, short-term hyperventilation as a bridge, CSF drainage and decompressive craniectomy", claims: ["NEU-ICP-020"] },
    ],
  },
  reasoning: [
    { answer: "The skull is a fixed volume shared by brain, blood and CSF, with a small buffer from displacing CSF and venous blood." },
    { answer: "A mass, oedema, excess CSF or venous congestion adds volume that the buffer cannot absorb." },
    { answer: "Pressure rises steeply, perfusion pressure falls, and pressure gradients push brain through the tentorium or foramen magnum." },
    { answer: "Morning and postural headache, vomiting, visual symptoms and drowsiness, with papilloedema." },
    { answer: "By cause: tumour, haematoma, abscess, hydrocephalus, venous sinus thrombosis, idiopathic intracranial hypertension, meningitis; and mimics such as migraine or malignant hypertension." },
    { answer: "Falling GCS, a fixed dilated pupil, Cushing's triad or abnormal posturing." },
    { answer: "Protect airway and perfusion, lower pressure with positioning and osmotic agents, image urgently and remove the cause." },
    { answer: "The cause decides the treatment: steroids for tumour oedema, surgery for haematoma, drainage for hydrocephalus, anticoagulation for venous thrombosis." },
  ],
  twist: {
    change: "A patient with the same headache and papilloedema also has a fever and neck stiffness, and the team wants CSF to diagnose meningitis.",
    consequence: "With papilloedema and a reduced conscious level, lumbar puncture risks herniation if there is a mass or obstructed CSF flow. Give antibiotics immediately after blood cultures and image first; the puncture waits until it is shown to be safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A patient with a large intracranial haematoma has a blood pressure of 190/100 mmHg and a heart rate of 46 beats per minute. Explain these findings.",
      prompt: "Start from cerebral perfusion pressure.",
      keyPoints: ["CPP = MAP minus ICP", "Rising ICP lowers CPP and causes brainstem ischaemia", "Sympathetic surge raises MAP to restore CPP", "Baroreceptor reflex slows the heart"],
      model: "As ICP rises, perfusion pressure falls and the brainstem becomes ischaemic. This triggers intense sympathetic vasoconstriction that raises arterial pressure above ICP to maintain flow. Arterial baroreceptors sense the hypertension and slow the heart through the vagus. With irregular breathing from medullary compression this is Cushing's triad, a sign of impending herniation.",
      rule: "High pressure with a slow pulse: the brainstem is in trouble.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with a right-sided intracerebral haemorrhage becomes unresponsive. His right pupil is 7 mm and fixed; the left is 3 mm and reactive.",
      prompt: "What has happened?",
      keyPoints: ["Uncal (transtentorial) herniation", "Compression of the ipsilateral third nerve", "Parasympathetic fibres affected first", "Neurosurgical emergency"],
      model: "Uncal herniation: the medial temporal lobe has been pushed through the tentorial notch and is compressing the right oculomotor nerve and midbrain.",
      answerLabel: "Uncal herniation",
      rule: "A newly blown pupil means herniation.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old has a month of morning headache, vomiting and bilateral papilloedema.",
      lead: "Which investigation should be done first?",
      options: [
        { text: "Urgent CT head", why: "Correct. A mass or hydrocephalus must be identified before anything else." },
        { text: "Lumbar puncture", why: "May precipitate herniation if a mass is present.", errorType: "sequencing" },
        { text: "Electroencephalogram", why: "Does not show the cause of raised pressure.", errorType: "knowledge" },
        { text: "Skull radiograph", why: "Insensitive and superseded by CT.", errorType: "knowledge" },
        { text: "Visual evoked potentials", why: "Test optic nerve conduction, not intracranial pressure.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Papilloedema requires urgent imaging; lumbar puncture is considered only after a mass and obstruction are excluded.",
      rule: "Papilloedema: scan before needle.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 48-year-old with a known brain metastasis has worsening headache and drowsiness. CT shows the tumour surrounded by extensive low-density oedema.",
      lead: "Which medicine is most appropriate to reduce the oedema?",
      options: [
        { text: "Dexamethasone", why: "Correct. Corticosteroids reduce vasogenic oedema around tumours." },
        { text: "Furosemide alone", why: "Not an effective treatment for tumour oedema by itself.", errorType: "knowledge" },
        { text: "Acetazolamide", why: "Reduces CSF production; used in idiopathic intracranial hypertension.", errorType: "discrimination" },
        { text: "Intravenous 5% glucose", why: "Hypotonic fluid worsens cerebral oedema.", errorType: "mechanism" },
        { text: "Nimodipine", why: "Used to prevent vasospasm after subarachnoid haemorrhage.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Tumour oedema is vasogenic, from leaky new vessels, and responds to steroids; cytotoxic oedema after trauma or stroke does not.",
      rule: "Steroids for tumour and abscess oedema, not for trauma.",
    },
    q5: {
      kind: "management",
      stem: "An intubated patient with a severe head injury has a sudden rise in ICP. The arterial carbon dioxide tension is found to be high because the ventilator circuit is partly disconnected.",
      lead: "Why does correcting the ventilation lower the ICP?",
      options: [
        { text: "Lower carbon dioxide constricts cerebral vessels and reduces cerebral blood volume", why: "Correct. Carbon dioxide is a potent cerebral vasodilator." },
        { text: "Lower carbon dioxide reduces CSF production", why: "CSF production is not meaningfully altered by carbon dioxide over minutes.", errorType: "mechanism" },
        { text: "Higher oxygen shrinks brain cells", why: "Oxygen does not have this effect.", errorType: "guessing" },
        { text: "Ventilation removes water from the brain osmotically", why: "That is the mechanism of mannitol and hypertonic saline.", errorType: "discrimination" },
        { text: "Positive pressure pushes venous blood out of the skull", why: "High intrathoracic pressure impedes venous return from the head.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Hypercapnia dilates cerebral vessels and raises ICP; restoring a normal level reverses it. Excessive hyperventilation risks ischaemia.",
      rule: "Carbon dioxide up, pressure up.",
    },
  },
  levels: {
    "Extra volume inside the skull": { beginner: "Something extra takes up room in the skull" },
    "CSF and venous blood are displaced": { beginner: "Fluid and vein blood are pushed out to make room" },
    "Compensation exhausted: pressure rises exponentially": { beginner: "No room left: pressure shoots up" },
    "Headache worse in the morning, vomiting, drowsiness": { beginner: "Morning headache, being sick, drowsy" },
    "Papilloedema and sixth nerve palsy": { beginner: "Swollen eye nerves and double vision" },
    "Cerebral perfusion pressure falls": { beginner: "Less blood reaches the brain" },
    "Cushing's triad: hypertension, bradycardia, irregular breathing": { beginner: "High blood pressure, slow pulse, odd breathing" },
    "CT: mass effect, midline shift, effaced sulci and cisterns": { beginner: "Scan shows the brain being squashed" },
    "Brain herniation and death": { beginner: "The brain is squeezed out of place" },
  },
  enquiry: {
    opening: "Treatment is often aimed at a pressure number, yet the number alone does not say whether the brain is getting enough blood.",
    questions: [
      {
        question: "Is there a single ICP value above which the brain is harmed?",
        status: "debated",
        answer: {
          beginner: "Doctors use a rough pressure limit as a guide, but people differ. What matters most is whether enough blood still reaches the brain, and that depends on blood pressure as well.",
          student: "Treatment thresholds in the low 20s mmHg are widely used in neurocritical care, but they come mainly from observational associations. Harm depends on the duration of the rise, on CPP and on whether autoregulation is intact, so the same ICP can be tolerated by one patient and injure another.",
          advanced: "Approaches that individualise targets, for example by finding the perfusion pressure at which a patient's autoregulation works best, are being studied. Trial evidence has not shown that care guided by an invasive monitor is clearly superior to careful care guided by imaging and examination, which has kept the debate open.",
        },
        discriminate: "Trials comparing fixed pressure thresholds with targets individualised by autoregulation monitoring, using functional outcome as the measure.",
        limits: "Evidence comes mostly from traumatic brain injury and may not apply to tumours, stroke or infection.",
        claims: ["NEU-ICP-010", "NEU-ICP-020"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-ICP-010", text: "The Monro-Kellie doctrine and pressure-volume curve, causes of raised ICP and types of cerebral oedema, cerebral perfusion pressure and autoregulation, the effect of carbon dioxide on cerebral blood volume, the mechanism of papilloedema, sixth nerve palsy and Cushing's response, herniation syndromes and normal ICP values. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-ICP-001", text: "NICE NG127 (children): where head circumference crosses 2 or more centile lines, refer for paediatric assessment and cranial imaging, and refer immediately if there are signs of raised intracranial pressure (tense fontanelle, sixth nerve palsy, failure of upward gaze, vomiting, ataxia, headache). Refer immediately a child with new-onset squint and ataxia, vomiting or headache, and urgently a child with paralytic squint even without other signs of raised pressure.", source: "nice-ng127", locator: "Recommendations 1.22.3, 1.30.2, 1.30.3", review: "unreviewed" },
    { id: "NEU-ICP-020", text: "Serial neurological assessment; correctable metabolic contributors; urgent CT head and the contraindication to lumbar puncture; airway protection at GCS 8 or less with normal oxygen and carbon dioxide levels; head-up positioning; blood pressure support and avoidance of hypotonic fluids; osmotic therapy; dexamethasone for tumour or abscess oedema only; neurosurgical treatment of the cause; ICP monitoring, treatment thresholds and decompressive craniectomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
