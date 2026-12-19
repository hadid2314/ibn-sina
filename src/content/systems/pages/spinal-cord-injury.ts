import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Spinal cord injury, centred on acute traumatic injury in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 * Cauda equina syndrome and malignant cord compression have their own pages.
 */
export const spinalCordInjury: TopicPage = {
  slug: "spinal-cord-injury",
  vignette: {
    text:
      "A 24-year-old man dives into the shallow end of a swimming pool and is pulled out unable to move his legs. He can shrug his shoulders and bend his elbows but cannot straighten them or grip. His blood pressure is 82/45 mmHg, his pulse is 48 beats per minute and his hands and feet are warm and pink. He breathes with his abdomen and his chest wall barely moves.",
    question: "Why is his blood pressure low with a slow pulse and warm skin, when bleeding would cause the opposite?",
    reveal:
      "A cervical spinal cord injury with neurogenic shock. The injury has cut off the sympathetic outflow that leaves the cord in the thoracic and upper lumbar segments, so vessels dilate and the vagus slows the heart unopposed. Bleeding must still be excluded, because a trauma patient can have both. He needs spinal motion restriction, careful support of breathing and blood pressure, imaging of the whole spine and early transfer to a spinal cord injury centre.",
  },
  summary: {
    beginner:
      "The spinal cord carries messages between the brain and the body. If it is crushed or torn, usually by a broken or dislocated spine, the messages below that point stop. The person cannot move or feel below the injury, and bladder, bowel, blood pressure and sometimes breathing are affected. Early care protects the cord from further harm; later care is about preventing complications and regaining independence.",
    student:
      "Spinal cord injury (SCI) is most often traumatic (road collisions, falls, diving, sport). Suspect it in any major trauma or head injury. Protect the spine with in-line immobilisation, assess with an ABCDE approach, and document the neurological level, motor and sensory function and sacral sparing (complete or incomplete, American Spinal Injury Association (ASIA) grade). Neurogenic shock (hypotension with bradycardia) follows injuries at or above about T6; spinal shock is the temporary flaccid, areflexic state below the lesion. CT shows the bony injury, MRI the cord. Incomplete patterns: central cord, anterior cord and Brown-Sequard syndromes. Long term: pressure ulcers, venous thromboembolism, neurogenic bladder and bowel, spasticity and autonomic dysreflexia.",
    advanced:
      "The primary mechanical injury is followed over hours to days by a secondary cascade of ischaemia, oedema, excitotoxicity and inflammation, which is why avoiding hypoxia and hypotension matters. The word shock is used for two different things: neurogenic shock is haemodynamic, spinal shock is the loss of reflexes. Completeness cannot be judged reliably until spinal shock has resolved, and the neurological level may differ from the bony level because the cord ends at about L1.",
  },
  normal: {
    beginner: "The cord runs inside the bones of the spine. Nerves to the arms leave it in the neck, nerves to the legs lower down, and nerves that control blood vessels and the heart rate leave from the chest part.",
    student:
      "Corticospinal tracts (motor) and dorsal columns (fine touch, vibration, proprioception) cross in the medulla; spinothalamic fibres (pain, temperature) cross within a segment or two of entry. Sympathetic outflow is T1 to L2; the phrenic nerve arises from C3 to C5; sacral segments S2 to S4 control bladder, bowel and sexual function.",
    advanced: "The anterior two-thirds of the cord depend on a single anterior spinal artery with a watershed in the mid-thoracic region, so hypotension can extend an injury.",
  },
  keyPoints: [
    "Assume spinal injury in major trauma until it is excluded; protect the whole spine.",
    "Hypotension with bradycardia and warm peripheries suggests neurogenic shock, but exclude bleeding first.",
    "High cervical injury threatens breathing: the diaphragm is supplied by C3 to C5.",
    "Sacral sparing means the injury is incomplete and the outlook is better.",
    "Autonomic dysreflexia (lesion at or above T6): severe hypertension and headache from a stimulus below the lesion, often a full bladder.",
  ],
  mechanism: [
    {
      id: "trauma",
      kind: "trigger",
      label: "High-energy trauma, fall or diving injury",
      why: {
        beginner: "A hard blow bends, twists or squashes the spine further than it can go.",
        student: "Road collisions, falls (low-energy falls in older people with a stiff or osteoporotic spine), diving and sport. The cervical spine is the most mobile and the most often injured.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "primary",
      kind: "process",
      label: "Fracture or dislocation compresses the cord",
      from: [{ id: "trauma", verb: "breaks or displaces the spine, which", type: "causes" }],
      why: {
        beginner: "Bone, disc or torn ligaments press on the cord and bruise or tear it.",
        student: "Primary injury: contusion, compression or, rarely, transection. An unstable column can injure the cord again if it moves.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "secondary",
      kind: "process",
      label: "Secondary injury: ischaemia, oedema and inflammation",
      from: [{ id: "primary", verb: "over hours sets off", type: "causes" }],
      predict: "The bone injury is done. What could still make the cord damage worse over the next few hours?",
      why: {
        beginner: "The bruised cord swells and its blood supply falls, so more of it is damaged after the accident itself.",
        student: "Vascular disruption, swelling within the rigid canal and inflammatory injury extend the lesion. Hypoxia and hypotension make this worse, which is the reason for early resuscitation.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "deficit",
      kind: "sign",
      label: "Paralysis and sensory loss below the level",
      from: [{ id: "primary", verb: "interrupts the long tracts, causing", type: "causes" }],
      why: {
        beginner: "Messages cannot pass the damaged segment, so movement and feeling below it are lost.",
        student: "Tetraplegia with cervical lesions, paraplegia with thoracic or lumbar lesions, a sensory level, and urinary retention. In spinal shock the limbs are flaccid and areflexic; upper motor neurone signs appear later.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "sympathetic",
      kind: "process",
      label: "Loss of sympathetic outflow",
      from: [{ id: "primary", verb: "at or above about T6 cuts off", type: "causes" }],
      why: {
        beginner: "The nerves that tighten blood vessels and speed the heart leave the cord in the chest. An injury above them disconnects them from the brain.",
        student: "Descending control of the T1 to L2 sympathetic neurones is lost, while the vagus, which leaves from the brainstem, is intact.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "neurogenic",
      kind: "sign",
      label: "Neurogenic shock: hypotension with bradycardia",
      from: [{ id: "sympathetic", verb: "causes vasodilatation and unopposed vagal tone, seen as", type: "causes" }],
      why: {
        beginner: "Blood vessels relax and the heart slows, so the blood pressure falls while the skin stays warm.",
        student: "Distributive shock with warm, dry peripheries and a slow pulse, unlike haemorrhage (cold, tachycardic). Both can coexist.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "breathing",
      kind: "complication",
      label: "Respiratory failure in cervical injury",
      from: [{ id: "deficit", verb: "when it includes the diaphragm or chest wall muscles leads to", type: "risk" }],
      why: {
        beginner: "The breathing muscles are supplied from the neck and chest parts of the cord, so a high injury weakens breathing and coughing.",
        student: "Above C3 to C5 the diaphragm fails; below that, loss of intercostal and abdominal muscles gives paradoxical breathing, a weak cough and retained secretions.",
      },
      claims: ["NEU-SCI-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "CT shows the bony injury, MRI the cord",
      from: [{ id: "primary", verb: "is shown by", type: "reveals" }],
      why: "CT defines fractures and alignment. MRI shows cord oedema, haemorrhage, disc and ligament injury, and explains a deficit when CT is normal.",
      claims: ["NEU-SCI-010", "NEU-SCI-001", "NEU-SCI-020"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Pressure ulcers, thrombosis, neurogenic bladder, autonomic dysreflexia",
      from: [{ id: "deficit", verb: "over days to years leads to", type: "risk" }],
      why: {
        beginner: "Skin that cannot feel is easily damaged, still legs form clots, and the bladder and bowel need help to empty.",
        student: "Immobility and insensate skin cause pressure ulcers and venous thromboembolism. With lesions at or above T6 a noxious stimulus below the level can trigger a mass sympathetic discharge with dangerous hypertension (autonomic dysreflexia).",
      },
      claims: ["NEU-SCI-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Road traffic collision", "Falls", "Diving and sport", "Assault", "Non-traumatic: tumour, infection, infarction, disc"] },
    { label: "Incomplete syndromes", items: ["Central cord: arms worse than legs", "Anterior cord: motor and pain lost, dorsal columns spared", "Brown-Sequard: same-side weakness, opposite-side pain loss", "Sacral sparing"] },
    { label: "Acute threats", items: ["Airway and breathing", "Neurogenic shock", "Associated injuries", "Urinary retention"] },
    { label: "Long-term problems", items: ["Pressure ulcers", "Venous thromboembolism", "Neurogenic bladder and bowel", "Spasticity", "Autonomic dysreflexia", "Low mood"] },
    { label: "Team", items: ["Major trauma centre", "Spinal surgeons", "Spinal cord injury centre", "Physiotherapy and occupational therapy", "Psychology"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weakness or paralysis of the limbs after injury", node: "deficit", presents: ["limb-weakness", "major-trauma"] },
      { text: "Numbness or tingling below a level on the trunk", node: "deficit", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Neck or back pain (may be absent if sensation is lost or consciousness reduced)", node: "primary", presents: ["neck-pain-stiffness", "back-pain"] },
      { text: "Unable to pass urine", node: "deficit", presents: ["urinary-symptoms"] },
    ],
    signs: [
      { text: "Motor and sensory level; flaccid areflexic limbs early (spinal shock)", node: "deficit" },
      { text: "Hypotension with bradycardia and warm peripheries", node: "neurogenic", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Diaphragmatic (abdominal) breathing, weak cough", node: "breathing", presents: ["breathlessness"] },
      { text: "Priapism, reduced anal tone, absent perianal sensation", node: "deficit" },
      { text: "Midline spinal tenderness, step or bruising on log roll", node: "primary" },
    ],
    labs: [
      { text: "CT: fracture, dislocation or canal narrowing", node: "imaging" },
      { text: "MRI: cord oedema or haemorrhage, disc or ligament injury", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Primary survey with a full neurological examination, including perianal sensation and anal tone",
        shows: {
          beginner: "Finds the level where movement and feeling stop and whether anything is preserved below it.",
          student: "Neurological level, completeness and sacral sparing, recorded on an ASIA chart and repeated because the level can rise.",
        },
        node: "deficit",
        claims: ["NEU-SCI-020"],
      },
      { test: "Observations, blood gas and bedside vital capacity", shows: "Neurogenic shock and failing ventilation; a falling vital capacity warns of the need for ventilatory support.", node: "breathing", claims: ["NEU-SCI-020"] },
    ],
    confirmatory: [
      { test: "CT of the spine (with the trauma CT in adults)", shows: "Fractures, alignment and stability. A second spinal injury at another level is common, so the whole spine is imaged when one is found.", node: "imaging", claims: ["NEU-SCI-001"] },
    ],
    definitive: [
      { test: "MRI of the spine", shows: "The cord itself, discs, ligaments and haematoma. Needed when there are neurological signs, and it guides surgery.", node: "imaging", claims: ["NEU-SCI-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Protect the spine: manual in-line stabilisation, then full spinal motion restriction; move by log roll", claims: ["NEU-SCI-001", "NEU-SCI-020"] },
      { action: "ABCDE with airway control that keeps the neck still; give oxygen and support ventilation early in cervical injury", claims: ["NEU-SCI-001", "NEU-SCI-020"] },
      { action: "Treat hypotension: look for and stop bleeding first; in neurogenic shock give cautious fluids, then vasopressors, and atropine for significant bradycardia", claims: ["NEU-SCI-020"] },
    ],
    firstLine: [
      { action: "Urinary catheter, keep warm, pressure-area care from the first hours, and gastric protection", claims: ["NEU-SCI-020"] },
      { action: "The trauma team leader contacts the on-call spinal or neurosurgeon immediately; the surgeon contacts the linked spinal cord injury centre consultant within 4 hours of diagnosis", claims: ["NEU-SCI-001"] },
      { action: "Do not give methylprednisolone, nimodipine or naloxone for neuroprotection in the acute stage of traumatic spinal cord injury", claims: ["NEU-SCI-001"] },
    ],
    definitive: [
      { action: "Surgical decompression and stabilisation, or bracing, according to the fracture pattern and neurology", claims: ["NEU-SCI-001", "NEU-SCI-020"] },
      { action: "Specialist rehabilitation: bladder and bowel programmes, venous thromboembolism prophylaxis, skin care, spasticity management, psychological support and equipment", claims: ["NEU-SCI-020"] },
    ],
    escalation: [
      { action: "Falling vital capacity or rising carbon dioxide: intubation and ventilation in critical care", claims: ["NEU-SCI-020"] },
      { action: "Autonomic dysreflexia: sit the person up, loosen clothing, find and remove the trigger (blocked catheter, loaded rectum, pressure sore); give a rapid-acting antihypertensive if the pressure stays high", claims: ["NEU-SCI-020"] },
    ],
  },
  reasoning: [
    { answer: "The cord carries motor, sensory and autonomic traffic between brain and body within a rigid bony canal." },
    { answer: "A displaced or broken spine compresses the cord, and swelling and poor perfusion extend the damage." },
    { answer: "Loss of movement, sensation, bladder and bowel control below the level; above T6, loss of vascular tone; in the neck, loss of breathing muscles." },
    { answer: "After trauma: weakness with a sensory level, flaccid areflexia, retention, and sometimes hypotension with a slow pulse." },
    { answer: "Haemorrhagic shock, head injury, peripheral nerve or plexus injury, cauda equina syndrome, malignant cord compression, epidural abscess or haematoma." },
    { answer: "Failing ventilation, hypotension, a rising neurological level, and later autonomic dysreflexia." },
    { answer: "Prevent further injury (immobilise, oxygenate, perfuse), define the injury (CT, MRI), fix what is unstable or compressing, then rehabilitate and prevent complications." },
    { answer: "Sacral sparing or other signs of an incomplete injury, an unstable fracture, a deteriorating level, or a non-traumatic cause change urgency and outlook." },
  ],
  twist: {
    change: "Three months later the same man, now in rehabilitation, develops a pounding headache, flushing and sweating of his face and a blood pressure of 210/115 mmHg with a pulse of 50.",
    consequence: "This is autonomic dysreflexia, not neurogenic shock. A stimulus below the lesion, most often a blocked catheter, is driving uncontrolled sympathetic discharge. Sit him up and relieve the trigger at once; it is a medical emergency because of the risk of intracranial haemorrhage and seizures.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a cervical cord injury can cause hypotension with bradycardia.",
      prompt: "Where does sympathetic outflow leave the cord, and what is left unopposed?",
      keyPoints: ["Sympathetic outflow is T1 to L2", "Descending control is interrupted by a lesion above it", "Vasodilatation lowers systemic vascular resistance", "Vagal tone is unopposed, so the heart slows"],
      model: "Sympathetic neurones lie in the T1 to L2 segments and depend on descending control. A cervical or high thoracic lesion disconnects them, so vessels dilate and blood pressure falls. The vagus leaves from the brainstem and is unaffected, so heart rate falls instead of rising. The result is warm, vasodilated shock with a slow pulse.",
      rule: "Low pressure plus slow pulse after trauma: think cord.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old with neck arthritis falls forwards and strikes her forehead. Her hands and arms are weak and burning, her legs are much stronger, and she cannot pass urine.",
      prompt: "Which incomplete cord syndrome is this?",
      keyPoints: ["Hyperextension injury in a spondylotic neck", "Arms weaker than legs", "Bladder dysfunction", "Often no fracture on plain imaging"],
      model: "Central cord syndrome. Hyperextension of a narrow, arthritic cervical canal injures the centre of the cord, where fibres to the arms lie most medially, so the upper limbs are affected more than the lower limbs.",
      answerLabel: "Central cord syndrome",
      rule: "Arms worse than legs after a fall on the face: central cord.",
    },
    q3: {
      kind: "management",
      stem: "A motorcyclist has a blood pressure of 78/40 mmHg, a pulse of 52 and no movement in his legs. His abdomen is soft and his peripheries are warm.",
      lead: "What is the most important next step?",
      options: [
        { text: "Continue to look for bleeding while maintaining spinal precautions", why: "Correct. Neurogenic shock is likely but is a diagnosis made after haemorrhage has been excluded." },
        { text: "Sit him upright to help his breathing", why: "Breaks spinal precautions and worsens hypotension.", errorType: "application" },
        { text: "Give several litres of crystalloid rapidly", why: "Vasodilated shock responds poorly to large volumes, which risk pulmonary oedema.", errorType: "mechanism" },
        { text: "Arrange MRI of the spine before anything else", why: "Resuscitation and the trauma CT come first.", errorType: "sequencing" },
        { text: "Give a beta-blocker for the abnormal pulse", why: "He is already bradycardic and hypotensive.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In trauma, hypotension is bleeding until shown otherwise, even when the pattern suggests neurogenic shock. Both can be present.",
      rule: "Exclude bleeding before blaming the cord.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "After a stab wound to the back a man has weakness and loss of joint position sense in his right leg, and loss of pain and temperature sensation in his left leg.",
      lead: "Which pattern of injury explains this?",
      options: [
        { text: "Hemisection of the cord on the right", why: "Correct. Brown-Sequard syndrome: same-side corticospinal and dorsal column loss, opposite-side spinothalamic loss." },
        { text: "Hemisection of the cord on the left", why: "The weakness would be on the left.", errorType: "reading" },
        { text: "Anterior spinal artery occlusion", why: "Gives bilateral weakness and pain loss with preserved proprioception.", errorType: "discrimination" },
        { text: "Central cord syndrome", why: "Affects the arms more than the legs on both sides.", errorType: "discrimination" },
        { text: "Cauda equina syndrome", why: "A lower motor neurone picture with saddle anaesthesia, without a crossed sensory pattern.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Spinothalamic fibres cross near their level of entry; corticospinal and dorsal column fibres cross in the medulla.",
      rule: "Weak side is the injured side; pain is lost on the other.",
    },
    q5: {
      kind: "management",
      stem: "A man with a long-standing T4 injury has a severe headache, a flushed face and a blood pressure of 200/110 mmHg. His catheter bag is empty.",
      lead: "What should be done first?",
      options: [
        { text: "Sit him up and check the catheter for a blockage", why: "Correct. Remove the stimulus; sitting up lowers the pressure." },
        { text: "Lie him flat and raise his legs", why: "Raises the blood pressure further.", errorType: "mechanism" },
        { text: "Arrange a CT head and wait for the result", why: "Treating the cause comes first.", errorType: "sequencing" },
        { text: "Give paracetamol and review in an hour", why: "Misses an emergency.", errorType: "application" },
        { text: "Start a regular antihypertensive for essential hypertension", why: "The hypertension is episodic and reflex-driven.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Autonomic dysreflexia occurs with lesions at or above about T6. Bladder distension is the commonest trigger.",
      rule: "Dysreflexia: sit up, find the trigger.",
      safetyCritical: true,
    },
  },
  levels: {
    "High-energy trauma, fall or diving injury": { beginner: "A crash, fall or dive" },
    "Fracture or dislocation compresses the cord": { beginner: "Broken or shifted bones squash the cord" },
    "Secondary injury: ischaemia, oedema and inflammation": { beginner: "Swelling and poor blood flow add damage" },
    "Paralysis and sensory loss below the level": { beginner: "No movement or feeling below the injury" },
    "Loss of sympathetic outflow": { beginner: "Nerves that hold blood pressure up are cut off" },
    "Neurogenic shock: hypotension with bradycardia": { beginner: "Low blood pressure with a slow pulse" },
    "Respiratory failure in cervical injury": { beginner: "Weak breathing after a neck injury" },
    "CT shows the bony injury, MRI the cord": { beginner: "Scans show the bones and the cord" },
    "Pressure ulcers, thrombosis, neurogenic bladder, autonomic dysreflexia": { beginner: "Skin sores, clots, bladder problems and pressure surges" },
  },
  enquiry: {
    opening: "Straight after a cord injury the limbs are floppy with no reflexes, yet months later the same limbs are stiff with brisk reflexes.",
    questions: [
      {
        question: "Why does a cut-off spinal cord first go silent and then become overactive?",
        status: "emerging",
        answer: {
          beginner: "The cord below the injury is not damaged, but it has suddenly lost the signals from the brain that kept it ready to respond. For a while it does very little. Over weeks it adjusts and starts responding too strongly, because the brain is no longer there to calm it.",
          student: "Spinal shock is thought to reflect sudden loss of descending facilitation, leaving motor neurones hyperpolarised. Reflexes return in stages, and hyperreflexia and spasticity follow as the isolated segments become more excitable without descending inhibition.",
          advanced: "Proposed mechanisms for the late phase include denervation supersensitivity, up-regulation of receptors and sprouting of new synapses from surviving afferents and interneurones. The timing of each phase varies between people and between reflexes, and the human evidence is largely observational.",
        },
        discriminate: "If recovery of reflexes were simply the cord waking up, they would return to normal; the overshoot into hyperreflexia points to structural or receptor change in the isolated segments.",
        limits: "Much of the cellular detail comes from animal models, and the definition of when spinal shock ends is not agreed.",
        claims: ["NEU-SCI-010"],
      },
    ],
  },
  sources: [S.ng41, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-SCI-010", text: "Spinal tract anatomy and crossing, primary and secondary cord injury, spinal shock and neurogenic shock, segmental supply of the diaphragm and sympathetic outflow, incomplete cord syndromes, autonomic dysreflexia and the long-term complications of cord injury. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-SCI-001", text: "NICE NG41: assess in a catastrophic haemorrhage, airway with in-line spinal immobilisation, breathing, circulation, disability sequence; protect the cervical spine with manual in-line immobilisation, especially during airway interventions; use the Canadian C-spine rule to decide on full in-line immobilisation (semi-rigid collar unless contraindicated, scoop stretcher) and imaging; do not transport on a longboard; take suspected spinal cord injury to a major trauma centre, not directly to a spinal cord injury centre; image urgently: CT in adults (16 or over), MRI in children with strong suspicion, and MRI after CT whenever there is a neurological abnormality that could be due to cord injury; the trauma team leader contacts the spinal surgeon immediately and the surgeon contacts the spinal cord injury centre within 4 hours; do not use methylprednisolone, nimodipine or naloxone for neuroprotection.", source: "nice-ng41", locator: "Recommendations 1.1.1-1.1.19, 1.3.1-1.3.7, 1.4.1-1.4.9, 1.5.1-1.5.9, 1.6.1-1.6.4, 1.7.1-1.7.3", review: "unreviewed" },
    { id: "NEU-SCI-020", text: "Neurological examination including sacral sparing, blood gas and vital capacity, management of neurogenic shock (fluids, vasopressors, atropine), catheter, pressure care, rehabilitation, ventilation for respiratory failure, and autonomic dysreflexia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
