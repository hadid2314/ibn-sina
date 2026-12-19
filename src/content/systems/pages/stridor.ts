import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Stridor: how narrowing of the larynx or trachea produces a harsh noisy breath, what its timing says about the level of
 * obstruction, and how to separate croup, supraglottitis, foreign body, anaphylaxis and chronic structural causes.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const stridor: TopicPage = {
  slug: "stridor",
  vignette: {
    text:
      "A 2-year-old boy wakes at 2 a.m. with a harsh, seal-like barking cough and a high-pitched noise every time he breathes in. He has had a runny nose for two days. He is alert and wants to sit on his mother's lap. Temperature 38.0 °C, respiratory rate 36 per minute, oxygen saturation 96% on air. There is stridor at rest with mild intercostal recession. He is not drooling and is swallowing normally.",
    question: "What is the most likely cause, and what is the first treatment?",
    reveal:
      "Croup (viral laryngotracheobronchitis): parainfluenza virus has inflamed the subglottis, the narrowest part of a small child's airway, giving a barking cough and inspiratory stridor. The first treatment is a single dose of oral dexamethasone, keeping him calm on his parent's lap and avoiding distressing examination of the throat. Stridor at rest with recession makes this at least moderate croup, so he should be observed in hospital; nebulised adrenaline buys time if he worsens, and signs of exhaustion, hypoxia or agitation call for senior anaesthetic and ENT help. Drooling, a toxic appearance and no cough would point to epiglottitis instead.",
  },
  summary: {
    beginner:
      "Stridor is a harsh, high-pitched noise when breathing, caused by a narrowing in the voice box or windpipe. In young children it is most often croup, a viral infection that causes a barking cough. It can also be caused by something stuck in the airway, a severe allergic reaction, a swollen flap above the voice box, or a long-standing narrowing. Stridor means the airway is narrowed, so it is always taken seriously.",
    student:
      "Stridor is turbulent airflow through a narrowed large airway. Timing localises the level: inspiratory stridor suggests extrathoracic obstruction (supraglottis or glottis), expiratory suggests intrathoracic trachea, biphasic suggests subglottic or fixed narrowing. Acute causes: croup, epiglottitis or supraglottitis, inhaled foreign body, anaphylaxis or angioedema, deep neck abscess, bacterial tracheitis, trauma or burns. Chronic causes: laryngomalacia in infants, subglottic stenosis (often after intubation), vocal cord palsy, laryngeal or thyroid tumour, tracheomalacia. Keep the patient calm, avoid examining the throat when epiglottitis is possible, give oxygen, and call senior airway help early.",
    advanced:
      "Resistance rises steeply as the radius falls (roughly with the fourth power in laminar flow), so a millimetre of mucosal oedema matters far more in an infant's subglottis than in an adult's. Volume of stridor is a poor guide to severity: quieter stridor in a tiring child may mean less air movement, not improvement. Pulse oximetry falls late, so work of breathing and mental state are better guides.",
  },
  normal: {
    beginner: "Air normally flows smoothly and quietly through a wide-open voice box and windpipe.",
    student:
      "The extrathoracic airway narrows in inspiration (negative intraluminal pressure) and widens in expiration; the intrathoracic trachea does the opposite because pleural pressure surrounds it. In children the subglottis, encircled by the complete cricoid ring, is the narrowest point.",
    advanced: "A floppy or dynamic lesion therefore makes noise in one phase, while a fixed lesion that cannot change calibre gives biphasic stridor.",
  },
  keyPoints: [
    "Stridor means a narrowed upper airway: assess calmly and call senior help early.",
    "Barking cough, coryza, mild fever in a young child: croup; give oral dexamethasone.",
    "Drooling, toxic, sitting forward, no cough: epiglottitis; do not examine the throat.",
    "Sudden choking then stridor: foreign body. Urticaria, swelling, wheeze or hypotension: anaphylaxis, IM adrenaline.",
    "Quiet stridor with exhaustion, agitation or cyanosis is a sign of impending obstruction, not improvement.",
  ],
  mechanism: [
    {
      id: "turbulence",
      kind: "trigger",
      label: "Narrowed large airway makes airflow turbulent and noisy",
      why: {
        beginner: "When the voice box or windpipe narrows, air has to rush through a small gap and makes a harsh noise.",
        student: "Resistance rises steeply as the lumen narrows; turbulent flow and vibrating tissue produce stridor, inspiratory for extrathoracic lesions, expiratory for intrathoracic ones, biphasic for fixed or subglottic lesions.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "croup",
      kind: "process",
      label: "Viral subglottic swelling in a young child (croup)",
      from: [{ id: "turbulence", verb: "is most often caused when", type: "causes" }],
      why: {
        beginner: "A cold virus makes the windpipe just below the voice box swell in a small child.",
        student: "Parainfluenza and other viruses cause subglottic oedema, usually between about six months and three years; symptoms are worse at night and follow coryza.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "supraglottis",
      kind: "process",
      label: "Bacterial swelling of the epiglottis and supraglottis",
      from: [{ id: "turbulence", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "Bacteria make the flap above the voice box swell quickly, blocking the throat.",
        student: "Classically Haemophilus influenzae type b, now rare in vaccinated children; adults get supraglottitis from streptococci and other organisms. Rapid onset, high fever, drooling, muffled voice, sitting forward.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "fb",
      kind: "process",
      label: "Inhaled foreign body lodges in the larynx or trachea",
      from: [{ id: "turbulence", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "A small object or piece of food goes down the wrong way and gets stuck.",
        student: "Sudden choking episode, often in a toddler, followed by stridor, cough or unilateral wheeze; a bronchial foreign body may cause wheeze rather than stridor.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Laryngeal oedema from anaphylaxis or angioedema",
      from: [{ id: "turbulence", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "A severe allergy or some medicines make the throat swell from the inside.",
        student: "Mast cell mediators in anaphylaxis, or bradykinin in ACE inhibitor-associated and hereditary angioedema, increase vascular permeability in the larynx and tongue.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "Fixed or floppy structural narrowing (laryngomalacia, stenosis, tumour, palsy)",
      from: [{ id: "turbulence", verb: "is caused when", type: "causes" }],
      why: {
        beginner: "Some narrowing is long-standing, such as a floppy voice box in a newborn, scarring, a growth or a paralysed vocal cord.",
        student: "Laryngomalacia (commonest cause of infant stridor, worse lying supine or feeding), subglottic stenosis after intubation, bilateral vocal cord palsy after thyroid surgery, and laryngeal or tracheal tumours or goitre in adults give progressive or chronic stridor.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "bark",
      kind: "sign",
      label: "Barking cough with stridor and a hoarse voice",
      from: [{ id: "croup", verb: "is shown by", type: "reveals" }],
      predict: "Why does croup cause a barking cough while epiglottitis usually does not?",
      why: {
        beginner: "A seal-like cough and noisy breathing in, usually worse at night.",
        student: "Subglottic narrowing at and below the cords produces the bark and hoarseness; supraglottic swelling spares the cords, so the voice is muffled rather than hoarse and cough is unusual.",
      },
      claims: ["ENP-STR-010"],
    },
    {
      id: "scope",
      kind: "lab",
      label: "Endoscopy or imaging shows the level and cause of narrowing",
      from: [
        { id: "structural", verb: "is defined by", type: "reveals" },
        { id: "fb", verb: "is found by", type: "reveals" },
      ],
      why: {
        beginner: "A camera passed through the nose or under anaesthetic shows exactly where the airway is narrowed.",
        student: "Flexible nasendoscopy in a stable patient shows laryngomalacia, cord movement and tumours; rigid bronchoscopy under anaesthesia finds and removes foreign bodies; CT shows extrinsic compression and stenosis. No instrumentation in suspected epiglottitis outside a controlled setting.",
      },
      claims: ["ENP-STR-020"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Complete airway obstruction, hypoxia and cardiac arrest",
      from: [
        { id: "supraglottis", verb: "can cause", type: "risk" },
        { id: "oedema", verb: "can cause", type: "risk" },
        { id: "fb", verb: "can cause", type: "risk" },
      ],
      why: "Swelling or an object can occlude the airway completely. Distress, crying, lying flat or examining the throat can precipitate this. Exhaustion, falling stridor volume, cyanosis and drowsiness are pre-arrest signs.",
      claims: ["ENP-STR-010"],
    },
  ],
  mindMap: [
    { label: "Infective", items: ["Croup", "Epiglottitis or supraglottitis", "Bacterial tracheitis", "Retropharyngeal abscess", "Diphtheria (rare)"] },
    { label: "Mechanical", items: ["Inhaled foreign body", "Laryngeal trauma", "Inhalational burns"] },
    { label: "Allergic and oedema", items: ["Anaphylaxis", "ACE inhibitor angioedema", "Hereditary angioedema"] },
    { label: "Structural (chronic)", items: ["Laryngomalacia", "Subglottic stenosis", "Vocal cord palsy", "Laryngeal or tracheal tumour", "Retrosternal goitre", "Tracheomalacia"] },
    { label: "Red flags", items: ["Drooling or unable to swallow", "Toxic appearance", "Cyanosis or falling saturation", "Exhaustion or quieter stridor", "Agitation or drowsiness", "Sudden onset after choking"] },
    { label: "Key tests", items: ["Clinical assessment (avoid distress)", "Pulse oximetry", "Flexible nasendoscopy when safe", "Rigid bronchoscopy", "CT neck and chest"] },
  ],
  presentation: {
    symptoms: [
      { text: "Barking cough, coryza and noisy breathing worse at night in a toddler", node: "croup", presents: ["cough"] },
      { text: "Rapid fever, severe sore throat, drooling and muffled voice", node: "supraglottis", presents: ["sore-throat", "fever"] },
      { text: "Sudden choking or coughing fit while eating or playing", node: "fb", presents: ["choking", "foreign-body"] },
      { text: "Swelling of lips or tongue, rash and wheeze after an exposure", node: "oedema", presents: ["anaphylaxis-presentation", "wheeze"] },
      { text: "Infant with noisy breathing since early weeks, worse on feeding or lying on the back", node: "structural", presents: ["infant-feeding-problems"] },
      { text: "Adult with progressive noisy breathing, hoarse voice, neck lump or weight loss", node: "structural", presents: ["hoarseness-and-voice-change", "neck-lump"], claims: ["ENP-STR-020"] },
    ],
    signs: [
      { text: "Seal-like barking cough, hoarseness, inspiratory stridor", node: "bark" },
      { text: "Toxic, sitting forward with neck extended, drooling, no cough", node: "supraglottis" },
      { text: "Recession, tachypnoea, tracheal tug; agitation, drowsiness or cyanosis", node: "obstruction", presents: ["breathlessness", "cyanosis"] },
      { text: "Urticaria, angioedema, hypotension", node: "oedema", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Falling oxygen saturation (a late sign)", node: "obstruction" },
      { text: "Level and nature of narrowing on endoscopy or CT", node: "scope", claims: ["ENP-STR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Rapid clinical assessment from a distance: work of breathing, colour, mental state, drooling; pulse oximetry if tolerated",
        shows: {
          beginner: "Watching how hard the person is working to breathe, without upsetting them, tells how serious it is.",
          student: "Severity is judged clinically; avoid cannulation, throat examination and lying the child flat if this causes distress, particularly when epiglottitis is possible.",
        },
        node: "obstruction",
        claims: ["ENP-STR-020"],
      },
      { test: "History of onset: coryza and bark, sudden choking, allergen exposure or new medicine, slow progression", shows: "Points to croup, foreign body, anaphylaxis or angioedema, or structural cause.", node: "turbulence", claims: ["ENP-STR-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy by ENT in a stable patient", shows: "Supraglottic swelling, vocal cord movement, laryngomalacia, tumour.", node: "scope", claims: ["ENP-STR-020"] },
      { test: "CT neck and chest once the airway is safe", shows: "Extrinsic compression (goitre, tumour), stenosis, deep neck abscess.", node: "scope", claims: ["ENP-STR-020"] },
    ],
    definitive: [
      { test: "Laryngoscopy and rigid bronchoscopy under general anaesthesia", shows: "Diagnosis and removal of a foreign body; assessment of subglottic stenosis; biopsy of tumours.", node: "fb", claims: ["ENP-STR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Keep the patient calm and upright (a child on a parent's lap), give oxygen without causing distress, do not examine the throat if epiglottitis is possible, and call senior anaesthetic, ENT and paediatric help early", claims: ["ENP-STR-020"] },
      { action: "Anaphylaxis: IM adrenaline 500 micrograms (0.5 mL of 1 in 1000) in adults, repeated after 5 minutes if needed, with high-flow oxygen and fluids; choking: follow the choking algorithm", claims: ["ENP-STR-002", "ENP-STR-020"] },
    ],
    firstLine: [
      { action: "Croup: single dose of oral dexamethasone for all severities; nebulised adrenaline for severe croup as a temporary measure while observing in hospital", claims: ["ENP-STR-001", "ENP-STR-020"] },
      { action: "Epiglottitis or supraglottitis: secure the airway in theatre with ENT and anaesthetics present, then IV antibiotics and corticosteroids", claims: ["ENP-STR-020"] },
    ],
    definitive: [
      { action: "Foreign body: removal by rigid bronchoscopy; ACE inhibitor angioedema: stop the drug and seek specialist advice, as antihistamines and adrenaline work less well", claims: ["ENP-STR-020"] },
      { action: "Chronic stridor: ENT investigation and treatment of the cause (most laryngomalacia resolves; stenosis dilation or surgery; tumour referral via the cancer pathway)", claims: ["ENP-STR-020"] },
    ],
    escalation: [
      { action: "Exhaustion, hypoxia, agitation or drowsiness: intubation by the most experienced airway operator, with surgical airway (front-of-neck access) as the last resort", claims: ["ENP-STR-020"] },
    ],
  },
  reasoning: [
    { answer: "The upper airway is wide and quiet; extrathoracic segments narrow in inspiration and intrathoracic ones in expiration, and the subglottis is narrowest in children." },
    { answer: "Infection, a foreign body, allergic or bradykinin oedema, or structural narrowing reduces the lumen so that flow becomes turbulent." },
    { answer: "Small reductions in calibre sharply increase resistance and work of breathing; complete obstruction causes hypoxia and arrest." },
    { answer: "A harsh noise, usually inspiratory, with cough, voice change, drooling, recession and distress; timing and onset point to the level and cause." },
    { answer: "Most likely: croup in children, laryngomalacia in infants. Most dangerous: epiglottitis or supraglottitis, foreign body, anaphylaxis, bacterial tracheitis, tumour, bilateral cord palsy." },
    { answer: "Drooling, toxic appearance, sudden onset after choking, cyanosis, falling saturation, exhaustion, quieter stridor, agitation or drowsiness." },
    { answer: "Protect the airway first and avoid distress, then treat the cause: dexamethasone for croup, adrenaline for anaphylaxis, removal of a foreign body, antibiotics after airway control in supraglottitis." },
    { answer: "Toxicity, drooling or sudden choking change the plan from croup treatment to an airway-team pathway; chronic stridor needs endoscopy and cause-specific treatment." },
  ],
  twist: {
    change: "The same 2-year-old instead looks toxic with a temperature of 39.8 °C, is drooling, sitting forward with his neck extended, and has no cough. He has not been vaccinated.",
    consequence: "Epiglottitis becomes the leading diagnosis. Do not examine the throat or cannulate in the department; keep him with his parent, give oxygen if tolerated, and summon senior anaesthetic and ENT teams to secure the airway in theatre before IV antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an obstruction above the thoracic inlet causes stridor mainly in inspiration.",
      prompt: "What happens to pressure inside the extrathoracic airway when you breathe in?",
      keyPoints: ["Inspiration makes intraluminal pressure negative", "Extrathoracic airway is surrounded by atmospheric pressure", "Airway narrows further in inspiration", "Turbulence is greatest in inspiration", "Intrathoracic lesions behave the opposite way"],
      model: "During inspiration pressure inside the extrathoracic airway falls below atmospheric pressure, so the surrounding pressure pushes the walls inward and narrows an already-narrowed segment, making flow most turbulent in inspiration. Intrathoracic airways are surrounded by pleural pressure, which is more negative in inspiration, so they widen then and narrow in expiration instead.",
      rule: "Above the chest: noisy in. Inside the chest: noisy out.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old girl was eating peanuts when she suddenly started coughing and gagging. Ten minutes later she has inspiratory stridor and is anxious but able to cough and speak.",
      prompt: "What is the most likely diagnosis and the immediate approach?",
      keyPoints: ["Sudden onset while eating", "Choking episode", "Stridor", "Inhaled foreign body", "Effective cough: encourage coughing, call for help, prepare for removal"],
      model: "An inhaled foreign body in the larynx or trachea. While her cough is effective, encourage her to cough and do not intervene blindly; call senior anaesthetic and ENT help for removal by rigid bronchoscopy. If her cough becomes ineffective, follow the paediatric choking algorithm.",
      answerLabel: "Inhaled foreign body",
      rule: "Sudden choke then stridor: foreign body.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-week-old baby has had noisy inspiratory breathing since about two weeks old. It is worse when feeding, crying and lying on his back, and better prone. He is feeding and gaining weight well.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Laryngomalacia", why: "Correct. Commonest cause of infant stridor; floppy supraglottic tissue collapses on inspiration, worse supine and with feeding." },
        { text: "Croup", why: "Acute viral illness in older infants and toddlers, with a barking cough.", errorType: "discrimination" },
        { text: "Epiglottitis", why: "Acute, toxic illness, not weeks of stridor in a thriving baby.", errorType: "discrimination" },
        { text: "Inhaled foreign body", why: "Sudden onset after choking; unlikely at six weeks.", errorType: "application" },
        { text: "Subglottic stenosis", why: "Usually follows intubation and gives biphasic stridor.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Positional, feeding-related inspiratory stridor from the first weeks in a thriving baby is classic laryngomalacia, which usually resolves.",
      rule: "Floppy larynx: noisy on the back, quiet on the front.",
    },
    q4: {
      kind: "investigation",
      stem: "A 62-year-old woman had a total thyroidectomy yesterday. Since extubation she has had a weak voice and inspiratory stridor, and her saturation is stable on oxygen.",
      lead: "Which investigation best identifies the cause?",
      options: [
        { text: "Flexible nasendoscopy to assess vocal cord movement", why: "Correct. Bilateral recurrent laryngeal nerve injury leaves both cords near the midline." },
        { text: "Serum calcium only", why: "Hypocalcaemia causes tetany and laryngospasm but cord palsy explains this picture better; check calcium too.", errorType: "discrimination" },
        { text: "Chest radiograph", why: "Does not show cord function.", errorType: "application" },
        { text: "Spirometry", why: "Not appropriate in acute stridor.", errorType: "application" },
        { text: "Thyroid function tests", why: "Not relevant to the airway problem.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Stridor and voice change after thyroid surgery suggest recurrent laryngeal nerve injury; nasendoscopy shows cord position and movement.",
      rule: "Stridor after thyroid surgery: look at the cords.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old man develops lip and tongue swelling, widespread urticaria, inspiratory stridor and a blood pressure of 82/50 mmHg minutes after eating a prawn curry.",
      lead: "What is the most important first treatment?",
      options: [
        { text: "IM adrenaline 500 micrograms into the anterolateral thigh", why: "Correct. Anaphylaxis with airway and circulatory involvement; adrenaline first." },
        { text: "IV chlorphenamine", why: "Antihistamines do not treat airway oedema or shock and must not delay adrenaline.", errorType: "sequencing" },
        { text: "IV hydrocortisone", why: "Slow-acting and not first line.", errorType: "sequencing" },
        { text: "Nebulised salbutamol", why: "Treats bronchospasm, not laryngeal oedema or shock.", errorType: "mechanism" },
        { text: "Oral dexamethasone", why: "Croup treatment; far too slow for anaphylaxis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "IM adrenaline reverses mediator-driven oedema and vasodilation and is the priority in anaphylaxis.",
      rule: "Anaphylaxis: adrenaline IM, now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Narrowed large airway makes airflow turbulent and noisy": { beginner: "Narrow airway makes noise" },
    "Viral subglottic swelling in a young child (croup)": { beginner: "Croup in a small child" },
    "Bacterial swelling of the epiglottis and supraglottis": { beginner: "Flap above the voice box swells" },
    "Inhaled foreign body lodges in the larynx or trachea": { beginner: "Something stuck in the airway" },
    "Laryngeal oedema from anaphylaxis or angioedema": { beginner: "Allergic throat swelling" },
    "Fixed or floppy structural narrowing (laryngomalacia, stenosis, tumour, palsy)": { beginner: "Long-standing narrowing" },
    "Barking cough with stridor and a hoarse voice": { beginner: "Seal-like cough" },
    "Endoscopy or imaging shows the level and cause of narrowing": { beginner: "Camera shows the narrowing" },
    "Complete airway obstruction, hypoxia and cardiac arrest": { beginner: "Airway blocks completely" },
  },
  enquiry: {
    opening: "A single dose of a steroid tablet changed croup from a common reason for intensive care to a condition most children recover from at home.",
    questions: [
      {
        question: "How does one dose of corticosteroid help a viral swelling of the airway so quickly?",
        status: "emerging",
        answer: {
          beginner: "The medicine calms the swelling in the windpipe, so the noisy breathing improves within hours.",
          student: "Corticosteroids reduce subglottic oedema and inflammation; trials show fewer return visits, admissions and less need for nebulised adrenaline. Their benefit begins within a few hours, which is faster than slow genomic effects alone would suggest.",
          advanced: "Rapid non-genomic effects on vascular permeability and vasoconstriction have been proposed alongside the classical genomic anti-inflammatory action; the relative contributions and the lowest effective dose remain under study.",
        },
        discriminate: "Do biomarkers of mucosal vascular permeability change within the first hour after steroid dosing in croup?",
        limits: "Mechanistic data in children with croup are sparse; most evidence is about clinical outcomes.",
        claims: ["ENP-STR-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.cksCroup, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-STR-010", text: "Physics of airway narrowing and turbulent flow; how timing of stridor localises the lesion; mechanisms and features of croup, epiglottitis and supraglottitis, inhaled foreign body, anaphylaxis and bradykinin angioedema, laryngomalacia, subglottic stenosis, vocal cord palsy and tumours; complete obstruction and pre-arrest signs; mechanisms of corticosteroid benefit in croup. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-STR-001", text: "Croup usually affects children aged 6 months to 3 years and is usually caused by parainfluenza virus. Severity: mild (barking cough, no stridor or recession at rest), moderate (stridor and sternal recession at rest, little or no agitation), severe (plus agitation or lethargy), impending respiratory failure. Mild croup is usually managed at home with safety-net advice and paracetamol or ibuprofen; symptoms usually resolve within 48 hours. Admit moderate, severe or impending failure, and consider admission with chronic lung disease, congenital heart disease, immunodeficiency, respiratory rate over 60, high fever or poor fluid intake. Give all children a single oral dose of dexamethasone 0.15 mg/kg; if too unwell for oral treatment, nebulised budesonide 2 mg or intramuscular dexamethasone 0.6 mg/kg.", source: "nice-cks-croup", locator: "CKS Croup: Diagnosis, Assessment, Management", review: "unreviewed" },
    { id: "ENP-STR-002", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "ENP-STR-020", text: "Clinical assessment without distress; pulse oximetry; history of onset; flexible nasendoscopy; CT once safe; rigid bronchoscopy; keeping the patient calm and upright and avoiding throat examination in suspected epiglottitis; early senior airway help; IM adrenaline 500 micrograms in adult anaphylaxis with repeat after 5 minutes; choking algorithm; oral dexamethasone and nebulised adrenaline in croup; airway control then IV antibiotics and steroids in supraglottitis; foreign body removal; stopping ACE inhibitors in angioedema; ENT management of chronic stridor; intubation and front-of-neck access. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
