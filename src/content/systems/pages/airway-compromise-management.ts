import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Airway compromise and its management (upper airway obstruction in adults and children).
 * Teaching draft, not clinically reviewed. Written from general UK teaching; not yet checked against
 * UK guidance (Resuscitation Council UK, Difficult Airway Society, National Tracheostomy Safety Project).
 */
export const airwayCompromiseManagement: TopicPage = {
  slug: "airway-compromise-management",
  vignette: {
    text:
      "A 58-year-old woman who started a new blood pressure tablet three weeks ago comes to the emergency department with a swollen tongue and lips that have grown over two hours. Her voice sounds muffled, she is sitting bolt upright and a harsh noise is heard each time she breathes in. Her oxygen saturation is still normal on air.",
    question: "Why is a normal oxygen saturation no comfort here, and who needs to be called now?",
    reveal:
      "Threatened upper airway obstruction from angioedema, probably related to an angiotensin-converting enzyme inhibitor. Noisy breathing means the airway is already critically narrow; saturation falls late, just before collapse. Keep her upright, give high-flow oxygen, call the senior anaesthetist and ear, nose and throat team at once, treat the cause and prepare to secure the airway, including a front-of-neck airway if intubation fails.",
  },
  summary: {
    beginner:
      "The airway is the passage from the nose and mouth to the lungs. If it narrows or blocks, from swelling, an object, infection, injury or a floppy tongue in an unconscious person, air cannot get in. Noisy breathing is a warning that the passage is nearly closed. The steps are simple and done in order: call for help, give oxygen, open the airway by hand, then with tubes, and as a last resort through the front of the neck.",
    student:
      "Airway compromise is partial or complete obstruction anywhere from the lips to the carina. Causes: reduced consciousness (tongue and soft tissues), foreign body, anaphylaxis and angioedema, infection (epiglottitis, croup, deep neck space abscess), trauma and burns, tumour, bilateral vocal cord palsy, and blocked or displaced tracheostomy tubes. Signs: stridor, hoarse or muffled voice, drooling, tripod posture, accessory muscle use, see-saw breathing, then silence, cyanosis and exhaustion. Management is stepwise: call senior anaesthetic and ear, nose and throat (ENT) help early, sit upright, high-flow oxygen, airway manoeuvres (head tilt and chin lift, jaw thrust), suction, oropharyngeal or nasopharyngeal airway, supraglottic airway, tracheal intubation, and emergency front-of-neck access (FONA, scalpel cricothyroidotomy) in a cannot intubate, cannot oxygenate situation. Treat the cause in parallel: intramuscular adrenaline for anaphylaxis, nebulised adrenaline and steroids for swelling, back blows and abdominal thrusts for choking.",
    advanced:
      "Resistance rises with the inverse fourth power of the radius in laminar flow and more steeply still once flow is turbulent, so a small further loss of lumen produces sudden decompensation. Stridor phase localises the level (inspiratory: extrathoracic; expiratory: intrathoracic; biphasic: fixed lesion at glottis or subglottis). The simple ladder breaks down in a conscious patient with a critically narrow airway: sedation, lying flat or instrumentation can convert partial to complete obstruction, so awake techniques (awake fibreoptic or videolaryngoscopic intubation, awake tracheostomy under local anaesthetic) are planned by senior staff, often in theatre.",
  },
  normal: {
    beginner: "Air flows quietly through the nose and mouth, past the voice box and down the windpipe. Muscle tone holds the throat open and the swallowing reflex keeps food out.",
    student:
      "The upper airway is held patent by pharyngeal dilator muscle tone; the larynx protects the lower airway by closing during swallowing and by coughing. The cricoid ring is the only complete cartilage ring and the cricothyroid membrane lies just under the skin.",
    advanced: "In children the airway is narrower, the larynx higher and the subglottis the narrowest point, so the same thickness of oedema removes a far larger share of the cross-section.",
  },
  keyPoints: [
    "Stridor means critical narrowing: call senior anaesthetic and ENT help before the patient tires.",
    "Oxygen saturation falls late; a quiet, exhausted patient is worse, not better.",
    "Keep the patient upright and calm; do not lie flat or sedate without airway experts present.",
    "Ladder: manoeuvres, adjuncts, supraglottic airway, intubation, front-of-neck access.",
    "A laryngectomy patient can only be oxygenated and ventilated through the neck stoma.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Swelling, foreign body, infection, trauma, tumour or reduced consciousness",
      why: {
        beginner: "Anything that fills, squeezes or relaxes the throat can block it.",
        student: "Lumen (foreign body, secretions, blood), wall (oedema, infection, tumour, burns) or outside the wall (haematoma, abscess, goitre), plus loss of muscle tone in coma.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "narrow",
      kind: "process",
      label: "Upper airway lumen narrows",
      from: [{ id: "cause", verb: "reduces the", type: "causes" }],
      why: {
        beginner: "The passage for air becomes smaller.",
        student: "In the unconscious patient the tongue and soft palate fall against the posterior pharyngeal wall; in the awake patient oedema or a mass encroaches on the lumen.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "resistance",
      kind: "process",
      label: "Resistance rises steeply and flow becomes turbulent",
      from: [{ id: "narrow", verb: "so that", type: "causes" }],
      predict: "If the radius of the airway halves, roughly how much harder is it to move the same air?",
      why: {
        beginner: "A slightly narrower tube is much harder to breathe through, like a pinched straw.",
        student: "Resistance varies with the inverse fourth power of the radius: halving the radius raises resistance about sixteen-fold, more once flow is turbulent.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "stridor",
      kind: "sign",
      label: "Stridor, muffled or hoarse voice, drooling",
      from: [{ id: "resistance", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "Air squeezing through a narrow gap makes a harsh, high-pitched noise.",
        student: "Inspiratory stridor points above the thoracic inlet; a muffled voice and drooling point to the supraglottis, hoarseness to the glottis.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "work",
      kind: "compensation",
      label: "Increased work of breathing",
      from: [{ id: "resistance", verb: "is met by", type: "compensates" }],
      why: {
        beginner: "The person sits up, leans forward and uses neck and chest muscles to pull air in.",
        student: "Tripod posture, accessory muscle use, tracheal tug and intercostal recession; see-saw chest and abdominal movement in near-complete obstruction.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "fatigue",
      kind: "process",
      label: "Exhaustion and hypoventilation",
      from: [{ id: "work", verb: "cannot be sustained, leading to", type: "causes" }],
      why: {
        beginner: "The breathing muscles tire. The noise may get quieter as less air moves.",
        student: "Falling respiratory effort, quieter stridor, drowsiness and agitation are pre-terminal signs.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Late fall in oxygen saturation; rising carbon dioxide",
      from: [{ id: "fatigue", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Oxygen readings stay normal until very late, so they cannot be used to reassure.",
        student: "Hypercapnia precedes hypoxaemia, especially on supplemental oxygen. Do not delay treatment for a blood gas; a distressing needle can worsen obstruction in a child.",
      },
      claims: ["ENT-AIR-010"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Complete obstruction: hypoxic cardiac arrest and brain injury",
      from: [
        { id: "fatigue", verb: "ends in", type: "risk" },
        { id: "narrow", verb: "can suddenly progress to", type: "risk" },
      ],
      why: {
        beginner: "With no air entering, the heart and brain run out of oxygen within minutes.",
        student: "Silent chest, cyanosis, bradycardia then arrest. Hypoxic brain injury follows within minutes; negative-pressure pulmonary oedema can follow relief of obstruction.",
      },
      claims: ["ENT-AIR-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Reduced consciousness", "Foreign body", "Anaphylaxis and angioedema", "Epiglottitis, croup, deep neck abscess", "Trauma, burns, haematoma", "Tumour", "Blocked tracheostomy tube"] },
    { label: "Warning signs", items: ["Stridor", "Muffled or hoarse voice", "Drooling", "Tripod posture", "Recession and tracheal tug", "Agitation then drowsiness", "Cyanosis (late)"] },
    { label: "Airway ladder", items: ["Head tilt and chin lift, jaw thrust", "Suction", "Oropharyngeal or nasopharyngeal airway", "Supraglottic airway", "Tracheal intubation", "Front-of-neck access"] },
    { label: "Treat the cause", items: ["Intramuscular adrenaline", "Nebulised adrenaline", "Corticosteroid", "Back blows and abdominal thrusts", "Antibiotics", "Drain haematoma or abscess"] },
    { label: "Neck breathers", items: ["Tracheostomy", "Laryngectomy", "Bedhead sign", "Oxygen to face and stoma"] },
  ],
  presentation: {
    symptoms: [
      { text: "Difficulty breathing, worse lying flat", node: "work", presents: ["breathlessness"] },
      { text: "Change in voice: muffled, hoarse or unable to speak", node: "stridor", presents: ["hoarseness-and-voice-change"] },
      { text: "Painful or impossible swallowing with drooling", node: "stridor", presents: ["swallowing-problems"] },
      { text: "Sudden coughing and gagging while eating or, in a child, playing with small objects", node: "cause", presents: ["choking", "foreign-body"] },
    ],
    signs: [
      { text: "Stridor", node: "stridor", presents: ["stridor"], claims: ["ENT-AIR-010"] },
      { text: "Tripod posture, accessory muscle use, recession, see-saw breathing", node: "work" },
      { text: "Swollen lips, tongue or face; urticaria in anaphylaxis", node: "cause", presents: ["facial-periorbital-swelling", "anaphylaxis-presentation"] },
      { text: "Snoring or gurgling in a patient with reduced consciousness", node: "narrow", presents: ["decreased-loss-of-consciousness"] },
      { text: "Quiet breathing, drowsiness, cyanosis, bradycardia: pre-terminal", node: "fatigue", presents: ["cyanosis", "deteriorating-patient"] },
    ],
    labs: [
      { text: "Oxygen saturation normal until late", node: "gas" },
      { text: "Rising carbon dioxide on blood gas or capnography", node: "gas" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside ABCDE assessment: look, listen and feel for airway patency",
        shows: {
          beginner: "Watching and listening to the breathing tells you most of what you need. Tests wait until the airway is safe.",
          student: "Stridor, voice, posture, work of breathing, level of consciousness. This is a clinical diagnosis; investigations must never delay securing the airway.",
        },
        node: "stridor",
        claims: ["ENT-AIR-020"],
      },
      { test: "Continuous pulse oximetry and, once ventilated, waveform capnography", shows: "Saturation is a late sign. Capnography confirms that a tube is in the airway and that the lungs are being ventilated.", node: "gas", claims: ["ENT-AIR-001", "ENT-AIR-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy by an experienced ENT clinician", shows: "Level and cause of obstruction (supraglottic swelling, cord movement, tumour). Done only where the airway can be secured immediately; avoided in a distressed child.", node: "narrow", claims: ["ENT-AIR-020"] },
    ],
    definitive: [
      { test: "Imaging (CT of the neck and chest) once the airway is secure or clearly stable", shows: "Abscess, tumour, haematoma or foreign body. A patient with a threatened airway is not sent to lie flat in a scanner unprotected.", node: "cause", claims: ["ENT-AIR-020"] },
      { test: "Examination under anaesthesia: laryngoscopy and bronchoscopy", shows: "Definitive diagnosis, removal of a foreign body and biopsy, with the airway controlled.", node: "cause", claims: ["ENT-AIR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for senior help at once: anaesthetist and ENT (and paediatrics for a child); use the emergency call system if the patient is deteriorating", claims: ["ENT-AIR-020"] },
      { action: "Leave the conscious patient in the position they choose (usually upright), keep them calm and give high-flow oxygen", claims: ["ENT-AIR-020"] },
      { action: "Unconscious patient: open the airway with head tilt and chin lift, or jaw thrust alone if cervical spine injury is possible; suction under direct vision; insert an oropharyngeal or nasopharyngeal airway", claims: ["ENT-AIR-020"] },
      { action: "Choking with an ineffective cough: up to five back blows, then up to five abdominal thrusts (chest thrusts in infants), repeated; start cardiopulmonary resuscitation if the person becomes unresponsive", claims: ["ENT-AIR-002", "ENT-AIR-020"] },
    ],
    firstLine: [
      { action: "Treat the cause in parallel: intramuscular adrenaline 500 micrograms (0.5 mL of 1 in 1000) in adults for anaphylaxis; nebulised adrenaline and a corticosteroid for inflammatory swelling; intravenous antibiotics for infection", claims: ["ENT-AIR-003", "ENT-AIR-020"] },
      { action: "If oxygenation cannot be maintained with simple measures: bag-valve-mask ventilation, then a supraglottic airway as a rescue device", claims: ["ENT-AIR-001", "ENT-AIR-020"] },
    ],
    definitive: [
      { action: "Tracheal intubation by the most experienced operator, with a planned sequence of back-up options and the equipment for a front-of-neck airway ready; awake techniques for the anticipated difficult airway", claims: ["ENT-AIR-001", "ENT-AIR-020"] },
      { action: "Surgical tracheostomy (sometimes under local anaesthetic) when obstruction at or above the larynx makes intubation unsafe or a prolonged airway is needed", claims: ["ENT-AIR-020"] },
    ],
    escalation: [
      { action: "Cannot intubate, cannot oxygenate: declare it and perform emergency front-of-neck access through the cricothyroid membrane (scalpel, bougie, tube)", claims: ["ENT-AIR-001", "ENT-AIR-020"] },
      { action: "Tracheostomy or laryngectomy emergency: follow the bedhead sign and algorithm; apply oxygen to the face and the stoma (stoma only after laryngectomy), remove the inner tube, pass a suction catheter, deflate the cuff and remove a blocked tube if the patient is not improving", claims: ["ENT-AIR-020"] },
    ],
  },
  reasoning: [
    { answer: "Muscle tone holds the pharynx open and the larynx guards the lower airway, so air flows quietly at low resistance." },
    { answer: "Swelling, a mass, an object or loss of tone narrows the lumen somewhere between the lips and the carina." },
    { answer: "Resistance climbs steeply, the work of breathing rises, the patient tires, and hypercapnia then hypoxaemia lead to arrest." },
    { answer: "Stridor, voice change, drooling, upright posture and recession; gurgling or snoring if unconscious; silence and cyanosis when nearly complete." },
    { answer: "Lower airway causes of distress: asthma and chronic obstructive pulmonary disease (wheeze, not stridor), pneumothorax, pulmonary oedema; and functional causes such as inducible laryngeal obstruction." },
    { answer: "Stridor at rest, inability to swallow saliva, exhaustion, falling conscious level, a quiet chest and cyanosis all signal imminent complete obstruction." },
    { answer: "Call airway experts early, oxygenate, climb the ladder from manoeuvres to adjuncts to intubation to front-of-neck access, and treat the cause at the same time." },
    { answer: "A neck stoma, a possible cervical spine injury, a child with suspected epiglottitis, or an awake patient with a critically narrow airway each change the technique and the place where the airway is secured." },
  ],
  twist: {
    change: "The breathless patient has a stoma in the front of his neck and a bedhead sign saying he has had a total laryngectomy.",
    consequence: "His trachea ends at the stoma and no longer connects to the mouth or nose. Oxygen and ventilation through a face mask are useless: oxygenate, suction and, if needed, intubate through the stoma.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A patient with a swelling in the throat was comfortable an hour ago and now has stridor and marked distress, although the swelling has grown only slightly.",
      prompt: "Explain why a small change in airway size causes sudden deterioration.",
      keyPoints: ["Resistance depends on the fourth power of the radius", "Turbulent flow raises resistance further", "Work of breathing rises until muscles tire", "Saturation falls late"],
      model: "Airway resistance varies with the inverse fourth power of the radius, so a small further reduction in an already narrow lumen multiplies resistance, and turbulence adds to it. The patient compensates with more effort until the muscles tire; ventilation then falls, carbon dioxide rises and oxygen saturation drops only at the end.",
      rule: "Small loss of radius, large rise in resistance.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with facial burns from a house fire has soot in his nostrils, singed nasal hairs and a hoarse voice. He is breathing comfortably with normal saturation.",
      prompt: "What is the airway concern and what should happen?",
      keyPoints: ["Inhalation injury", "Oedema will progress over hours", "Early senior anaesthetic review", "Intubate before swelling makes it impossible"],
      model: "These are signs of inhalation injury. Airway oedema develops over the following hours and can make later intubation impossible, so he needs high-flow oxygen and urgent senior anaesthetic assessment with a low threshold for early intubation.",
      answerLabel: "Impending obstruction from inhalation injury",
      rule: "Hoarse voice after a fire: secure the airway early.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old man is found unresponsive on the ward, making snoring noises. He has a pulse. There is no history of trauma.",
      lead: "What is the most appropriate first action?",
      options: [
        { text: "Head tilt and chin lift", why: "Correct. A simple manoeuvre lifts the tongue off the posterior pharyngeal wall and is the first step of the ladder." },
        { text: "Tracheal intubation", why: "May be needed later, but simple manoeuvres come first and take seconds.", errorType: "sequencing" },
        { text: "Arterial blood gas", why: "A test must not come before opening an obstructed airway.", errorType: "sequencing" },
        { text: "Emergency cricothyroidotomy", why: "Reserved for cannot intubate, cannot oxygenate.", errorType: "application" },
        { text: "Nebulised salbutamol", why: "Snoring is upper airway obstruction from soft tissue, not bronchospasm.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Snoring in an unconscious patient is partial obstruction by the tongue and soft tissues. Open the airway by hand, then add suction, an adjunct and oxygen while help arrives.",
      rule: "Simplest effective step first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman eating in a restaurant suddenly clutches her throat. She cannot speak and her attempts to cough are silent. She is still conscious.",
      lead: "What should be done first?",
      options: [
        { text: "Give up to five sharp back blows between the shoulder blades", why: "Correct. Severe obstruction with an ineffective cough in a conscious adult: back blows first, then abdominal thrusts." },
        { text: "Encourage her to keep coughing and observe", why: "Right for an effective cough; hers is ineffective.", errorType: "discrimination" },
        { text: "Start chest compressions", why: "For the person who has become unresponsive.", errorType: "sequencing" },
        { text: "Sweep the mouth blindly with a finger", why: "A blind sweep can push the object further in.", errorType: "knowledge" },
        { text: "Lay her flat and give rescue breaths", why: "She is conscious with a complete obstruction; breaths will not pass the object.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Assess the cough. Effective: encourage coughing. Ineffective and conscious: back blows, then abdominal thrusts. Unresponsive: cardiopulmonary resuscitation.",
      rule: "Ineffective cough: back blows, then thrusts.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "After induction of anaesthesia for an emergency operation, three attempts at intubation fail. A supraglottic airway and face-mask ventilation also fail, and saturation is falling rapidly.",
      lead: "What is the next step?",
      options: [
        { text: "Emergency front-of-neck access through the cricothyroid membrane", why: "Correct. This is a cannot intubate, cannot oxygenate emergency." },
        { text: "A fourth attempt at intubation with a different blade", why: "Repeated attempts cause trauma and waste the remaining oxygen reserve.", errorType: "sequencing" },
        { text: "Formal surgical tracheostomy in theatre", why: "Too slow in an arrest-imminent situation; the cricothyroid membrane is quicker to reach.", errorType: "application" },
        { text: "Nebulised adrenaline", why: "Nothing nebulised reaches an airway that cannot be ventilated.", errorType: "mechanism" },
        { text: "Wait for the anaesthetic drugs to wear off", why: "Hypoxic arrest would come first when no oxygen can be delivered.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "When intubation, a supraglottic airway and face-mask ventilation have all failed and oxygenation cannot be maintained, the failure is declared and a scalpel cricothyroidotomy is performed.",
      rule: "Cannot intubate, cannot oxygenate: front of neck.",
      safetyCritical: true,
    },
  },
  levels: {
    "Swelling, foreign body, infection, trauma, tumour or reduced consciousness": { beginner: "Something swells, blocks or relaxes the throat" },
    "Upper airway lumen narrows": { beginner: "The air passage gets smaller" },
    "Resistance rises steeply and flow becomes turbulent": { beginner: "Breathing through it becomes much harder" },
    "Stridor, muffled or hoarse voice, drooling": { beginner: "Noisy breathing, changed voice, dribbling" },
    "Increased work of breathing": { beginner: "Working hard to breathe" },
    "Exhaustion and hypoventilation": { beginner: "The breathing muscles tire" },
    "Late fall in oxygen saturation; rising carbon dioxide": { beginner: "Oxygen readings drop late" },
    "Complete obstruction: hypoxic cardiac arrest and brain injury": { beginner: "Total blockage stops the heart" },
  },
  enquiry: {
    opening: "A partly blocked airway is loud. The moment it becomes quiet is the moment to worry most.",
    questions: [
      {
        question: "Why does the oxygen saturation stay normal until just before a patient with airway obstruction collapses?",
        status: "established",
        answer: {
          beginner: "The body works harder and harder to keep air moving, and the blood holds on to oxygen well until the supply drops below a tipping point. Then the reading falls off a cliff.",
          student: "Extra respiratory effort maintains alveolar ventilation until fatigue. The sigmoid oxygen-haemoglobin dissociation curve keeps saturation high across a wide range of falling oxygen tension, and supplemental oxygen masks hypoventilation further, so carbon dioxide rises first.",
          advanced: "On the flat upper part of the dissociation curve large falls in arterial oxygen tension change saturation little; once on the steep part, small falls in tension produce large falls in saturation, and the lung's oxygen store is small relative to consumption when ventilation stops.",
        },
        discriminate: "Capnography or a blood gas would show rising carbon dioxide while saturation is still normal, separating compensated from failing ventilation.",
        limits: "The time course varies with age, oxygen reserve and oxygen consumption; children and pregnant or obese patients desaturate faster.",
        claims: ["ENT-AIR-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.rcukFirstAid2025, S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-AIR-010", text: "Causes of upper airway obstruction, the dependence of resistance on radius, localising value of stridor and voice change, compensation and fatigue, late desaturation and the oxygen-haemoglobin dissociation curve, paediatric airway differences, and the anatomy of a laryngectomy stoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-AIR-001", text: "RCUK 2025 adult ALS (airway and ventilation in cardiac arrest): start with basic airway techniques and progress stepwise according to skill; highest feasible inspired oxygen; optimise bag-mask seal, using a two-person technique if needed, each breath over 1 second to visible chest rise, avoiding hypo- and hyperventilation. Tracheal intubation only by rescuers with a high success rate (over 95% within two attempts), with continuous waveform capnography (a sustained ETCO2 trace excludes oesophageal placement); videolaryngoscopy is preferred where immediately available. With a tracheal tube or supraglottic airway ventilate at 10 per minute without pausing compressions. If standard airway strategies fail, trained rescuers should perform surgical cricothyroidotomy.", source: "rcuk-als-2025", locator: "Airway and ventilation", review: "unreviewed" },
    { id: "ENT-AIR-002", text: "Adult choking: suspect it when a person suddenly cannot speak or cough, especially while eating; ask if they are choking and encourage coughing. If the cough is absent or becomes ineffective, give up to five back blows, then up to five abdominal thrusts; if still obstructed, call 999 and keep alternating five back blows and five abdominal thrusts until relieved or the person becomes unresponsive, then start CPR. No blind finger sweeps. Anyone treated with abdominal thrusts or chest compressions should be assessed by a healthcare practitioner afterwards.", source: "rcuk-first-aid-2025", locator: "Choking in an adult", review: "unreviewed" },
    { id: "ENT-AIR-003", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "ENT-AIR-020", text: "Clinical assessment before tests; early senior anaesthetic and ENT help; upright posture and high-flow oxygen; stepwise airway manoeuvres, adjuncts, supraglottic airway, intubation and emergency front-of-neck access; adult choking sequence of five back blows and five abdominal thrusts; intramuscular adrenaline 500 micrograms for adult anaphylaxis; nebulised adrenaline and corticosteroid for airway swelling; tracheostomy and laryngectomy emergency steps; timing of nasendoscopy and imaging. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
