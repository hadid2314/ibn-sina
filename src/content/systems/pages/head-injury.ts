import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Head injury (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * CT criteria are given as standard UK teaching and must be checked against the current NICE head injury guideline.
 */
export const headInjury: TopicPage = {
  slug: "head-injury",
  vignette: {
    text:
      "A 22-year-old is hit on the side of the head by a cricket ball. He is knocked out for about a minute, then gets up, says he feels fine and talks normally. Two hours later he complains of a worsening headache, vomits twice and becomes drowsy. His GCS is now 11 and his right pupil is larger than the left.",
    question: "What is the likely injury, and what needs to happen first?",
    reveal:
      "A lucid interval followed by deterioration, vomiting and a dilating pupil on the side of the blow suggests an extradural haematoma, usually from a torn middle meningeal artery under a temporal skull fracture. ABCDE with cervical spine protection, protect the airway, immediate CT head and urgent neurosurgical referral for evacuation. This is time-critical.",
  },
  summary: {
    beginner:
      "A blow to the head can bruise or shake the brain, break the skull or cause bleeding inside the skull. Because the skull cannot stretch, a growing bleed squeezes the brain. Most head injuries are minor, but drowsiness, repeated vomiting, a fit, or one pupil getting bigger are warning signs that need a scan straight away.",
    student:
      "Primary injury happens at impact: concussion, contusion, diffuse axonal injury, skull fracture and intracranial haemorrhage (extradural, subdural, subarachnoid, intracerebral). Secondary injury follows from hypoxia, hypotension, raised intracranial pressure (ICP), seizures, hypoglycaemia and infection, and is what acute care prevents. Assess with ABCDE and cervical spine protection, GCS and pupils. Standard UK teaching is CT within 1 hour for adults with GCS below 13 on first assessment, GCS below 15 two hours after injury, suspected open or depressed skull fracture, signs of a basal skull fracture, post-traumatic seizure, focal neurological deficit, or more than one episode of vomiting. Anticoagulation, older age and a dangerous mechanism lower the threshold.",
    advanced:
      "Cerebral perfusion pressure equals mean arterial pressure minus ICP; once intracranial compensation is exhausted, small rises in volume cause steep rises in pressure. A single episode of hypotension or hypoxia after severe head injury is associated with worse outcomes, which is why airway, oxygenation and blood pressure come before imaging in the unstable patient.",
  },
  normal: {
    beginner: "The brain floats in fluid inside a rigid skull, wrapped in protective layers.",
    student:
      "The Monro-Kellie doctrine: brain, blood and cerebrospinal fluid share a fixed volume in the skull. An added mass is first compensated by displacing CSF and venous blood; when that reserve is used up, ICP rises. Cerebral autoregulation keeps blood flow steady across a range of blood pressures, but fails after injury.",
    advanced: "Extradural bleeds lie between skull and dura and are limited by suture lines (lens-shaped); subdural bleeds lie beneath the dura and spread along the hemisphere (crescent-shaped).",
  },
  keyPoints: [
    "ABCDE with cervical spine protection; GCS and pupils repeated over time.",
    "Lucid interval then deterioration: extradural haematoma.",
    "Older person on an anticoagulant with a minor fall: low threshold for CT; think subdural haematoma.",
    "Prevent secondary injury: avoid hypoxia, hypotension and hypoglycaemia.",
    "Discharge only with a responsible adult and written advice on when to return.",
  ],
  mechanism: [
    {
      id: "skull",
      kind: "trigger",
      label: "Brain, blood and CSF share a fixed space inside the skull",
      why: {
        beginner: "The skull cannot stretch, so anything extra inside it squeezes the brain.",
        student: "Monro-Kellie: compensation by displacing CSF and venous blood is limited; beyond it, ICP rises steeply.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "diffuse",
      kind: "process",
      label: "Acceleration injury: concussion and diffuse axonal injury",
      from: [{ id: "skull", verb: "is shaken within the skull in", type: "causes" }],
      why: {
        beginner: "Sudden movement shakes the brain, causing brief confusion or, if severe, widespread damage.",
        student: "Concussion: transient dysfunction with headache, confusion and amnesia and normal imaging. Diffuse axonal injury: shearing of axons in high-energy injury, deep coma with little on CT.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "extradural",
      kind: "process",
      label: "Arterial bleed outside the dura: extradural haematoma",
      from: [{ id: "skull", verb: "fills quickly with blood in", type: "causes" }],
      predict: "Why might someone with an extradural haematoma seem completely well for an hour?",
      why: {
        beginner: "A torn artery under the skull bleeds fast. The person may seem fine at first, then quickly become drowsy.",
        student: "Usually a temporal bone fracture tearing the middle meningeal artery. Lucid interval while compensation lasts, then rapid deterioration with ipsilateral pupil dilatation and contralateral weakness. Lens-shaped on CT.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "subdural",
      kind: "process",
      label: "Venous bleed under the dura: subdural haematoma",
      from: [{ id: "skull", verb: "slowly fills with blood in", type: "causes" }],
      why: {
        beginner: "Veins tear and ooze slowly, especially in older people and those on blood thinners.",
        student: "Torn bridging veins. Acute after major trauma; chronic in older people, alcohol misuse and anticoagulation after minor falls, with fluctuating confusion and headache over days to weeks. Crescent-shaped on CT.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "fracture",
      kind: "process",
      label: "Skull fracture, including base of skull",
      from: [{ id: "skull", verb: "is broken in", type: "causes" }],
      why: {
        beginner: "A broken skull can let infection in and often lies over a bleed.",
        student: "Depressed and open fractures risk infection and underlying injury. Basal skull fracture signs: periorbital bruising (panda eyes), bruising behind the ear (Battle's sign), CSF leak from nose or ear, blood behind the eardrum.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Secondary injury: raised ICP, hypoxia and hypotension",
      from: [
        { id: "extradural", verb: "raises pressure, causing", type: "causes" },
        { id: "subdural", verb: "raises pressure, causing", type: "causes" },
        { id: "diffuse", verb: "with swelling adds", type: "worsens" },
      ],
      why: {
        beginner: "Rising pressure, low oxygen or low blood pressure starve the injured brain and make the damage worse.",
        student: "Cerebral perfusion pressure falls as ICP rises; hypoxia, hypotension, hypercapnia, hypoglycaemia and seizures add to the damage.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "gcs",
      kind: "sign",
      label: "Falling GCS, unequal pupils, vomiting, seizure",
      from: [{ id: "icp", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Becoming drowsier, being sick, a fit or one pupil getting bigger are danger signs.",
        student: "A drop of even one or two GCS points is significant. A unilateral dilating pupil reflects third nerve compression by the herniating temporal lobe. Cushing response (rising blood pressure, falling heart rate, irregular breathing) is late.",
      },
      claims: ["NEP-HI-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT head (and cervical spine) by risk criteria",
      from: [{ id: "gcs", verb: "triggers urgent", type: "reveals" }],
      why: {
        beginner: "A scan shows bleeding, fractures and swelling.",
        student: "Non-contrast CT head is the imaging of choice for acute head injury; MRI is not the first test and skull X-rays are not used to diagnose brain injury. Cervical spine imaging when clinical risk factors are present.",
      },
      claims: ["NEP-HI-001"],
    },
    {
      id: "herniation",
      kind: "complication",
      label: "Brain herniation and death; later post-concussion symptoms",
      from: [
        { id: "icp", verb: "if untreated causes", type: "risk" },
        { id: "diffuse", verb: "can leave lasting", type: "risk" },
      ],
      why: {
        beginner: "Untreated pressure can push the brain out of place and be fatal. Even mild injuries can leave headaches and poor concentration for weeks.",
        student: "Uncal and tonsillar herniation compress the brainstem. Post-concussion symptoms (headache, dizziness, poor concentration, low mood) are common after mild injury.",
      },
      claims: ["NEP-HI-010"],
    },
  ],
  mindMap: [
    { label: "Primary injury", items: ["Concussion", "Contusion", "Diffuse axonal injury", "Skull fracture", "Extradural haematoma", "Subdural haematoma", "Traumatic subarachnoid haemorrhage"] },
    { label: "Secondary injury", items: ["Hypoxia", "Hypotension", "Raised ICP", "Seizures", "Hypoglycaemia", "Infection"] },
    { label: "Higher risk", items: ["Anticoagulants", "Older age", "Dangerous mechanism", "Alcohol intoxication", "Previous neurosurgery"] },
    { label: "Red flags", items: ["GCS below 15 or falling", "Unequal pupils", "Repeated vomiting", "Post-traumatic seizure", "Focal deficit", "Basal skull fracture signs", "Worsening headache"] },
    { label: "Key tests", items: ["GCS and pupils", "Capillary glucose", "CT head", "CT cervical spine if indicated", "Clotting screen if anticoagulated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Mechanism and energy of injury; loss of consciousness; amnesia before or after", node: "diffuse", presents: ["amnesia", "minor-trauma", "major-trauma"] },
      { text: "Headache, repeated vomiting, seizure since the injury", node: "gcs", presents: ["headache", "vomiting", "fits-seizures"] },
      { text: "Anticoagulant or antiplatelet medicines, alcohol, age", node: "subdural", presents: ["patient-on-anti-coagulant-therapy"] },
      { text: "Clear fluid from nose or ear", node: "fracture" },
      { text: "Neck pain or tingling in the limbs", node: "skull", presents: ["neck-pain-stiffness"] },
    ],
    signs: [
      { text: "Reduced or falling GCS", node: "gcs", presents: ["decreased-loss-of-consciousness"] },
      { text: "Unilateral dilated or sluggish pupil, contralateral weakness", node: "extradural" },
      { text: "Panda eyes, Battle's sign, haemotympanum, CSF leak", node: "fracture" },
      { text: "Scalp laceration or boggy swelling over a possible depressed fracture", node: "fracture", presents: ["skin-laceration-injury"] },
      { text: "Rising blood pressure with falling heart rate (late)", node: "icp" },
    ],
    labs: [
      { text: "Lens-shaped (extradural) or crescent-shaped (subdural) collection on CT", node: "ct" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE with cervical spine protection; GCS, pupils and capillary glucose, repeated at intervals",
        shows: {
          beginner: "Checks breathing, circulation, responsiveness and pupils, again and again.",
          student: "Identifies threats to life, secondary insults and deterioration; a baseline for neurological observations.",
        },
        node: "gcs",
        claims: ["NEP-HI-020"],
      },
      { test: "Clotting screen if anticoagulated; group and save if other injuries; only blame intoxication for a low GCS once brain injury has been excluded", shows: "Coagulopathy and associated injuries.", node: "subdural", claims: ["NEP-HI-001", "NEP-HI-020"] },
    ],
    confirmatory: [
      { test: "Adults (16 and over): CT head within 1 hour if GCS 12 or less at first ED assessment, GCS below 15 at 2 hours, suspected open or depressed or basal skull fracture, post-traumatic seizure, focal deficit, or more than one vomit", shows: "Haematoma, contusion, fracture, swelling. Under 16s have their own criteria (for example GCS below 14, suspected non-accidental injury).", node: "ct", claims: ["NEP-HI-001"] },
      { test: "Adults: CT head within 8 hours of injury if any loss of consciousness or amnesia plus age 65 or over, a bleeding or clotting disorder, a dangerous mechanism, or more than 30 minutes of retrograde amnesia; consider CT within 8 hours for anyone on anticoagulants or antiplatelets other than aspirin alone", shows: "Delayed or slowly expanding bleeds. If the person arrives more than 8 hours after injury, scan within the hour.", node: "ct", claims: ["NEP-HI-001"] },
    ],
    definitive: [
      { test: "CT cervical spine within 1 hour for high-risk adults (for example GCS 12 or less, intubated, or neck injury suspected with age 65 or over, dangerous mechanism or limb neurology); MRI as well if there are neurological signs", shows: "Cervical spine fracture or instability.", node: "skull", claims: ["NEP-HI-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE with cervical spine immobilisation; oxygen; avoid hypoxia and hypotension; treat hypoglycaemia and seizures", claims: ["NEP-HI-020"] },
      { action: "GCS of 8 or less or unable to protect the airway: early anaesthetic help for intubation and ventilation", claims: ["NEP-HI-001"] },
      { action: "GCS of 12 or less without active bleeding elsewhere: consider tranexamic acid 2 g intravenously in adults, within 2 hours of injury and before imaging", claims: ["NEP-HI-001"] },
    ],
    firstLine: [
      { action: "Reverse anticoagulation urgently when there is intracranial bleeding: prothrombin complex concentrate for vitamin K antagonists; specific reversal agents for DOACs per MHRA advice", claims: ["NEP-HI-001", "NEP-HI-020"] },
      { action: "Analgesia, neurological observations at set intervals, head elevation, treat nausea", claims: ["NEP-HI-020"] },
    ],
    definitive: [
      { action: "Neurosurgical evacuation of significant extradural or acute subdural haematoma; burr holes for symptomatic chronic subdural haematoma", claims: ["NEP-HI-020"] },
      { action: "Minor head injury with normal assessment or CT: discharge with a responsible adult and written advice on warning signs and return. Admit if GCS has not returned to 15 (or baseline), CT shows new important injury, or worrying symptoms persist", claims: ["NEP-HI-001", "NEP-HI-020"] },
    ],
    escalation: [
      { action: "Discuss with neurosurgery: surgically significant CT findings, GCS 8 or less after resuscitation, unexplained confusion for more than 4 hours, deteriorating GCS, progressive focal signs, a seizure without full recovery, penetrating injury or CSF leak", detail: "Critical care for intracranial pressure control is not covered in detail by NICE NG232.", claims: ["NEP-HI-001", "NEP-HI-020"] },
    ],
  },
  reasoning: [
    { answer: "Brain, blood and CSF fill a rigid skull; compensation for added volume is limited, and autoregulation protects perfusion." },
    { answer: "Impact shakes, bruises or tears the brain, breaks the skull or ruptures vessels." },
    { answer: "Haematomas and swelling raise ICP; hypoxia and hypotension cause secondary injury; herniation threatens the brainstem." },
    { answer: "Headache, vomiting, amnesia, falling GCS, unequal pupils, seizures and focal signs." },
    { answer: "Most likely: concussion and scalp injury. Most dangerous: extradural or acute subdural haematoma, chronic subdural in older anticoagulated patients, cervical spine injury, non-accidental injury in children." },
    { answer: "GCS below 15 or falling, unequal pupils, repeated vomiting, seizure, focal deficit, basal skull fracture signs, anticoagulation." },
    { answer: "Protect airway, breathing, circulation and cervical spine; scan by risk; evacuate surgical bleeds; prevent secondary injury." },
    { answer: "Any deterioration in GCS or pupils turns observation into immediate re-imaging and neurosurgical referral." },
  ],
  twist: {
    change: "Instead, an 83-year-old woman on warfarin bumped her head on a cupboard three weeks ago. She has become gradually more confused, unsteady and sleepy, with a mild headache.",
    consequence: "Subacute confusion after a minor injury on an anticoagulant suggests chronic subdural haematoma: CT head, check INR and reverse anticoagulation, and discuss with neurosurgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with an extradural haematoma can talk normally for an hour and then deteriorate rapidly.",
      prompt: "What happens when compensation runs out?",
      keyPoints: ["Arterial bleed expands the haematoma", "CSF and venous blood are displaced at first, keeping ICP near normal", "Once reserve is used up, ICP rises steeply", "Herniation compresses the third nerve and brainstem: pupil dilates and GCS falls"],
      model: "The haematoma grows from an arterial source. At first, CSF and venous blood are pushed out of the skull, so pressure stays nearly normal and the patient is lucid. When this reserve is exhausted, each extra millilitre raises ICP steeply, the temporal lobe herniates and compresses the third nerve and brainstem, and the patient deteriorates quickly.",
      rule: "Lucid interval = compensation, not recovery.",
    },
    q2: {
      kind: "recognition",
      stem: "After a fall from a ladder a man's GCS drops from 14 to 10 over 30 minutes and his left pupil becomes fixed and dilated.",
      prompt: "What is happening and what is needed?",
      keyPoints: ["Falling GCS", "Unilateral fixed dilated pupil", "Expanding intracranial haematoma with herniation", "Airway protection, immediate CT and emergency neurosurgery"],
      model: "An expanding haematoma causing transtentorial herniation. Secure the airway, avoid hypoxia and hypotension, immediate CT head and emergency neurosurgical referral.",
      answerLabel: "Expanding intracranial haematoma",
      rule: "Blown pupil after trauma: neurosurgery now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A man has bruising around both eyes, bruising behind the left ear and clear fluid dripping from his nose after a fall.",
      lead: "Which injury do these signs indicate?",
      options: [
        { text: "Basal skull fracture", why: "Correct. Panda eyes, Battle's sign and CSF rhinorrhoea." },
        { text: "Extradural haematoma", why: "May coexist, but these signs indicate the fracture.", errorType: "reading" },
        { text: "Nasal fracture", why: "Does not explain Battle's sign or CSF leak.", errorType: "discrimination" },
        { text: "Concussion", why: "Concussion has no external signs.", errorType: "knowledge" },
        { text: "Chronic subdural haematoma", why: "Develops over weeks with confusion, not these signs.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Basal skull fracture signs are an indication for CT within 1 hour and carry a risk of meningitis.",
      rule: "Panda eyes plus Battle's: base of skull.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old fell off a bicycle, did not lose consciousness, and has GCS 15, no vomiting, no neurological signs and no anticoagulant use. He has a small scalp graze.",
      lead: "Which is the most appropriate approach to imaging?",
      options: [
        { text: "No CT needed; discharge with a responsible adult and head injury advice", why: "Correct. No risk factors for intracranial injury." },
        { text: "CT head within 1 hour", why: "No 1-hour criteria are met.", errorType: "threshold" },
        { text: "Skull X-ray", why: "Not used to assess adult head injury.", errorType: "knowledge" },
        { text: "MRI brain", why: "Not the acute test and not indicated.", errorType: "application" },
        { text: "Admit for 48 hours of observation", why: "Not needed with no risk factors and a safe home situation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Imaging is decided by risk criteria; with none present, give clear return advice and ensure someone is with him.",
      rule: "No criteria, no scan, but always safety-net.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old is brought in after an assault with GCS 7, snoring respirations and oxygen saturation of 90%. A cervical collar is in place.",
      lead: "What is the first priority?",
      options: [
        { text: "Secure the airway with cervical spine protection and give oxygen, with anaesthetic help", why: "Correct. Hypoxia causes secondary brain injury; GCS 8 or less needs a definitive airway." },
        { text: "Immediate CT head before anything else", why: "An unprotected airway must be dealt with first.", errorType: "sequencing" },
        { text: "Give mannitol", why: "Specialist ICP treatment comes after airway and breathing.", errorType: "sequencing" },
        { text: "Attribute the low GCS to alcohol and observe", why: "Never assume alcohol explains reduced GCS after head injury.", errorType: "reading" },
        { text: "Remove the collar to examine the neck", why: "Spinal protection is maintained until injury is excluded.", errorType: "application" },
      ],
      correct: 0,
      explanation: "ABCDE with cervical spine control; preventing hypoxia and hypotension protects the injured brain.",
      rule: "Airway with C-spine control comes first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Brain, blood and CSF share a fixed space inside the skull": { beginner: "The skull is a closed box" },
    "Acceleration injury: concussion and diffuse axonal injury": { beginner: "The brain is shaken" },
    "Arterial bleed outside the dura: extradural haematoma": { beginner: "Fast bleed from an artery under the skull" },
    "Venous bleed under the dura: subdural haematoma": { beginner: "Slow bleed from veins" },
    "Skull fracture, including base of skull": { beginner: "A broken skull" },
    "Secondary injury: raised ICP, hypoxia and hypotension": { beginner: "Pressure and low oxygen add damage" },
    "Falling GCS, unequal pupils, vomiting, seizure": { beginner: "Drowsier, sick, fit, unequal pupils" },
    "CT head (and cervical spine) by risk criteria": { beginner: "A scan when warning signs are present" },
    "Brain herniation and death; later post-concussion symptoms": { beginner: "Brain squeezed out of place, or lasting symptoms" },
  },
  enquiry: {
    opening: "Some people recover from a mild head injury in days, while others with the same normal scan still have headaches and poor concentration months later.",
    questions: [
      {
        question: "Why do post-concussion symptoms persist in some people after a mild head injury?",
        status: "debated",
        answer: {
          beginner: "Some of it may be small injuries too fine to see on a scan; some may be how worry, sleep and mood affect recovery.",
          student: "Proposed contributors include microstructural axonal injury not visible on CT, disturbed brain metabolism and blood flow, and psychological factors such as anxiety, low mood and expectations. Pre-injury mental health and the stress of the event predict persistent symptoms.",
          advanced: "Advanced MRI and blood biomarkers of axonal injury detect abnormalities in some people with normal CT, but correlate imperfectly with symptoms. Graded return to activity appears better than prolonged rest. The balance of biological and psychological contributions probably differs between people.",
        },
        discriminate: "Following people with and without biomarker evidence of axonal injury, adjusting for mood and pre-injury health, would show how much each contributes.",
        limits: "Symptoms are non-specific and common in people with other injuries and none to the head.",
        claims: ["NEP-HI-010"],
      },
    ],
  },
  sources: [S.ng232, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-HI-010", text: "Monro-Kellie doctrine, cerebral perfusion pressure and autoregulation; primary and secondary brain injury; concussion and diffuse axonal injury; extradural (middle meningeal artery, lucid interval, lens-shaped) and subdural (bridging veins, crescent-shaped, chronic in older and anticoagulated people) haematomas; skull and basal skull fracture signs; signs of raised ICP and herniation; post-concussion symptoms and their proposed causes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-HI-001", text: "Adults: CT head within 1 hour for GCS 12 or less initially, below 15 at 2 hours, suspected open, depressed or basal skull fracture, post-traumatic seizure, focal deficit or more than one vomit; within 8 hours with loss of consciousness or amnesia plus age 65 or over, bleeding disorder, dangerous mechanism or over 30 minutes' retrograde amnesia; consider within 8 hours on anticoagulant or antiplatelet (not aspirin alone); separate under-16 criteria; CT not MRI first, no skull X-ray; CT cervical spine criteria; ABC first, intoxication assumed only after brain injury excluded; early airway help at GCS 8 or less; consider tranexamic acid at GCS 12 or less within 2 hours; reversal of anticoagulation; admission criteria; neurosurgical discussion criteria.", source: "nice-ng232", locator: "Recommendations 1.3.17, 1.4.1 to 1.4.16, 1.5.1 to 1.5.13, 1.6.1 to 1.6.11, 1.9.1", review: "unreviewed" },
    { id: "NEP-HI-020", text: "Detailed ABCDE measures (oxygen, glucose, head elevation), clotting and group and save, surgical techniques for haematoma, intracranial pressure control. Not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
