import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Foreign body (ear, nose and throat): how objects pass protective reflexes and where they lodge (ear canal, nose,
 * airway, oesophagus, pharynx), why button batteries and magnets are emergencies, and the first-hour approach from
 * choking first aid to removal. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const foreignBody: TopicPage = {
  slug: "foreign-body",
  vignette: {
    text:
      "A 2-year-old boy is brought in two hours after his mother found him with a remote control whose battery cover was open; one small disc-shaped battery is missing. He is drooling, keeps refusing drinks and has vomited once. He is breathing comfortably with no stridor, oxygen saturation 99% on air, and he is alert.",
    question: "What is the most likely problem, and what must happen first?",
    reveal:
      "An ingested button battery lodged in the oesophagus. Drooling and refusal of drinks suggest it is stuck rather than passed into the stomach. A button battery in contact with the moist oesophageal lining generates a current that produces hydroxide at the negative pole, causing a deep alkaline burn within a couple of hours, with risk of perforation, fistula into the trachea and erosion into the aorta. He needs an urgent chest and abdominal radiograph (the battery shows a double ring or halo on the front view) and emergency endoscopic removal if it is in the oesophagus. Nothing should delay removal.",
  },
  summary: {
    beginner:
      "Young children often push small objects into their ears or nose, or swallow or breathe them in. Most are harmless and can be removed calmly. Some are emergencies: anything blocking breathing, button batteries (which burn through tissue quickly), several magnets swallowed together, and sharp objects. Choking needs immediate first aid.",
    student:
      "Ear canal and nasal foreign bodies are common in children; unilateral foul nasal discharge suggests a retained nasal object. Inhaled foreign bodies cause sudden choking then coughing, and may lodge in a bronchus (more often the right main bronchus) with unilateral wheeze, reduced breath sounds or later recurrent pneumonia. Swallowed objects lodge at oesophageal narrowings, most often at the level of cricopharyngeus; drooling and inability to swallow saliva suggest impaction. Fish bones often lodge in the tonsil or base of tongue. Button batteries in the oesophagus, nose or ear, and multiple magnets anywhere in the gut, need emergency removal or surgical review.",
    advanced:
      "A normal chest radiograph does not exclude an inhaled foreign body, because most are radiolucent (nuts, food); expiratory films may show air trapping, and a convincing choking history warrants bronchoscopy. Many fish bones are poorly radio-opaque, so a lateral neck film can mislead. Repeated or unexplained foreign bodies, or a story that does not fit the child's development, should prompt safeguarding consideration.",
  },
  normal: {
    beginner: "Coughing, gagging and swallowing usually keep objects out of the airway and moving through the gut.",
    student:
      "The larynx closes and the epiglottis tilts during swallowing; cough and gag reflexes expel material that reaches the larynx. The oesophagus has physiological narrowings at cricopharyngeus, where it is crossed by the aortic arch and left main bronchus, and at the lower oesophageal sphincter. The right main bronchus is wider, shorter and more vertical than the left.",
    advanced: "Young children have immature molar chewing, explore objects with their mouths and often run or laugh while eating, which disrupts the coordination of breathing and swallowing.",
  },
  keyPoints: [
    "Complete airway obstruction: choking first aid now (back blows, then abdominal thrusts, or chest thrusts in infants).",
    "Button battery in the oesophagus: emergency removal; nose or ear battery: urgent ENT.",
    "Two or more magnets swallowed: urgent surgical review.",
    "Unilateral foul nasal discharge in a child: nasal foreign body until proved otherwise.",
    "Sudden choking then wheeze or cough: inhaled foreign body; normal radiograph does not exclude it.",
  ],
  mechanism: [
    {
      id: "entry",
      kind: "trigger",
      label: "Small objects pass protective reflexes into ear, nose, airway or gullet",
      why: {
        beginner: "Small children put things into their ears, nose and mouth, and sometimes an object slips past the body's protective reflexes.",
        student: "Exploration, immature chewing and disrupted coordination of breathing and swallowing allow objects into the ear canal, nose, larynx or oesophagus.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "earnose",
      kind: "process",
      label: "Object lodges in the ear canal or nasal cavity",
      from: [{ id: "entry", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Beads, toy parts, food or insects get stuck in the ear or nose.",
        student: "Objects sit in the narrow bony part of the ear canal or on the nasal floor or under the inferior turbinate. Organic material swells and causes inflammation; live insects cause distress and noise.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "airway",
      kind: "process",
      label: "Inhaled object lodges in the larynx, trachea or a main bronchus",
      from: [{ id: "entry", verb: "leads to", type: "causes" }],
      predict: "Why do inhaled objects more often end up in the right lung?",
      why: {
        beginner: "Something breathed in sticks in the voice box or windpipe, or travels down into one lung.",
        student: "Large objects obstruct the larynx (complete obstruction is immediately life-threatening); smaller ones pass to a main bronchus, more often the right, causing partial obstruction, air trapping or collapse and infection distally.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "gullet",
      kind: "process",
      label: "Swallowed object impacts at an oesophageal narrowing or in the pharynx",
      from: [{ id: "entry", verb: "leads to", type: "causes" }],
      why: {
        beginner: "A swallowed coin, bone or lump of food gets stuck in the throat or gullet.",
        student: "Coins and batteries stop at cricopharyngeus; food bolus impaction in adults often reveals an underlying stricture or eosinophilic oesophagitis; fish bones lodge in the tonsil, base of tongue or vallecula.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "battery",
      kind: "process",
      label: "Button battery current makes hydroxide and burns the mucosa",
      from: [{ id: "gullet", verb: "becomes an emergency when", type: "causes" }],
      why: {
        beginner: "A button battery touching the wet lining makes a chemical that burns through the tissue within hours.",
        student: "Current through moist mucosa produces hydroxide ions at the negative pole, causing liquefactive necrosis; injury starts within minutes and can progress to perforation over hours to days. The same applies in the nose and ear.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "nasaldc",
      kind: "sign",
      label: "Unilateral foul nasal discharge or ear discharge with reduced hearing",
      from: [{ id: "earnose", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "A smelly discharge from one side of the nose, or a blocked, sore ear.",
        student: "A retained nasal object causes unilateral foul or blood-stained discharge; an ear canal object causes conductive hearing loss, pain or otitis externa.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "choke",
      kind: "symptom",
      label: "Sudden choking then cough, stridor or one-sided wheeze",
      from: [{ id: "airway", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The child suddenly chokes and coughs; then may be noisy breathing or wheezy on one side.",
        student: "A witnessed choking episode is the most useful feature. Stridor suggests laryngeal or tracheal obstruction; unilateral monophonic wheeze or reduced breath sounds suggest a bronchial object.",
      },
      claims: ["ENP-FOB-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Radiograph shows an opaque object, a battery halo or air trapping",
      from: [
        { id: "gullet", verb: "is located by", type: "reveals" },
        { id: "airway", verb: "may be shown by", type: "reveals" },
      ],
      why: {
        beginner: "An X-ray can show metal objects and batteries, but not most food or plastic.",
        student: "Chest and abdominal radiographs locate radio-opaque objects; a button battery shows a double ring (halo) on the front view and a step on the lateral. Air trapping or collapse suggests a radiolucent bronchial object.",
      },
      claims: ["ENP-FOB-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Airway obstruction, perforation, fistula or major haemorrhage",
      from: [
        { id: "airway", verb: "can cause", type: "risk" },
        { id: "battery", verb: "can cause", type: "risk" },
      ],
      why: "Complete airway obstruction causes hypoxic cardiac arrest within minutes. Battery burns can perforate the oesophagus, form a tracheo-oesophageal fistula or erode into the aorta; magnets attracting across bowel walls cause perforation and fistulae; a missed bronchial object causes recurrent pneumonia and bronchiectasis.",
      claims: ["ENP-FOB-010"],
    },
  ],
  mindMap: [
    { label: "Ear", items: ["Beads and toy parts", "Cotton bud tips", "Insects", "Button batteries"] },
    { label: "Nose", items: ["Beads, foam, food", "Button batteries", "Magnets either side of the septum"] },
    { label: "Airway", items: ["Nuts and food", "Small toy parts", "Teeth after trauma"] },
    { label: "Pharynx and oesophagus", items: ["Coins", "Button batteries", "Magnets", "Fish and chicken bones", "Food bolus (adults with strictures)", "Sharp objects"] },
    { label: "Red flags", items: ["Choking or stridor", "Drooling or unable to swallow saliva", "Button battery", "Two or more magnets", "Sharp or long objects", "Chest pain or surgical emphysema", "Repeated or unexplained events"] },
    { label: "Key tests", items: ["Otoscopy and anterior rhinoscopy", "Chest and abdominal radiograph", "Lateral neck radiograph", "Flexible nasendoscopy", "Rigid bronchoscopy", "Endoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Child says something is in the ear, or an ear is blocked or painful", node: "earnose", presents: ["painful-ear", "hearing-loss"] },
      { text: "Foul or blood-stained discharge from one nostril", node: "nasaldc", presents: ["ear-and-nasal-discharge", "epistaxis-presentation"] },
      { text: "Sudden choking while eating or playing, then coughing or noisy breathing", node: "choke", presents: ["choking", "stridor", "wheeze", "cough"] },
      { text: "Drooling, refusing to eat or drink, pain on swallowing", node: "gullet", presents: ["swallowing-problems"] },
      { text: "Sharp pricking feeling in the throat after eating fish", node: "gullet" },
    ],
    signs: [
      { text: "Object visible in the ear canal or nostril", node: "earnose" },
      { text: "Stridor, cyanosis or silent ineffective cough", node: "harm", presents: ["cyanosis"] },
      { text: "Unilateral wheeze or reduced breath sounds", node: "choke" },
      { text: "Neck or chest tenderness, surgical emphysema, fever after an ingestion", node: "harm", presents: ["chest-pain", "fever"] },
    ],
    labs: [
      { text: "Double ring (halo) on the frontal radiograph: button battery", node: "xray", claims: ["ENP-FOB-020"] },
      { text: "Hyperinflation or collapse of one lung, or a visible opaque object", node: "xray", claims: ["ENP-FOB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Airway assessment first; then otoscopy and anterior rhinoscopy with good light, and examination of the mouth",
        shows: {
          beginner: "Checks the child is breathing safely, then looks for the object.",
          student: "Effective versus ineffective cough; stridor; visible object in the ear canal or nasal cavity; fish bone on the tonsil or tongue base.",
        },
        node: "earnose",
        claims: ["ENP-FOB-020"],
      },
      { test: "Chest and abdominal radiograph (including the neck) for any swallowed object of unknown type or a possible battery or magnet", shows: "Location, number and type of radio-opaque objects; battery halo.", node: "xray", claims: ["ENP-FOB-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy for a suspected pharyngeal fish bone", shows: "Bone in the tonsil, vallecula or piriform fossa.", node: "gullet", claims: ["ENP-FOB-020"] },
      { test: "Expiratory or decubitus chest films, or CT, if an inhaled object is suspected but not seen", shows: "Air trapping or the object itself.", node: "xray", claims: ["ENP-FOB-020"] },
    ],
    definitive: [
      { test: "Rigid bronchoscopy for suspected inhalation; endoscopy for oesophageal impaction", shows: "Confirms and removes the object in the same procedure.", node: "airway", claims: ["ENP-FOB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Choking with ineffective cough: call for help, back blows then abdominal thrusts (chest thrusts in infants), and start CPR if unresponsive; do not do blind finger sweeps", claims: ["ENP-FOB-001", "ENP-FOB-002", "ENP-FOB-020"] },
      { action: "Button battery in the oesophagus: emergency endoscopic removal without delay; nil by mouth; in the nose or ear: urgent ENT removal", claims: ["ENP-FOB-020"] },
    ],
    firstLine: [
      { action: "Nasal object in a cooperative child: positive pressure (a parent blows into the mouth while blocking the clear nostril), then removal with hook or forceps by a trained clinician", claims: ["ENP-FOB-020"] },
      { action: "Ear object: remove under direct vision with suitable instruments; drown a live insect with oil first; do not syringe organic material or batteries", claims: ["ENP-FOB-020"] },
      { action: "Coin or blunt object past the oesophagus in a well child: usually passes; safety-net for pain, vomiting or blood in stool", claims: ["ENP-FOB-020"] },
    ],
    definitive: [
      { action: "Failed or unsafe removal, or uncooperative child: ENT removal under general anaesthetic; inhaled object: rigid bronchoscopy", claims: ["ENP-FOB-020"] },
      { action: "Impacted oesophageal object or food bolus with inability to swallow saliva: urgent endoscopy, then look for an underlying cause", claims: ["ENP-FOB-020"] },
    ],
    escalation: [
      { action: "Two or more magnets, sharp objects in the oesophagus, or signs of perforation: urgent surgical or endoscopic review. Repeated or unexplained foreign bodies: consider safeguarding", claims: ["ENP-FOB-020"] },
    ],
  },
  reasoning: [
    { answer: "Cough, gag, laryngeal closure and coordinated swallowing keep objects out of the airway and moving through the gut." },
    { answer: "An object passes those defences and lodges in the ear canal, nose, larynx, a bronchus, the pharynx or an oesophageal narrowing." },
    { answer: "Pain, discharge, hearing loss, airway obstruction, recurrent pneumonia, and for batteries and magnets, burns, perforation and fistulae." },
    { answer: "A witnessed episode, the type of object, choking, drooling, unilateral discharge, unilateral wheeze, and what examination and radiographs show." },
    { answer: "Common: ear and nasal objects in children, fish bones, coins. Dangerous: complete airway obstruction, button batteries, multiple magnets, sharp objects, impacted food bolus, missed bronchial objects." },
    { answer: "Ineffective cough, stridor or cyanosis, drooling or inability to swallow saliva, a battery or magnets, chest pain or surgical emphysema, inconsistent history." },
    { answer: "Secure the airway, remove dangerous objects urgently, remove simple ones calmly once, and avoid repeated failed attempts." },
    { answer: "Object type (battery, magnets, sharp), location on radiograph, symptoms of impaction and cooperation of the child change urgency and route of removal." },
  ],
  twist: {
    change: "A 3-year-old girl had a coughing fit while eating peanuts a week ago. Since then she has had a cough and a wheeze heard only on the right. Her chest radiograph is reported as normal.",
    consequence: "A radiolucent inhaled peanut in the right bronchus is likely despite the normal film. She needs rigid bronchoscopy, not just asthma treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a button battery stuck in the oesophagus is more dangerous than a coin of the same size.",
      prompt: "What does the battery do when it touches moist mucosa?",
      keyPoints: ["Battery completes a circuit through moist mucosa", "Hydroxide generated at the negative pole", "Alkaline liquefactive necrosis", "Damage begins within minutes to hours", "Risk of perforation, fistula, aortic erosion"],
      model: "A coin causes obstruction and local pressure only. A button battery passes current through the moist mucosa, generating hydroxide ions at the negative pole, which cause alkaline liquefactive necrosis within hours. The burn can progress to perforation, tracheo-oesophageal fistula or erosion into the aorta, so removal is an emergency.",
      rule: "Batteries burn; coins block.",
    },
    q2: {
      kind: "recognition",
      stem: "An 18-month-old is eating at a family meal when she suddenly cannot cry or cough, is making no sound and is turning blue.",
      prompt: "What is happening and what do you do?",
      keyPoints: ["Sudden onset during eating", "Silent, ineffective cough", "Cyanosis", "Complete airway obstruction", "Back blows then chest thrusts for infants or abdominal thrusts for older children; CPR if unresponsive"],
      model: "Complete airway obstruction by an inhaled foreign body. Shout for help and give up to five back blows, then thrusts (abdominal thrusts for a child over 1 year), repeating while she is conscious; if she becomes unresponsive, start CPR and call for emergency help.",
      answerLabel: "Choking with complete airway obstruction",
      rule: "Silent cough, turning blue: back blows and thrusts now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-year-old boy pushed a dried pea into his right ear an hour ago. He is cooperative and the pea is visible in the outer canal.",
      lead: "Which approach is most appropriate?",
      options: [
        { text: "Remove under direct vision with a hook or forceps by a trained clinician", why: "Correct. A single, careful attempt with good light in a cooperative child." },
        { text: "Syringe the ear with warm water", why: "Water makes organic material swell and wedge further.", errorType: "knowledge" },
        { text: "Instil olive oil and wait a week", why: "Oil is for insects; delay lets the pea swell and cause infection.", errorType: "application" },
        { text: "Emergency removal under general anaesthetic tonight", why: "Not needed first in a cooperative child with an accessible object.", errorType: "threshold" },
        { text: "Prescribe antibiotic drops and review", why: "Does not remove the object.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Accessible ear objects in cooperative children are removed under direct vision; failed attempts or a deep object go to ENT.",
      rule: "Organic in the ear: never syringe.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-year-old swallowed an unknown small metal object an hour ago. She is well, eating and drinking normally.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Radiograph of the neck, chest and abdomen", why: "Correct. Locates the object and shows whether it is a battery or several magnets." },
        { text: "CT abdomen", why: "Unnecessary radiation as a first test for a metal object.", errorType: "application" },
        { text: "No imaging; it will pass", why: "Unknown metal objects may be batteries or magnets.", errorType: "threshold" },
        { text: "Barium swallow", why: "Obscures endoscopic view and is not used to find a metal object.", errorType: "knowledge" },
        { text: "Abdominal ultrasound", why: "Poor for locating metal objects in the gut.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Plain radiographs from neck to abdomen show where a radio-opaque object is and whether it is a battery or multiple magnets, which decides urgency.",
      rule: "Unknown metal swallowed: X-ray neck to bottom.",
    },
    q5: {
      kind: "management",
      stem: "A 3-year-old has a bead in the left nostril, visible just inside. He is upset but breathing comfortably.",
      lead: "What is the most appropriate first management?",
      options: [
        { text: "Positive pressure technique with a parent blowing into his mouth while the right nostril is blocked", why: "Correct. Simple, non-invasive and often successful first." },
        { text: "Push the bead backwards into the nasopharynx", why: "Risks inhalation.", errorType: "knowledge" },
        { text: "Leave it to come out on its own", why: "Retained nasal objects cause infection and may be inhaled; button batteries burn.", errorType: "threshold" },
        { text: "Immediate general anaesthetic", why: "Reserved for failed or unsafe attempts.", errorType: "sequencing" },
        { text: "Chest radiograph first", why: "Not needed for a visible nasal bead with no respiratory symptoms.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Try positive pressure first, then instruments by a trained clinician; ENT under anaesthetic if these fail. Exclude a battery.",
      rule: "Nose bead: blow first, then hook.",
    },
  },
  levels: {
    "Small objects pass protective reflexes into ear, nose, airway or gullet": { beginner: "Small objects get into the body" },
    "Object lodges in the ear canal or nasal cavity": { beginner: "Stuck in the ear or nose" },
    "Inhaled object lodges in the larynx, trachea or a main bronchus": { beginner: "Breathed into the windpipe or lung" },
    "Swallowed object impacts at an oesophageal narrowing or in the pharynx": { beginner: "Stuck in the throat or gullet" },
    "Button battery current makes hydroxide and burns the mucosa": { beginner: "A button battery burns the lining" },
    "Unilateral foul nasal discharge or ear discharge with reduced hearing": { beginner: "Smelly discharge from one side" },
    "Sudden choking then cough, stridor or one-sided wheeze": { beginner: "Choking, then cough or wheeze" },
    "Radiograph shows an opaque object, a battery halo or air trapping": { beginner: "An X-ray shows the object" },
    "Airway obstruction, perforation, fistula or major haemorrhage": { beginner: "Blocked breathing or a hole in the gut" },
  },
  enquiry: {
    opening: "An inhaled peanut is often missed for days or weeks, even after a clear choking episode.",
    questions: [
      {
        question: "Why are inhaled foreign bodies in children so often diagnosed late?",
        status: "established",
        answer: {
          beginner: "After the first choking fit the cough settles, the X-ray often looks normal, and the later cough and wheeze look like asthma or a chest infection.",
          student: "A symptom-free interval follows the initial episode; most objects are radiolucent; and later signs (wheeze, cough, recurrent pneumonia) mimic common illnesses. The choking history is often not volunteered unless asked for.",
          advanced: "Clinical decision rules combining history, examination and radiograph have been proposed to decide who needs bronchoscopy, balancing missed objects against negative procedures; their performance varies between settings.",
        },
        discriminate: "In children with a witnessed choking episode, how often does bronchoscopy find an object when examination and radiograph are both normal?",
        limits: "Studies are mostly retrospective from specialist centres, so they may overestimate the proportion with objects.",
        claims: ["ENP-FOB-010"],
      },
    ],
  },
  sources: [S.rcukPls2025, S.rcukFirstAid2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-FOB-010", text: "Protective airway and swallowing reflexes; sites where foreign bodies lodge in the ear, nose, larynx, bronchi, pharynx and oesophagus; right main bronchus anatomy; button battery injury by hydroxide generation; magnet injury; features of nasal, aural, inhaled and ingested foreign bodies; complications including airway obstruction, perforation, fistula, aortic erosion and bronchiectasis; reasons for delayed diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-FOB-001", text: "Adult choking: suspect it when a person suddenly cannot speak or cough, especially while eating; ask if they are choking and encourage coughing. If the cough is absent or becomes ineffective, give up to five back blows, then up to five abdominal thrusts; if still obstructed, call 999 and keep alternating five back blows and five abdominal thrusts until relieved or the person becomes unresponsive, then start CPR. No blind finger sweeps. Anyone treated with abdominal thrusts or chest compressions should be assessed by a healthcare practitioner afterwards.", source: "rcuk-first-aid-2025", locator: "Choking in an adult", review: "unreviewed" },
    { id: "ENP-FOB-002", text: "Child choking: suspect it if a child cannot speak or cry aloud, especially while eating, feeding or playing; call the ambulance service early and encourage an older child to cough. If coughing is impossible or ineffective, give up to 5 back blows (infant face down along the forearm, head low), then up to 5 thrusts: chest thrusts in infants, abdominal thrusts in children and adolescents; keep alternating while conscious and stop as soon as the obstruction is relieved. No blind finger sweeps; one sweep only for a clearly visible object. If the child becomes unconscious, start CPR with five rescue breaths.", source: "rcuk-pls-2025", locator: "Foreign body airway obstruction", review: "unreviewed" },
    { id: "ENP-FOB-020", text: "Airway assessment, otoscopy, rhinoscopy and oral examination; radiographs from neck to abdomen for swallowed objects; nasendoscopy for fish bones; expiratory films or CT; rigid bronchoscopy and endoscopy; choking first aid with back blows and thrusts and CPR; emergency removal of oesophageal button batteries and urgent removal from nose or ear; positive pressure and instrument removal of nasal objects; instrument removal of ear objects, oil for insects, no syringing of organic material; conservative care for passed blunt objects; removal under general anaesthetic; urgent endoscopy for impaction; urgent review for magnets, sharp objects or perforation; safeguarding consideration. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
