import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Choking (presentation). Teaching draft, not clinically reviewed.
 * First aid, airway and referral points are general UK teaching and have not been checked
 * against Resuscitation Council UK, NICE or other UK guidance.
 */
export const choking: TopicPage = {
  slug: "choking",
  vignette: {
    text:
      "A 74-year-old man is eating steak in a hospital café when he suddenly stands up, clutches his throat and cannot speak. His attempts to cough make no sound. His lips are turning blue. He is still standing and looking at you in panic.",
    question: "What is happening, and what do you do first?",
    reveal:
      "Severe foreign body airway obstruction: a bolus of food has blocked his larynx completely. He cannot speak or cough effectively, so encouraging him to cough will not work. Shout for help, give up to five back blows, and if they fail, up to five abdominal thrusts, alternating the two. If he becomes unconscious, lower him to the ground, call the resuscitation team and start cardiopulmonary resuscitation. After successful abdominal thrusts he needs medical review for internal injury.",
  },
  summary: {
    beginner:
      "Choking is when something, usually food, gets stuck in the throat or windpipe and blocks breathing. If the person can still cough and speak, the blockage is partial and coughing is the best way to clear it. If they cannot cough, speak or breathe, it is an emergency: back blows and abdominal thrusts (chest thrusts in a baby) push the object out.",
    student:
      "Choking is acute foreign body airway obstruction (FBAO). Assess severity first: an effective cough (can speak, cough loudly, breathe) means mild obstruction, so encourage coughing and watch closely. An ineffective cough (cannot speak, silent cough, cyanosis, falling consciousness) means severe obstruction: up to five back blows, then up to five abdominal thrusts, repeated; in infants under one year use back blows and chest thrusts instead. If the patient becomes unresponsive, start cardiopulmonary resuscitation (CPR). Objects that pass the larynx lodge in a bronchus, often the right, causing cough, unilateral wheeze and recurrent pneumonia; this is commonest in toddlers. Recurrent choking on food in an adult suggests impaired swallowing (stroke, dementia, Parkinson disease, alcohol) and needs a speech and language therapy assessment.",
    advanced:
      "The history of a choking episode is more sensitive than examination or plain radiography for an inhaled foreign body in a child: most inhaled objects (nuts, food, plastic) are radiolucent, and the radiograph is often normal, so a convincing history alone justifies bronchoscopy. In adults with dysphagia, aspiration may be silent, with no cough at all, because laryngeal sensation is impaired; choking episodes then understate the true risk of aspiration pneumonia.",
  },
  normal: {
    beginner: "When we swallow, a flap and the voice box close the windpipe so food goes down the food pipe. If anything goes the wrong way, a strong cough throws it out.",
    student:
      "Swallowing closes the airway in sequence: the larynx rises, the vocal folds adduct, the epiglottis tilts over the inlet and breathing pauses. Any material touching the larynx or trachea triggers a reflex cough: a deep breath, closure of the glottis, a pressure build-up and an explosive release.",
    advanced: "The narrowest part of the adult airway is the glottis; in young children it has traditionally been described as the subglottis, and a small reduction in radius there greatly raises resistance.",
  },
  keyPoints: [
    "Can they cough and speak? Effective cough: encourage it. Ineffective: act.",
    "Severe obstruction in an adult or child: five back blows, then five abdominal thrusts, repeated.",
    "Infant under one year: back blows and chest thrusts, never abdominal thrusts.",
    "Unresponsive: start CPR.",
    "A choking episode followed by cough or unilateral wheeze in a toddler: inhaled foreign body until proved otherwise.",
  ],
  mechanism: [
    {
      id: "protect",
      kind: "trigger",
      label: "Swallowing and coughing protect the airway",
      why: {
        beginner: "Normally the airway closes when we swallow and a cough clears anything that goes the wrong way. Choking happens when something gets past these defences.",
        student: "Causes: a large or poorly chewed bolus, talking or laughing while eating, alcohol or sedation, a weak swallow after stroke or in neurodegenerative disease, and small objects in young children.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "partial",
      kind: "process",
      label: "Partial blockage leaves room for air",
      from: [{ id: "protect", verb: "if the object partly blocks the larynx, then", type: "causes" }],
      why: {
        beginner: "Some air still gets past the object, so the person can cough hard and try to push it out.",
        student: "Air moves past the obstruction, so the cough reflex can generate the pressure and flow needed to expel it.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "complete",
      kind: "process",
      label: "Complete blockage stops all airflow",
      from: [{ id: "protect", verb: "if the object fills the airway, then", type: "causes" }],
      why: {
        beginner: "No air can get in or out, so the person cannot cough, speak or breathe.",
        student: "Without inspiration there is no air to cough with; oxygen falls within minutes and carbon dioxide rises.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "distal",
      kind: "process",
      label: "A small object passes into a bronchus",
      from: [{ id: "protect", verb: "if the object is small, then", type: "causes" }],
      why: {
        beginner: "A small object can slip past the voice box and stick further down, in one of the tubes to a lung.",
        student: "Often in a toddler; the right main bronchus is wider and more vertical in adults, though in young children either side is affected. The object can act as a ball valve, trapping air, or block the bronchus completely, causing collapse.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "impaired",
      kind: "process",
      label: "A weak swallow lets food enter the airway",
      from: [{ id: "protect", verb: "if swallowing or sensation is impaired, then", type: "causes" }],
      why: {
        beginner: "After a stroke, or with some brain conditions, the swallow is weak or slow, so food or drink can go the wrong way again and again.",
        student: "Oropharyngeal dysphagia from stroke, dementia, Parkinson disease, motor neurone disease, head and neck cancer or reduced consciousness causes repeated choking and aspiration, sometimes silent.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "effective",
      kind: "symptom",
      label: "Effective cough: can speak and breathe",
      from: [{ id: "partial", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Loud coughing and being able to speak show air is still moving.",
        student: "Mild obstruction: the patient is distressed but can speak, cough loudly and take a breath before each cough. Encourage coughing and do not slap or thrust, which may convert a partial obstruction into a complete one.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "ineffective",
      kind: "sign",
      label: "Silent cough, cannot speak, cyanosis",
      from: [{ id: "complete", verb: "shows as", type: "reveals" }],
      predict: "The patient is clutching their throat but no sound comes out. Will encouraging them to cough help?",
      why: {
        beginner: "No sound, no speech and blue lips mean no air is moving. Coughing cannot work, so they need back blows and thrusts.",
        student: "Severe obstruction: unable to speak or breathe, silent or absent cough, wheeze or stridor may stop, cyanosis, then loss of consciousness.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Unilateral air trapping or collapse on imaging",
      from: [{ id: "distal", verb: "may show on imaging as", type: "reveals" }],
      why: {
        beginner: "An X-ray may show one lung over-inflated or collapsed, although many objects do not show up at all.",
        student: "Look for a radio-opaque object, unilateral hyperinflation (ball valve), mediastinal shift on expiration, collapse or consolidation. A normal film does not exclude an inhaled foreign body.",
      },
      claims: ["RSP-CHK-010"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Hypoxic cardiac arrest",
      from: [{ id: "complete", verb: "if not relieved, leads to", type: "risk" }],
      why: {
        beginner: "Without air, the brain and heart run out of oxygen within minutes and the heart stops.",
        student: "Severe hypoxaemia causes bradycardia, then pulseless electrical activity or asystole. Other complications: aspiration pneumonia, recurrent pneumonia or bronchiectasis behind a retained bronchial object, and injury from abdominal thrusts.",
      },
      claims: ["RSP-CHK-010"],
    },
  ],
  mindMap: [
    { label: "Upper airway obstruction", items: ["Food bolus at the larynx", "Small object in a child", "Dentures or teeth"] },
    { label: "Bronchial foreign body", items: ["Nuts and seeds", "Small toys", "Teeth after trauma"] },
    { label: "Impaired swallow", items: ["Stroke", "Dementia", "Parkinson disease", "Motor neurone disease", "Alcohol or sedation", "Head and neck cancer"] },
    { label: "Mimics", items: ["Anaphylaxis with angio-oedema", "Epiglottitis", "Croup", "Laryngospasm", "Oesophageal food bolus", "Panic"] },
    { label: "Red flags", items: ["Unable to speak or cough", "Cyanosis", "Falling consciousness", "Stridor", "Drooling and unable to swallow saliva"] },
    { label: "Key steps", items: ["Back blows", "Abdominal thrusts", "Chest thrusts in infants", "CPR if unresponsive", "Laryngoscopy and forceps", "Rigid bronchoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden onset while eating or playing, often witnessed", node: "protect" },
      { text: "Coughing, gagging and distress, but able to speak", node: "effective", presents: ["cough"] },
      { text: "A cough, wheeze or recurrent chest infection after a choking episode in a child", node: "distal", presents: ["wheeze"] },
      { text: "Coughing or choking with food or drinks, a wet voice after swallowing", node: "impaired", presents: ["swallowing-problems"] },
    ],
    signs: [
      { text: "Unable to speak, silent cough, hands at the throat", node: "ineffective" },
      { text: "Cyanosis and falling consciousness", node: "ineffective", presents: ["cyanosis", "decreased-loss-of-consciousness"] },
      { text: "Stridor if obstruction is high and partial", node: "partial", presents: ["stridor"] },
      { text: "Unilateral reduced breath sounds or wheeze", node: "distal" },
    ],
    labs: [
      { text: "Chest radiograph: unilateral hyperinflation, collapse, or normal", node: "film" },
      { text: "Falling oxygen saturation", node: "complete" },
    ],
  },
  investigations: {
    initial: [
      { test: "Bedside severity assessment: can the patient speak, cough and breathe?", shows: "Separates mild from severe obstruction, which decides the first action. Treatment comes before any test.", node: "ineffective", claims: ["RSP-CHK-001", "RSP-CHK-020"] },
      { test: "Oxygen saturation and respiratory examination once the airway is clear", shows: "Residual obstruction, unilateral signs or aspiration.", node: "distal", claims: ["RSP-CHK-020"] },
    ],
    confirmatory: [
      {
        test: "Chest radiograph (inspiratory and expiratory views where feasible)",
        shows: {
          beginner: "Pictures of the chest breathing in and out may show one lung trapping air.",
          student: "Radio-opaque objects, air trapping, collapse or consolidation. Many objects are radiolucent, so a normal film does not exclude one.",
        },
        node: "film",
        claims: ["RSP-CHK-020"],
      },
      { test: "CT of the chest", shows: "Locates a suspected bronchial foreign body when the history is uncertain and the patient is stable.", node: "distal", claims: ["RSP-CHK-020"] },
    ],
    definitive: [
      { test: "Rigid bronchoscopy", shows: "Confirms and removes an inhaled foreign body; indicated on a convincing history even with a normal radiograph.", node: "distal", claims: ["RSP-CHK-020"] },
      { test: "Speech and language therapy swallow assessment, with videofluoroscopy or fibreoptic endoscopic evaluation if needed", shows: "Whether and why food or fluid is entering the airway in recurrent choking.", node: "impaired", claims: ["RSP-CHK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Effective cough: encourage coughing and stay with the patient; watch for deterioration", claims: ["RSP-CHK-001"] },
      { action: "Ineffective cough, conscious adult or child over one year: up to five back blows, then up to five abdominal thrusts; if not relieved, call 999 and keep alternating", claims: ["RSP-CHK-001", "RSP-CHK-002"] },
      { action: "Infant under one year: up to five back blows, then up to five chest thrusts, repeated", claims: ["RSP-CHK-002"] },
      { action: "Unresponsive: call for help and start cardiopulmonary resuscitation; no blind finger sweeps; remove an object only if visible", claims: ["RSP-CHK-001", "RSP-CHK-002"] },
    ],
    firstLine: [
      { action: "In hospital: high-flow oxygen, laryngoscopy and removal with Magill forceps by a skilled practitioner, then airway management as needed", claims: ["RSP-CHK-020"] },
      { action: "Medical review after abdominal thrusts or if symptoms persist, to look for internal injury or a retained object", claims: ["RSP-CHK-001", "RSP-CHK-020"] },
    ],
    definitive: [
      { action: "Suspected bronchial foreign body: refer for rigid bronchoscopy", claims: ["RSP-CHK-020"] },
      { action: "Recurrent choking from a weak swallow: speech and language therapy assessment, modified food and fluid textures, supervised eating and treatment of the cause", claims: ["RSP-CHK-020"] },
    ],
    escalation: [
      { action: "Cannot remove the obstruction or oxygenate: emergency front-of-neck access (cricothyroidotomy) by a trained clinician", claims: ["RSP-CHK-020"] },
    ],
  },
  reasoning: [
    { answer: "Swallowing closes the airway, and a reflex cough expels anything that enters the larynx or trachea." },
    { answer: "An object partly or completely blocks the larynx or trachea, passes into a bronchus, or enters because the swallow is weak." },
    { answer: "Complete obstruction causes hypoxia and cardiac arrest within minutes; a retained bronchial object causes collapse and recurrent infection; repeated aspiration causes pneumonia." },
    { answer: "Sudden distress while eating, with an effective or ineffective cough; in a child, cough or unilateral wheeze after an episode; in an older adult, coughing with meals." },
    { answer: "Most likely: a food bolus or small object. Most dangerous: complete airway obstruction. Mimics: anaphylaxis with angio-oedema, epiglottitis, croup, laryngospasm, an oesophageal food bolus." },
    { answer: "Cannot speak or cough, cyanosis, falling consciousness, stridor, drooling with inability to swallow saliva." },
    { answer: "Grade severity by the cough, then escalate from coughing to back blows and thrusts to CPR; remove any retained object; prevent recurrence by treating the swallow." },
    { answer: "The patient's age (infant chest thrusts), consciousness (CPR), whether the object is above or below the larynx, and whether choking keeps happening." },
  ],
  twist: {
    change: "A 2-year-old had a coughing fit while eating peanuts a week ago. She now has a persistent cough and a wheeze heard only on the right. Her chest radiograph is reported as normal.",
    consequence: "A convincing history with unilateral signs means an inhaled foreign body until proved otherwise. A normal radiograph does not exclude it; she needs referral for rigid bronchoscopy, not an inhaler.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a choking person who can cough loudly should be encouraged to cough, but one with a silent cough needs back blows.",
      prompt: "What does a cough need in order to work?",
      keyPoints: ["A cough needs air drawn in behind the obstruction", "Partial obstruction lets air pass, so coughing can expel the object", "Complete obstruction allows no inspiration, so the cough is silent and useless", "Back blows and thrusts generate pressure from outside"],
      model: "A cough works by drawing in air, closing the glottis, building pressure and releasing it. With partial obstruction air still moves, so the patient's own cough is the most effective tool. With complete obstruction no air enters, the cough is silent and ineffective, and back blows and abdominal thrusts are needed to raise pressure and dislodge the object.",
      rule: "Loud cough: let them cough. Silent cough: act.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at a restaurant suddenly stops talking, grips her throat, cannot make a sound and is becoming blue.",
      prompt: "What is the diagnosis and how severe is it?",
      keyPoints: ["Foreign body airway obstruction", "Severe: unable to speak, ineffective cough", "Cyanosis shows failing oxygenation", "Needs back blows and abdominal thrusts now"],
      model: "Severe foreign body airway obstruction. She cannot speak or cough, so air is not moving; start back blows, then abdominal thrusts, and start CPR if she becomes unresponsive.",
      answerLabel: "Severe foreign body airway obstruction",
      rule: "Cannot speak, cannot cough: severe obstruction.",
    },
    q3: {
      kind: "management",
      stem: "A conscious 6-month-old infant is choking on a piece of food. The cough has become silent and the infant is pale and blue.",
      lead: "What is the correct sequence of first aid?",
      options: [
        { text: "Up to five back blows, then up to five chest thrusts", why: "Correct. The infant sequence uses chest thrusts." },
        { text: "Up to five back blows, then up to five abdominal thrusts", why: "Abdominal thrusts risk injury to the large liver and abdominal organs in an infant.", errorType: "application" },
        { text: "Blind finger sweep of the mouth", why: "May push the object deeper; remove only if visible.", errorType: "knowledge" },
        { text: "Encourage the infant to cough and observe", why: "The cough is ineffective; waiting allows hypoxia.", errorType: "discrimination" },
        { text: "Start full CPR immediately", why: "CPR is for an unresponsive infant; this infant is still conscious.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In infants under one year, back blows alternate with chest thrusts. Abdominal thrusts are used from one year of age.",
      rule: "Infant: back blows and chest thrusts.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 60-year-old man felt a piece of meat stick behind his lower sternum while eating. He is drooling and cannot swallow his saliva, but is speaking in full sentences and breathing comfortably.",
      lead: "Where is the obstruction most likely to be?",
      options: [
        { text: "Oesophagus", why: "Correct. Food bolus obstruction of the oesophagus: unable to swallow, but the airway is clear." },
        { text: "Larynx", why: "He would be unable to speak.", errorType: "reading" },
        { text: "Trachea", why: "He would have stridor and respiratory distress.", errorType: "discrimination" },
        { text: "Right main bronchus", why: "Would cause cough and unilateral signs, not drooling.", errorType: "discrimination" },
        { text: "Nasopharynx", why: "Does not explain retrosternal sticking or drooling.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Speaking and breathing normally means the airway is open. Drooling with retrosternal sticking means an oesophageal food bolus, which needs urgent endoscopy and later investigation of the oesophagus.",
      rule: "Can speak but cannot swallow saliva: food pipe, not windpipe.",
    },
    q5: {
      kind: "investigation",
      stem: "A 3-year-old boy coughed and spluttered while eating popcorn two days ago. He now has a persistent cough and reduced breath sounds on the left. A chest radiograph is normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Referral for rigid bronchoscopy", why: "Correct. A convincing history with focal signs needs bronchoscopy even with a normal film." },
        { text: "Reassure, as the radiograph is normal", why: "Most inhaled objects are radiolucent.", errorType: "reading" },
        { text: "A course of oral antibiotics and review in two weeks", why: "Treats a complication but leaves the object in place.", errorType: "application" },
        { text: "A salbutamol inhaler trial", why: "Unilateral signs after choking are not asthma.", errorType: "discrimination" },
        { text: "Sputum culture", why: "Does not find or remove the object.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "History is the most important clue to an inhaled foreign body. Bronchoscopy both confirms and treats it.",
      rule: "Choking history plus focal signs: bronchoscopy.",
    },
  },
  levels: {
    "Swallowing and coughing protect the airway": { beginner: "The body keeps food out of the windpipe" },
    "Partial blockage leaves room for air": { beginner: "The blockage still lets some air through" },
    "Complete blockage stops all airflow": { beginner: "No air can get through" },
    "A small object passes into a bronchus": { beginner: "A small object slips down into the lung" },
    "A weak swallow lets food enter the airway": { beginner: "A weak swallow lets food go the wrong way" },
    "Effective cough: can speak and breathe": { beginner: "Coughing hard and still talking" },
    "Silent cough, cannot speak, cyanosis": { beginner: "No sound, no words, turning blue" },
    "Unilateral air trapping or collapse on imaging": { beginner: "An X-ray may show one side trapped or collapsed" },
    "Hypoxic cardiac arrest": { beginner: "The heart stops from lack of oxygen" },
  },
  enquiry: {
    opening: "First aid for choking has changed over the years, and different countries still teach slightly different sequences.",
    questions: [
      {
        question: "Why are back blows taught before abdominal thrusts?",
        status: "debated",
        answer: {
          beginner: "Back blows are simple and less likely to cause injury, so they are tried first. Abdominal thrusts push harder but can hurt the organs inside.",
          student: "Each manoeuvre raises airway pressure in a different way. Back blows are quick and low-risk; abdominal thrusts generate more pressure but can injure abdominal and thoracic organs, which is why anyone who received them needs medical review.",
          advanced: "The evidence comes mainly from case reports, cadaver and manikin studies and pressure measurements in volunteers, not from trials, because randomising choking patients is not possible. Resuscitation bodies weigh the same limited evidence and have reached slightly different sequences, which is why teaching differs internationally.",
        },
        discriminate: "Comparing pressures generated by each manoeuvre in models, and outcomes in large registries of real choking events, would help separate them.",
        limits: "Registries record events that were reported, so mild episodes and bystander success are under-counted.",
        claims: ["RSP-CHK-010"],
      },
    ],
  },
  sources: [S.rcukPls2025, S.rcukFirstAid2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-CHK-010", text: "Airway protection by swallowing and the cough reflex; partial and complete foreign body airway obstruction; bronchial foreign bodies in children and ball-valve air trapping; oropharyngeal dysphagia and silent aspiration; signs separating effective from ineffective cough; radiolucency of most inhaled objects; hypoxic cardiac arrest and other complications; the limited evidence base for choking manoeuvres. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-CHK-001", text: "Adult choking: suspect it when a person suddenly cannot speak or cough, especially while eating; ask if they are choking and encourage coughing. If the cough is absent or becomes ineffective, give up to five back blows, then up to five abdominal thrusts; if still obstructed, call 999 and keep alternating five back blows and five abdominal thrusts until relieved or the person becomes unresponsive, then start CPR. No blind finger sweeps. Anyone treated with abdominal thrusts or chest compressions should be assessed by a healthcare practitioner afterwards.", source: "rcuk-first-aid-2025", locator: "Choking in an adult", review: "unreviewed" },
    { id: "RSP-CHK-002", text: "Child choking: suspect it if a child cannot speak or cry aloud, especially while eating, feeding or playing; call the ambulance service early and encourage an older child to cough. If coughing is impossible or ineffective, give up to 5 back blows (infant face down along the forearm, head low), then up to 5 thrusts: chest thrusts in infants, abdominal thrusts in children and adolescents; keep alternating while conscious and stop as soon as the obstruction is relieved. No blind finger sweeps; one sweep only for a clearly visible object. If the child becomes unconscious, start CPR with five rescue breaths.", source: "rcuk-pls-2025", locator: "Foreign body airway obstruction", review: "unreviewed" },
    { id: "RSP-CHK-020", text: "Severity assessment by cough effectiveness; encourage coughing if effective; back blows then abdominal thrusts for adults and children over one year, back blows then chest thrusts for infants; CPR if unresponsive; laryngoscopy and Magill forceps; medical review after abdominal thrusts; chest radiograph and CT; rigid bronchoscopy on a convincing history; speech and language therapy assessment and texture modification for recurrent choking; front-of-neck access when oxygenation fails. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
