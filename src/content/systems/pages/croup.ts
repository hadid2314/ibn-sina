import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Croup (viral laryngotracheobronchitis). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const croup: TopicPage = {
  slug: "croup",
  vignette: {
    text:
      "A 2-year-old boy has had a runny nose and a low fever for a day. At 2 am he wakes with a harsh cough that sounds like a seal barking and a hoarse cry. When he is upset his parents hear a rough noise each time he breathes in. Sitting quietly on his mother's lap he is pink, alert, drinking and making no noise at rest.",
    question: "Why is the noise heard on breathing in, and why does it get worse when he cries?",
    reveal:
      "Croup. A viral infection swells the lining of the airway just below the vocal cords, the narrowest part of a small child's airway. The soft airway outside the chest is pulled inwards on inspiration, so the noise (stridor) is inspiratory, and faster, turbulent flow during crying makes it louder. Keep him calm, do not examine the throat, give a single dose of oral dexamethasone, and send home with safety-net advice if there is no stridor or recession at rest.",
  },
  summary: {
    beginner:
      "Croup is a common viral infection of young children that swells the voice box and windpipe. It causes a barking cough, a hoarse voice and a harsh noise on breathing in, usually worse at night. Most children have a mild illness that settles in a couple of days, and a single dose of a steroid medicine helps. A few need hospital treatment because the airway becomes too narrow.",
    student:
      "Croup (viral laryngotracheobronchitis) is usually caused by parainfluenza virus and peaks between about 6 months and 3 years of age, in autumn. Subglottic oedema produces a barking cough, hoarseness and inspiratory stridor after a coryzal prodrome, worse at night and with agitation. Diagnosis is clinical; severity is judged by stridor at rest, recession, agitation or lethargy and oxygen saturation (SpO2). All children receive a single dose of oral dexamethasone; severe croup needs oxygen and nebulised adrenaline while senior and anaesthetic help is called. Do not examine the throat or upset the child. The key differentials are epiglottitis, bacterial tracheitis and an inhaled foreign body.",
    advanced:
      "Resistance to laminar flow varies with the fourth power of the radius, and once flow becomes turbulent the pressure cost rises more steeply still, so a millimetre of circumferential oedema that an adult would not notice can halve a toddler's subglottic cross-section. The cricoid is a complete cartilage ring, so swelling can only encroach inwards. Stridor becoming quieter in a tiring child signals falling airflow, not improvement, and hypoxia is a late sign. Recurrent or atypical croup (age under 6 months, prolonged course, no viral prodrome) should prompt a search for an underlying structural airway problem.",
  },
  normal: {
    beginner: "Air passes through the voice box and windpipe into the lungs. In a small child this tube is only a few millimetres wide at its narrowest point, just below the vocal cords.",
    student:
      "The subglottis, ringed by the cricoid cartilage, is the narrowest part of the paediatric airway. The extrathoracic airway is soft and tends to narrow on inspiration, when the pressure inside it falls below atmospheric pressure.",
    advanced: "Airflow at rest in the upper airway is partly turbulent; resistance therefore depends on flow rate as well as radius, which is why crying and tachypnoea disproportionately increase the work of breathing.",
  },
  keyPoints: [
    "Barking cough, hoarse voice and inspiratory stridor after a cold, worse at night: croup.",
    "Diagnosis is clinical. Keep the child calm and do not examine the throat.",
    "A single dose of oral dexamethasone for every child with croup, whatever the severity.",
    "Stridor at rest with recession, agitation or lethargy: oxygen, nebulised adrenaline, senior and anaesthetic help.",
    "A toxic, drooling child with a muffled voice and little cough is not croup: think epiglottitis or bacterial tracheitis.",
  ],
  mechanism: [
    {
      id: "virus",
      kind: "trigger",
      label: "Parainfluenza virus infection in a young child",
      why: {
        beginner: "A cold virus, caught from other children, infects the nose and throat and spreads down to the voice box.",
        student: "Parainfluenza viruses cause most cases; respiratory syncytial virus, influenza and others can do the same. Peak age about 6 months to 3 years, commoner in autumn.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Inflammation and oedema of larynx and subglottis",
      from: [{ id: "virus", verb: "inflames the mucosa, causing", type: "causes" }],
      why: {
        beginner: "The lining of the voice box and upper windpipe becomes swollen.",
        student: "Mucosal inflammation and oedema of the larynx, trachea and bronchi; the loose subglottic mucosa swells most.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "narrow",
      kind: "process",
      label: "Subglottic airway narrows",
      from: [{ id: "oedema", verb: "inside the rigid cricoid ring causes", type: "causes" }],
      predict: "The cricoid is a complete ring of cartilage. If the lining swells by 1 mm all round, which way can it go, and what happens to resistance?",
      why: {
        beginner: "The swelling cannot push outwards because of a ring of cartilage, so it squeezes the airway from the inside. In a tiny tube a little swelling takes up a lot of the space.",
        student: "Swelling can only encroach on the lumen. Resistance rises steeply as the radius falls, so small children are affected far more than adults.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Barking cough and hoarse voice",
      from: [{ id: "oedema", verb: "involving the vocal cords gives", type: "causes" }],
      why: {
        beginner: "Swollen vocal cords change the sound of the voice and the cough, which becomes harsh like a seal's bark.",
        student: "Vocal cord and subglottic oedema alter phonation and the resonance of the cough. Typically follows 1 to 2 days of coryza and low-grade fever.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "stridor",
      kind: "sign",
      label: "Inspiratory stridor, worse with agitation",
      from: [{ id: "narrow", verb: "makes airflow turbulent, heard as", type: "causes" }],
      why: {
        beginner: "Air rushing through a narrow gap makes a harsh noise on breathing in. Crying makes the child breathe harder and the noise louder.",
        student: "The extrathoracic airway collapses further on inspiration. Higher flow during crying increases turbulence and dynamic narrowing, so stridor that is absent at rest appears with distress.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "work",
      kind: "sign",
      label: "Recession and increased work of breathing",
      from: [{ id: "narrow", verb: "raises resistance, causing", type: "causes" }],
      why: {
        beginner: "The child has to pull harder to get air in, so the skin sucks in at the neck and between the ribs.",
        student: "Large negative intrathoracic pressures draw in the compliant chest wall: sternal, subcostal and intercostal recession with tachypnoea. Stridor and recession at rest mark at least moderate croup.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "spo2",
      kind: "lab",
      label: "Falling oxygen saturation (a late finding)",
      from: [{ id: "work", verb: "when the child tires is shown by", type: "reveals" }],
      why: {
        beginner: "The oxygen level on the finger probe stays normal until the child is in real trouble.",
        student: "Hypoxaemia appears late in upper airway obstruction. A normal SpO2 does not exclude severe croup; low SpO2, cyanosis, agitation then lethargy mean impending failure.",
      },
      claims: ["PAED-CRP-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Exhaustion and airway obstruction",
      from: [{ id: "work", verb: "if unrelieved leads to", type: "risk" }],
      why: {
        beginner: "A very few children become too tired to keep breathing against the narrowing and need a breathing tube.",
        student: "Fatigue reduces airflow, so stridor and recession may become quieter as the child deteriorates. Respiratory failure and arrest follow unless the airway is secured.",
      },
      claims: ["PAED-CRP-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Parainfluenza virus", "Respiratory syncytial virus", "Influenza", "Adenovirus"] },
    { label: "Features", items: ["Coryzal prodrome", "Barking cough", "Hoarse voice", "Inspiratory stridor", "Worse at night", "Low-grade fever"] },
    { label: "Severity", items: ["Stridor at rest", "Recession", "Agitation or lethargy", "Low oxygen saturation", "Cyanosis"] },
    { label: "Differentials", items: ["Epiglottitis", "Bacterial tracheitis", "Inhaled foreign body", "Anaphylaxis", "Retropharyngeal abscess", "Laryngomalacia"] },
    { label: "Treatment", items: ["Calm handling", "Oral dexamethasone", "Oxygen", "Nebulised adrenaline", "Intubation by a senior anaesthetist"] },
  ],
  presentation: {
    symptoms: [
      { text: "Barking, seal-like cough, worse at night", node: "cough", presents: ["cough"], claims: ["PAED-CRP-010"] },
      { text: "Hoarse voice or cry", node: "cough", presents: ["hoarseness-and-voice-change"] },
      { text: "Runny nose and low-grade fever for a day or two beforehand", node: "virus", presents: ["fever"] },
      { text: "Noisy breathing, worse when upset", node: "stridor", presents: ["stridor", "worried-parent"] },
    ],
    signs: [
      { text: "Inspiratory stridor: only on agitation in mild croup, at rest in moderate or severe croup", node: "stridor", presents: ["stridor"], claims: ["PAED-CRP-010"] },
      { text: "Sternal, subcostal and intercostal recession, tachypnoea", node: "work", presents: ["breathlessness"] },
      { text: "Agitation, then lethargy, pallor or cyanosis: impending respiratory failure", node: "failure", presents: ["the-sick-child", "cyanosis"] },
      { text: "No drooling, normal swallowing and a child who does not look toxic (unlike epiglottitis)", node: "oedema" },
    ],
    labs: [
      { text: "Oxygen saturation normal until late", node: "spo2" },
      { text: "No blood tests or imaging are needed in typical croup", node: "oedema", claims: ["PAED-CRP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of severity with the child calm on the parent's lap",
        shows: {
          beginner: "Watching and listening without upsetting the child tells you how narrow the airway is.",
          student: "Stridor at rest, degree of recession, air entry, colour, alertness, heart and respiratory rate. Diagnosis is clinical. Do not examine the throat or lie the child down.",
        },
        node: "stridor",
        claims: ["PAED-CRP-001"],
      },
      { test: "Pulse oximetry, applied without distressing the child", shows: "Hypoxia is a late sign and indicates severe obstruction.", node: "spo2", claims: ["PAED-CRP-020"] },
    ],
    confirmatory: [
      { test: "No confirmatory test is needed for typical croup", shows: "Bloods, cannulation and neck X-rays upset the child and can worsen obstruction. A frontal neck film may show subglottic narrowing (the steeple sign) but is not required.", node: "narrow", claims: ["PAED-CRP-020"] },
    ],
    definitive: [
      { test: "Airway endoscopy by ear, nose and throat (ENT) surgeons, when the course is atypical or recurrent", shows: "Looks for a structural cause such as subglottic stenosis or a haemangioma, or an inhaled foreign body.", node: "narrow", claims: ["PAED-CRP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Keep the child calm and upright with the parent; do not examine the throat, cannulate or separate the child unless essential", claims: ["PAED-CRP-020"] },
      { action: "Severe croup or impending failure: high-flow oxygen, nebulised adrenaline, and call senior paediatric, anaesthetic and ENT help", detail: "Adrenaline works within minutes by constricting mucosal vessels but wears off within a couple of hours, so the child must be observed for rebound.", claims: ["PAED-CRP-001", "PAED-CRP-020"] },
    ],
    firstLine: [
      { action: "A single dose of oral dexamethasone for every child with croup, including mild croup", detail: "Nebulised budesonide or intramuscular dexamethasone (0.6 mg/kg) if the child cannot take oral medicine.", claims: ["PAED-CRP-001"] },
      { action: "Mild croup: home with safety-net advice (return if stridor at rest, recession, blue or pale colour, drowsiness, drooling or poor drinking); paracetamol or ibuprofen for distress", claims: ["PAED-CRP-001"] },
    ],
    definitive: [
      { action: "Moderate or severe croup, or a child who remains symptomatic after dexamethasone: admit for observation; most improve over hours and the illness settles within about 48 hours", claims: ["PAED-CRP-001"] },
    ],
    escalation: [
      { action: "Failure to improve, exhaustion or falling consciousness: intubation by the most senior anaesthetist available with ENT present, then intensive care; reconsider the diagnosis (bacterial tracheitis, epiglottitis, foreign body)", claims: ["PAED-CRP-020"] },
    ],
  },
  reasoning: [
    { answer: "The subglottis is the narrowest part of a child's airway and sits inside a rigid cartilage ring." },
    { answer: "A viral infection makes the laryngeal and subglottic lining swell inwards." },
    { answer: "Resistance rises steeply, flow becomes turbulent and the work of breathing increases; a tiring child can obstruct." },
    { answer: "A toddler with a cold who develops a barking cough, hoarseness and inspiratory stridor, worse at night and when upset." },
    { answer: "Epiglottitis, bacterial tracheitis, inhaled foreign body, anaphylaxis, retropharyngeal abscess, laryngomalacia." },
    { answer: "Stridor and recession at rest, agitation or lethargy, cyanosis or low saturation, drooling, a toxic appearance, or stridor becoming quieter in a tired child." },
    { answer: "Do not upset the child, reduce the swelling with a steroid, and buy time with nebulised adrenaline and oxygen in severe cases." },
    { answer: "Sudden onset without a prodrome, high fever with drooling, age under 6 months, or no response to treatment all point away from simple croup and towards senior airway assessment." },
  ],
  twist: {
    change: "The same child has had no cold, became unwell over a few hours with a high fever, sits leaning forward drooling, has a soft stridor and hardly coughs at all.",
    consequence: "This is not croup. Epiglottitis (or bacterial tracheitis) is likely: do not examine the throat or lie him down, call senior anaesthetic and ENT help to secure the airway, and give intravenous antibiotics once the airway is safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small amount of subglottic swelling causes stridor in a 2-year-old but only a hoarse voice in an adult.",
      prompt: "Think about the size of the tube, the cartilage ring and what happens to resistance.",
      keyPoints: ["Subglottis is the narrowest point of a child's airway", "Complete cricoid ring forces swelling inwards", "Resistance rises steeply as radius falls", "Turbulent flow through the narrowing is heard as inspiratory stridor"],
      model: "A child's subglottic airway is only a few millimetres across and is enclosed by the complete cricoid ring, so mucosal oedema can only reduce the lumen. Because resistance rises with the fourth power of the fall in radius, the same thickness of swelling takes a large fraction of a child's airway and a trivial fraction of an adult's. Flow through the narrowed, collapsible extrathoracic airway becomes turbulent on inspiration and is heard as stridor.",
      rule: "Small tube, rigid ring, big rise in resistance.",
    },
    q2: {
      kind: "recognition",
      stem: "An 18-month-old girl with two days of coryza wakes at night with a barking cough, a hoarse cry and stridor when she cries. At rest she is quiet, pink and playing.",
      prompt: "What is the diagnosis and how severe is it?",
      keyPoints: ["Viral prodrome", "Barking cough and hoarseness", "Stridor only on agitation", "No recession at rest and alert: mild"],
      model: "Mild croup: the typical age, prodrome, barking cough and hoarse cry, with stridor only when upset and no recession or distress at rest. She should have a single dose of oral dexamethasone and go home with safety-net advice.",
      answerLabel: "Mild croup",
      rule: "Bark plus stridor after a cold is croup; stridor at rest makes it more than mild.",
    },
    q3: {
      kind: "management",
      stem: "A 2-year-old has a barking cough and stridor only when crying. He is alert and drinking, with no recession at rest and normal oxygen saturation.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "A single dose of oral dexamethasone", why: "Correct. A steroid is given at every severity and reduces the need to return or be admitted." },
        { text: "Nebulised adrenaline", why: "Reserved for severe croup; its effect is short-lived.", errorType: "sequencing" },
        { text: "Oral amoxicillin", why: "Croup is viral; antibiotics do not help.", errorType: "mechanism" },
        { text: "Nebulised salbutamol", why: "Treats bronchospasm in the lower airway, not subglottic oedema.", errorType: "discrimination" },
        { text: "Steam inhalation at home with no medicine", why: "Humidified air has not been shown to help, and steam risks scalds.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Mild croup is still treated with one dose of oral dexamethasone, then discharge with safety-net advice.",
      rule: "Every child with croup gets a steroid.",
    },
    q4: {
      kind: "management",
      stem: "A 3-year-old with croup has loud stridor at rest, marked sternal recession and is becoming agitated. Oxygen saturation is 91% in air.",
      lead: "What is the most appropriate immediate step?",
      options: [
        { text: "Oxygen and nebulised adrenaline, and call senior and anaesthetic help", why: "Correct. Adrenaline buys time while steroids take effect and help arrives.", },
        { text: "Examine the throat with a tongue depressor", why: "May precipitate complete obstruction in any child with stridor.", errorType: "application" },
        { text: "Send for a lateral neck X-ray", why: "Delays treatment and moves an unstable child away from help.", errorType: "sequencing" },
        { text: "Insert a cannula and take blood cultures first", why: "Distress worsens obstruction; treat the airway first.", errorType: "sequencing" },
        { text: "Oral dexamethasone and discharge with advice", why: "Stridor at rest with agitation and hypoxia is severe croup and needs admission.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Severe croup: oxygen, nebulised adrenaline, a steroid, minimal handling and early senior airway help.",
      rule: "Stridor at rest with agitation or hypoxia: adrenaline and help.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 4-year-old becomes unwell over 6 hours with a temperature of 39.5 °C. He sits forward, drooling, with a muffled voice and soft stridor. He is not coughing.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Epiglottitis", why: "Correct. Rapid onset, toxic appearance, drooling, muffled voice and absent cough." },
        { text: "Croup", why: "Croup has a prodrome, a prominent barking cough and a child who can swallow.", errorType: "discrimination" },
        { text: "Bronchiolitis", why: "Affects infants, with wheeze and crackles, not stridor.", errorType: "knowledge" },
        { text: "Inhaled foreign body", why: "Sudden onset with choking but no high fever or toxic appearance.", errorType: "discrimination" },
        { text: "Viral-induced wheeze", why: "Causes expiratory wheeze, not stridor and drooling.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Drooling, a toxic child and little cough separate epiglottitis from croup. Epiglottitis is rare since Haemophilus influenzae type b vaccination but is an airway emergency.",
      rule: "Drooling and no cough: not croup.",
    },
  },
  levels: {
    "Parainfluenza virus infection in a young child": { beginner: "A cold virus in a small child" },
    "Inflammation and oedema of larynx and subglottis": { beginner: "The voice box and windpipe lining swell" },
    "Subglottic airway narrows": { beginner: "The airway below the vocal cords narrows" },
    "Barking cough and hoarse voice": { beginner: "Barking cough and hoarse voice" },
    "Inspiratory stridor, worse with agitation": { beginner: "Harsh noise breathing in, worse when upset" },
    "Recession and increased work of breathing": { beginner: "Working hard to breathe" },
    "Falling oxygen saturation (a late finding)": { beginner: "Oxygen level falls late" },
    "Exhaustion and airway obstruction": { beginner: "Tiring out and the airway closing" },
  },
  enquiry: {
    opening: "Parents and textbooks agree that croup is worse at night, yet the reason is not settled.",
    questions: [
      {
        question: "Why do the symptoms of croup peak in the late evening and night?",
        status: "debated",
        answer: {
          beginner: "Nobody is certain. The body's own steroid hormone is at its lowest at night, which may let the swelling increase, and lying down and cooler, drier air may add to it.",
          student: "The leading explanation is the circadian trough of endogenous cortisol around midnight, which would permit more airway oedema; this fits the striking effect of a single steroid dose. Recumbency, sleep-related changes in airway tone and parental attention at night are other proposed contributors.",
          advanced: "The cortisol hypothesis is supported mainly by the timing of presentations rather than by direct measurement in affected children. It does not easily explain why the walk through cold night air to hospital so often seems to improve symptoms, an observation whose mechanism (mucosal vasoconstriction) is plausible but not firmly established.",
        },
        discriminate: "Measuring cortisol alongside symptom scores through the night, and comparing symptom timing in children already taking regular steroids, would test the cortisol explanation.",
        limits: "Evidence is largely observational and based on when families attend, which is itself influenced by anxiety at night.",
        claims: ["PAED-CRP-010"],
      },
    ],
  },
  sources: [S.cksCroup, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-CRP-010", text: "Paediatric airway anatomy (subglottis and cricoid ring), the relation between radius and resistance, viral causes and epidemiology of croup, the clinical features and their mechanisms, signs of severity and respiratory failure, the features that separate croup from epiglottitis, bacterial tracheitis and foreign body, and proposed explanations for nocturnal worsening. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-CRP-001", text: "Croup usually affects children aged 6 months to 3 years and is usually caused by parainfluenza virus. Severity: mild (barking cough, no stridor or recession at rest), moderate (stridor and sternal recession at rest, little or no agitation), severe (plus agitation or lethargy), impending respiratory failure. Mild croup is usually managed at home with safety-net advice and paracetamol or ibuprofen; symptoms usually resolve within 48 hours. Admit moderate, severe or impending failure, and consider admission with chronic lung disease, congenital heart disease, immunodeficiency, respiratory rate over 60, high fever or poor fluid intake. Give all children a single oral dose of dexamethasone 0.15 mg/kg; if too unwell for oral treatment, nebulised budesonide 2 mg or intramuscular dexamethasone 0.6 mg/kg.", source: "nice-cks-croup", locator: "CKS Croup: Diagnosis, Assessment, Management", review: "unreviewed" },
    { id: "PAED-CRP-020", text: "No routine tests and no throat examination; pulse oximetry; nebulised adrenaline and senior, anaesthetic and ENT help for severe croup; intubation and reconsideration of the diagnosis if failing; endoscopy for atypical or recurrent croup. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
