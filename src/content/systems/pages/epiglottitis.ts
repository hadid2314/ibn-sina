import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute epiglottitis (supraglottitis) in children and adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const epiglottitis: TopicPage = {
  slug: "epiglottitis",
  vignette: {
    text:
      "A 4-year-old boy who recently arrived in the UK and has had no vaccinations became unwell over six hours with a high fever and a very sore throat. He sits leaning forward on his mother's lap with his chin pushed out, saliva running from his mouth, and will not swallow or speak. His breathing makes a soft, low-pitched noise on inspiration. He has no cough and looks frightened and grey.",
    question: "What must you not do to this child, and who should be in the room before anything else happens?",
    reveal:
      "Acute epiglottitis, classically caused by Haemophilus influenzae type b. The swollen epiglottis can block the airway completely if he is upset or laid flat. Do not examine the throat, do not cannulate, do not send him for an X-ray. Keep him calm on his mother's lap, offer oxygen if tolerated and call the senior anaesthetist, ear, nose and throat surgeon and paediatrician so that the airway can be secured in theatre. Antibiotics follow once the airway is safe.",
  },
  summary: {
    beginner:
      "The epiglottis is a flap at the top of the windpipe that covers it during swallowing. If it becomes infected it swells quickly and can block breathing. The person has a severe sore throat, cannot swallow their own saliva, has a muffled voice and sits leaning forward. It is an emergency: the throat is not examined, and specialists make the airway safe before giving antibiotics.",
    student:
      "Acute epiglottitis is rapidly progressive bacterial infection of the epiglottis and surrounding supraglottic tissues. The classic cause is Haemophilus influenzae type b (Hib); since Hib vaccination it is rare in children and now seen more often in adults, with streptococci and other organisms. Features: abrupt onset over hours, high fever, severe sore throat and painful swallowing, drooling, muffled voice, soft inspiratory stridor, tripod posture, and a toxic appearance with little or no cough. Do not examine the throat with a tongue depressor, lie the patient flat or distress a child. Call senior anaesthetic, ear, nose and throat (ENT) and paediatric help; secure the airway in a controlled setting (intubation with a surgical airway ready); then intravenous antibiotics (a third-generation cephalosporin), fluids and usually a corticosteroid. Diagnosis is clinical, confirmed by direct visualisation when the airway is secured or by flexible nasendoscopy in a stable adult. Croup, the main differential in children, is slower, with a barking cough and a less toxic child.",
    advanced:
      "The supraglottic mucosa is loosely attached over the lingual surface of the epiglottis and aryepiglottic folds, so oedema accumulates there and the swollen structures are drawn into the laryngeal inlet on inspiration; the tightly bound glottic mucosa limits spread downwards. Adult disease is more often a wider supraglottitis with a slower course, and many stable adults are managed with close observation in a high-dependency setting rather than immediate intubation. Epiglottic abscess, immunosuppression and diabetes predict airway intervention.",
  },
  normal: {
    beginner: "During swallowing the epiglottis folds down like a lid so food and drink pass into the gullet and not the windpipe. The rest of the time it stands upright and air passes freely.",
    student:
      "The epiglottis is a leaf of elastic cartilage attached to the thyroid cartilage, forming the front of the laryngeal inlet with the aryepiglottic folds. It deflects the food bolus into the piriform fossae as the larynx rises during swallowing.",
    advanced: "A child's epiglottis is relatively long, floppy and omega-shaped and the airway is narrow, so the same swelling occupies far more of the lumen than in an adult.",
  },
  keyPoints: [
    "Hours of fever, severe sore throat, drooling and a muffled voice, with little cough.",
    "Do not examine the throat, lie the patient flat or upset a child.",
    "Call the senior anaesthetist, ENT and paediatrics first; secure the airway in theatre.",
    "Antibiotics and cannulation after the airway is safe in a child.",
    "Rare in vaccinated children; do not forget it in adults with a sore throat out of proportion to the findings.",
  ],
  mechanism: [
    {
      id: "organism",
      kind: "trigger",
      label: "Haemophilus influenzae type b or other bacteria in an unprotected host",
      why: {
        beginner: "A bacterium that the routine childhood vaccine protects against, or sometimes other bacteria, infects the throat.",
        student: "Hib in unvaccinated or under-vaccinated children; in adults also Streptococcus pneumoniae, group A streptococcus and Staphylococcus aureus. Diabetes and immunosuppression increase risk.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Bacterial cellulitis of the epiglottis and supraglottis",
      from: [{ id: "organism", verb: "invades the mucosa, causing", type: "causes" }],
      why: {
        beginner: "The flap and the tissue around it become infected and inflamed.",
        student: "Direct mucosal invasion with bacteraemia in Hib disease; inflammation involves the epiglottis, aryepiglottic folds and arytenoids.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "swelling",
      kind: "process",
      label: "Rapid oedema of the epiglottis narrows the laryngeal inlet",
      from: [{ id: "infection", verb: "leads within hours to", type: "causes" }],
      predict: "The swollen flap sits just above the vocal cords. What would you expect to happen to swallowing, voice and cough?",
      why: {
        beginner: "The flap swells to several times its size and sits over the opening of the windpipe like a cherry.",
        student: "Loose submucosa on the lingual surface and aryepiglottic folds allows oedema to accumulate; the swollen tissues are pulled into the inlet on inspiration, acting as a ball valve.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "throat",
      kind: "symptom",
      label: "Severe sore throat, painful swallowing and drooling",
      from: [{ id: "swelling", verb: "makes swallowing so painful that there is", type: "causes" }],
      why: {
        beginner: "Swallowing hurts so much that saliva is left to run out of the mouth.",
        student: "Odynophagia out of proportion to the appearance of the oropharynx; pooling of saliva and refusal to swallow.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "stridor",
      kind: "sign",
      label: "Muffled voice, soft stridor and tripod posture",
      from: [{ id: "swelling", verb: "obstructs airflow, giving", type: "causes" }],
      why: {
        beginner: "The voice sounds as if there is a hot potato in the mouth, breathing in makes a soft noise, and leaning forward with the chin out keeps the passage as open as possible.",
        student: "Supraglottic swelling muffles rather than roughens the voice and gives low-pitched inspiratory stridor. The patient sits forward with neck extended; cough is minimal, unlike croup.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised white cell count and CRP; positive blood culture; thumb sign on lateral neck film",
      from: [{ id: "infection", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "Blood tests show infection, but they are taken only after the airway is safe.",
        student: "Neutrophilia and raised C-reactive protein (CRP); blood cultures are often positive in Hib disease. A lateral neck radiograph may show a swollen epiglottis (thumb sign) but must never delay or replace airway management.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Sudden complete airway obstruction and hypoxic arrest",
      from: [{ id: "swelling", verb: "can progress, especially with distress or lying flat, to", type: "risk" }],
      why: {
        beginner: "Crying, gagging or lying down can make the swollen flap plug the windpipe completely.",
        student: "Agitation increases inspiratory flow and negative pressure; a tongue depressor can provoke laryngospasm; supine posture lets the epiglottis fall back. Secretions add to obstruction.",
      },
      claims: ["ENT-EPI-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Epiglottic abscess, sepsis and spread of infection",
      from: [{ id: "infection", verb: "can be complicated by", type: "risk" }],
      why: "Abscess formation (more in adults), bacteraemia with sepsis, and in Hib disease distant infection such as pneumonia or meningitis.",
      claims: ["ENT-EPI-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Haemophilus influenzae type b", "Streptococcus pneumoniae", "Group A streptococcus", "Staphylococcus aureus"] },
    { label: "Features", items: ["Onset over hours", "High fever", "Severe sore throat", "Drooling", "Muffled voice", "Soft stridor", "Tripod posture", "Minimal cough"] },
    { label: "Do not", items: ["Examine the throat", "Lie flat", "Cannulate a child first", "Send for X-ray unescorted", "Leave unattended"] },
    { label: "Management", items: ["Senior anaesthetist, ENT, paediatrics", "Oxygen as tolerated", "Secure airway in theatre", "Intravenous cephalosporin", "Corticosteroid", "Critical care"] },
    { label: "Differentials", items: ["Croup", "Bacterial tracheitis", "Inhaled foreign body", "Peritonsillar abscess", "Retropharyngeal abscess", "Anaphylaxis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe sore throat coming on over hours", node: "throat", presents: ["sore-throat"], claims: ["ENT-EPI-010"] },
      { text: "Painful swallowing; unable to swallow saliva", node: "throat", presents: ["swallowing-problems"] },
      { text: "Muffled voice or reluctance to speak", node: "stridor", presents: ["hoarseness-and-voice-change"] },
      { text: "Difficulty breathing", node: "stridor", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "High fever and a toxic, anxious appearance", node: "infection", presents: ["fever", "the-sick-child"] },
      { text: "Drooling", node: "throat" },
      { text: "Soft inspiratory stridor, tripod or sniffing posture", node: "stridor", presents: ["stridor"], claims: ["ENT-EPI-010"] },
      { text: "Little or no cough; tenderness over the front of the larynx in adults", node: "stridor" },
      { text: "Cyanosis, exhaustion or falling conscious level: imminent obstruction", node: "obstruction", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Neutrophilia and raised CRP", node: "tests" },
      { text: "Blood culture may grow the organism", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from the end of the bed: history, posture, drooling, voice and breathing",
        shows: {
          beginner: "The diagnosis is made by watching and listening. Nothing is put in the mouth.",
          student: "A short history, toxic appearance, drooling, muffled voice and soft stridor without cough are enough to act on. Throat examination, blood tests and imaging wait until the airway is secure in a child.",
        },
        node: "stridor",
        claims: ["ENT-EPI-020"],
      },
    ],
    confirmatory: [
      { test: "Direct visualisation at laryngoscopy when the airway is secured in theatre", shows: "A swollen, cherry-red epiglottis and oedematous aryepiglottic folds.", node: "swelling", claims: ["ENT-EPI-020"] },
      { test: "Flexible nasendoscopy by ENT in a stable, cooperative adult, with airway equipment and staff at hand", shows: "Supraglottic swelling and the degree of airway narrowing, guiding observation or intubation.", node: "swelling", claims: ["ENT-EPI-020"] },
    ],
    definitive: [
      { test: "Blood cultures, full blood count and CRP, and a swab of the epiglottis, taken after the airway is secure", shows: "The organism and sensitivities to direct antibiotic treatment.", node: "tests", claims: ["ENT-EPI-020"] },
      { test: "Lateral soft tissue neck radiograph or CT only in a stable adult when the diagnosis is uncertain or an abscess is suspected", shows: "Thumb sign or an abscess. Never in an unstable patient or an unaccompanied child.", node: "tests", claims: ["ENT-EPI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call the senior anaesthetist, ENT surgeon and (for a child) paediatrician immediately; do not leave the patient", claims: ["ENT-EPI-020"] },
      { action: "Keep the patient upright in the position they choose, a child on the parent's lap; do not examine the throat, cannulate, take blood or do anything that causes distress", claims: ["ENT-EPI-020"] },
      { action: "Oxygen held near the face if tolerated; nebulised adrenaline may buy time while help arrives", claims: ["ENT-EPI-020"] },
    ],
    firstLine: [
      { action: "Secure the airway in theatre or another controlled setting: intubation by a senior anaesthetist with an ENT surgeon scrubbed and ready to perform a surgical airway", claims: ["ENT-EPI-020"] },
      { action: "Then intravenous access, cultures and intravenous antibiotics (a third-generation cephalosporin such as ceftriaxone or cefotaxime), fluids and usually an intravenous corticosteroid", claims: ["ENT-EPI-020"] },
    ],
    definitive: [
      { action: "Critical care until swelling settles and extubation is safe (often after a leak around the tube returns); complete the antibiotic course", claims: ["ENT-EPI-020"] },
      { action: "Stable adults with mild swelling on nasendoscopy: intravenous antibiotics and steroid with close observation in a high-dependency area and a low threshold to intubate", claims: ["ENT-EPI-020"] },
    ],
    escalation: [
      { action: "Failed intubation or sudden obstruction: emergency front-of-neck access (cricothyroidotomy or tracheostomy)", claims: ["ENT-EPI-001", "ENT-EPI-020"] },
      { action: "Drain an epiglottic abscess; in confirmed Hib disease inform the health protection team, who advise on antibiotic prophylaxis for close contacts and vaccination", claims: ["ENT-EPI-020"] },
    ],
  },
  reasoning: [
    { answer: "The epiglottis stands at the laryngeal inlet and folds over it during swallowing to protect the airway." },
    { answer: "Bacterial infection inflames the epiglottis and supraglottic tissues, which swell rapidly." },
    { answer: "The swollen tissues narrow and then plug the laryngeal inlet; swallowing becomes too painful and secretions pool." },
    { answer: "Hours of fever, severe sore throat, drooling, muffled voice, soft stridor and tripod posture in a toxic patient with little cough." },
    { answer: "Croup, bacterial tracheitis, inhaled foreign body, peritonsillar or retropharyngeal abscess, anaphylaxis and angioedema." },
    { answer: "Stridor, drooling, inability to lie flat, exhaustion or cyanosis mean the airway may close at any moment." },
    { answer: "Airway first, by experts in a controlled place, then antibiotics. Nothing is done beforehand that could upset the patient or provoke spasm." },
    { answer: "A stable adult may be assessed by nasendoscopy and observed; a child, any stridor, abscess or rapid progression pushes towards early intubation." },
  ],
  twist: {
    change: "Instead, the child is 18 months old, has had a runny nose for two days, a barking cough that is worse at night, a hoarse voice and stridor when upset, but he is drinking, not drooling and looks well between coughs.",
    consequence: "This is croup (viral laryngotracheobronchitis), not epiglottitis. Treatment is a single dose of oral corticosteroid, with nebulised adrenaline for severe cases, and most children go home.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Epiglottitis and croup both cause stridor in a child, yet the child with epiglottitis drools, has a muffled voice and barely coughs, while the child with croup has a barking cough and a hoarse voice.",
      prompt: "Explain the difference from the site of swelling.",
      keyPoints: ["Epiglottitis is supraglottic", "Painful swallowing and pooling of saliva", "Muffled voice because the cords are spared", "Croup is subglottic: bark and hoarseness"],
      model: "Epiglottitis swells the tissues above the vocal cords at the entrance to both the larynx and the oesophagus, so swallowing is painful, saliva pools and the voice is muffled; the cords and trachea are spared, so there is little cough. Croup inflames the cords and subglottis, giving hoarseness and a barking cough, with swallowing unaffected.",
      rule: "Above the cords: drool and muffle. Below: bark and hoarseness.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old man with diabetes has had a sore throat for 12 hours that is now so severe he is spitting his saliva into a cup. His voice is muffled and his temperature is 39 degrees Celsius. His tonsils and pharynx look almost normal.",
      prompt: "What is the likely diagnosis and why is it easy to miss?",
      keyPoints: ["Severe symptoms with a normal-looking oropharynx", "Cannot swallow saliva", "Muffled voice", "Adult epiglottitis; needs urgent ENT assessment"],
      model: "Adult epiglottitis (supraglottitis). Pain and difficulty swallowing far out of proportion to the appearance of the oropharynx is the clue, because the swelling is lower than can be seen through the mouth. He needs urgent ENT and anaesthetic assessment, nasendoscopy in a safe setting and intravenous antibiotics.",
      answerLabel: "Adult epiglottitis",
      rule: "Terrible throat, normal-looking mouth: look lower.",
    },
    q3: {
      kind: "management",
      stem: "A 3-year-old unvaccinated girl has a four-hour history of fever, drooling and soft stridor. She is sitting forward on her father's lap and is very quiet.",
      lead: "What is the most appropriate first action?",
      options: [
        { text: "Call the senior anaesthetist and ENT surgeon and keep her calm on her father's lap", why: "Correct. The airway must be secured by experts in a controlled setting; nothing should upset her before that." },
        { text: "Examine the throat with a tongue depressor", why: "Can provoke complete obstruction.", errorType: "application" },
        { text: "Insert a cannula and take blood cultures", why: "Painful procedures come after the airway is secure in a child.", errorType: "sequencing" },
        { text: "Send her for a lateral neck X-ray", why: "Delays treatment and moves her away from airway expertise.", errorType: "sequencing" },
        { text: "Give oral dexamethasone and observe", why: "Treatment for croup; she cannot swallow and this is not croup.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Suspected epiglottitis in a child is managed by calling senior airway help and avoiding distress; examination, cannulation and antibiotics follow intubation.",
      rule: "Hands off, call for help, airway first.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A previously well 2-year-old has stridor. The registrar is deciding between croup and epiglottitis.",
      lead: "Which feature most favours epiglottitis?",
      options: [
        { text: "Drooling with refusal to swallow", why: "Correct. Supraglottic swelling makes swallowing painful; it is unusual in croup." },
        { text: "Barking cough", why: "Typical of croup.", errorType: "discrimination" },
        { text: "Two days of coryzal symptoms beforehand", why: "A viral prodrome favours croup; epiglottitis comes on in hours.", errorType: "discrimination" },
        { text: "Symptoms worse at night", why: "A feature of croup.", errorType: "knowledge" },
        { text: "Low-grade fever in a child who is playing", why: "The child with epiglottitis is toxic with a high fever.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Epiglottitis: abrupt, toxic, drooling, muffled voice, minimal cough. Croup: gradual, barking cough, hoarse voice, child relatively well.",
      rule: "Drooling and no cough: epiglottitis.",
    },
    q5: {
      kind: "management",
      stem: "A child with epiglottitis has been intubated in theatre and is stable.",
      lead: "Which antibiotic is the most appropriate empirical choice?",
      options: [
        { text: "Intravenous ceftriaxone", why: "Correct. A third-generation cephalosporin covers Haemophilus influenzae type b, including beta-lactamase producers, and streptococci." },
        { text: "Oral phenoxymethylpenicillin", why: "Oral route and spectrum are both inadequate for a life-threatening infection.", errorType: "application" },
        { text: "Intravenous gentamicin alone", why: "Does not give reliable cover of the likely organisms as single therapy.", errorType: "knowledge" },
        { text: "Oral amoxicillin", why: "Many Hib strains produce beta-lactamase, and the oral route is unsuitable.", errorType: "mechanism" },
        { text: "No antibiotic; the cause is viral", why: "Epiglottitis is bacterial; croup is the viral illness.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Once the airway is secure, intravenous third-generation cephalosporin is standard UK teaching, adjusted to cultures and local policy.",
      rule: "Airway, then intravenous cephalosporin.",
    },
  },
  levels: {
    "Haemophilus influenzae type b or other bacteria in an unprotected host": { beginner: "Bacteria infect an unprotected throat" },
    "Bacterial cellulitis of the epiglottis and supraglottis": { beginner: "The flap above the windpipe is infected" },
    "Rapid oedema of the epiglottis narrows the laryngeal inlet": { beginner: "The flap swells and narrows the airway" },
    "Severe sore throat, painful swallowing and drooling": { beginner: "Too painful to swallow, so dribbling" },
    "Muffled voice, soft stridor and tripod posture": { beginner: "Muffled voice, noisy breathing, leaning forward" },
    "Raised white cell count and CRP; positive blood culture; thumb sign on lateral neck film": { beginner: "Tests show infection (taken later)" },
    "Sudden complete airway obstruction and hypoxic arrest": { beginner: "The airway can block suddenly" },
    "Epiglottic abscess, sepsis and spread of infection": { beginner: "Abscess or blood infection" },
  },
  enquiry: {
    opening: "A disease that used to fill children's wards is now seen mostly in adults.",
    questions: [
      {
        question: "Why did epiglottitis become rare in children but not disappear in adults after Hib vaccination?",
        status: "established",
        answer: {
          beginner: "The childhood vaccine protects against the one germ that caused nearly all cases in children. Adults get the illness from a wider mix of germs that the vaccine does not cover, so their cases continued.",
          student: "Hib conjugate vaccine produces protective antibody in infants and also reduces throat carriage, which protects unvaccinated children through herd immunity. Paediatric epiglottitis, almost entirely due to Hib, fell sharply. Adult disease is caused by a range of organisms, so it was less affected and now forms most cases.",
          advanced: "Conjugating the capsular polysaccharide to a protein carrier converts a T-independent response, poor under two years of age, into a T-dependent one with memory. Vaccine failure, waning antibody and non-type-b or non-typeable Haemophilus account for occasional cases in vaccinated children.",
        },
        discriminate: "Typing isolates from blood or epiglottic swabs shows whether a case is type b (vaccine failure or no vaccination) or another organism.",
        limits: "Adult cases are often culture-negative, so the true mix of organisms in adults is uncertain.",
        claims: ["ENT-EPI-010"],
      },
    ],
  },
  sources: [S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-EPI-010", text: "Anatomy and function of the epiglottis, causative organisms and the effect of Hib vaccination, supraglottic oedema and the ball-valve effect, clinical features in children and adults, differences from croup, why distress and lying flat provoke obstruction, laboratory and radiographic findings, and complications. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-EPI-001", text: "RCUK 2025 adult ALS (airway and ventilation in cardiac arrest): start with basic airway techniques and progress stepwise according to skill; highest feasible inspired oxygen; optimise bag-mask seal, using a two-person technique if needed, each breath over 1 second to visible chest rise, avoiding hypo- and hyperventilation. Tracheal intubation only by rescuers with a high success rate (over 95% within two attempts), with continuous waveform capnography (a sustained ETCO2 trace excludes oesophageal placement); videolaryngoscopy is preferred where immediately available. With a tracheal tube or supraglottic airway ventilate at 10 per minute without pausing compressions. If standard airway strategies fail, trained rescuers should perform surgical cricothyroidotomy.", source: "rcuk-als-2025", locator: "Airway and ventilation", review: "unreviewed" },
    { id: "ENT-EPI-020", text: "Clinical diagnosis without throat examination; early senior anaesthetic, ENT and paediatric involvement; upright posture and avoidance of distress; oxygen and nebulised adrenaline as temporising measures; securing the airway in theatre with a surgical airway ready; investigations after the airway is secure; intravenous third-generation cephalosporin and corticosteroid; nasendoscopy and observation in stable adults; critical care; contact prophylaxis and notification for Hib through the health protection team. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
