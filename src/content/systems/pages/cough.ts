import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cough (presentation). Teaching draft, not clinically reviewed.
 * Assessment, referral and treatment points are general UK teaching and have not been checked
 * against NICE, British Thoracic Society or other UK guidance.
 */
export const cough: TopicPage = {
  slug: "cough",
  vignette: {
    text:
      "A 58-year-old man sees his GP with a cough that has lasted ten weeks. It started with a cold, but has not settled. He has smoked 20 cigarettes a day since he was a teenager, and his wife says his voice has become hoarse. He has lost 4 kg without trying. He takes ramipril for hypertension, which was started two years ago. Examination of his chest is normal.",
    question: "What is causing his cough, and what do you do first?",
    reveal:
      "A chronic cough in a long-term smoker with hoarseness and weight loss must be treated as possible lung cancer until shown otherwise; the hoarseness raises concern about recurrent laryngeal nerve involvement. Ramipril can cause a dry cough, but it was started two years ago and does not explain weight loss or hoarseness. He needs an urgent chest radiograph and, if suspicion remains despite a normal film, referral on the suspected lung cancer pathway for CT.",
  },
  summary: {
    beginner:
      "A cough is the body's way of clearing the breathing tubes. Most coughs come with colds and go away within three weeks. A cough that lasts longer has a cause that needs finding, such as asthma, acid coming up from the stomach, a blood pressure tablet, infection or, in smokers, lung cancer.",
    student:
      "Cough is a protective reflex triggered by irritant or mechanical receptors in the larynx and airways. Classify by duration: acute (under 3 weeks, usually viral upper respiratory tract infection, sometimes pneumonia or pulmonary embolism), subacute (3 to 8 weeks, often post-infectious) and chronic (over 8 weeks in adults). In a non-smoker with a normal chest radiograph, chronic cough is usually from asthma or eosinophilic bronchitis, upper airway cough (rhinosinusitis, postnasal drip), gastro-oesophageal reflux, or an angiotensin-converting enzyme (ACE) inhibitor. Serious causes include lung cancer, tuberculosis (TB), bronchiectasis, interstitial lung disease, heart failure and an inhaled foreign body. Red flags: haemoptysis, weight loss, hoarseness, night sweats, breathlessness, smoking history, and abnormal chest signs.",
    advanced:
      "Many patients with chronic cough have a hypersensitive cough reflex: innocuous stimuli such as talking, cold air or scents trigger coughing, and the cough persists after the original trigger has gone. This explains why treating a single presumed cause often helps only partly, and why neuromodulators and speech and language therapy are used for refractory chronic cough. ACE inhibitor cough may take weeks to settle after stopping the drug.",
  },
  normal: {
    beginner: "Sensors in the throat and windpipe detect dust, mucus or anything inhaled, and a cough throws it out.",
    student:
      "Vagal afferents in the larynx, trachea and large bronchi respond to mechanical and chemical stimuli. The reflex arc passes through the brainstem to produce deep inspiration, glottic closure, forced expiration against the closed glottis and sudden release. The mucociliary escalator clears most material without coughing.",
    advanced: "Cough receptors are concentrated in the larynx and central airways; there are few in the small airways and alveoli, so disease confined to the periphery may cause little cough until secretions reach larger airways.",
  },
  keyPoints: [
    "Duration first: acute under 3 weeks, chronic over 8 weeks in adults.",
    "Commonest chronic causes with a normal radiograph: asthma, upper airway cough, reflux, ACE inhibitor.",
    "Red flags: haemoptysis, weight loss, hoarseness, night sweats, smoking.",
    "Chronic cough needs a chest radiograph.",
    "A child with sudden cough after choking: inhaled foreign body.",
  ],
  mechanism: [
    {
      id: "reflex",
      kind: "trigger",
      label: "Airway receptors trigger the cough reflex",
      why: {
        beginner: "Anything that irritates the throat or breathing tubes, or makes the sensors over-sensitive, causes coughing.",
        student: "The reflex is triggered by secretions, inflammation, mechanical distortion, chemical irritants or increased receptor sensitivity.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "upper",
      kind: "process",
      label: "Upper airway secretions irritate the larynx",
      from: [{ id: "reflex", verb: "if the nose and throat are inflamed, then", type: "causes" }],
      why: {
        beginner: "A cold or sinus problem makes mucus drip down the back of the throat and tickle it.",
        student: "Viral upper respiratory tract infection, rhinitis and chronic rhinosinusitis cause postnasal drip and laryngeal irritation (upper airway cough syndrome).",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "airways",
      kind: "process",
      label: "Inflamed airways become hyper-responsive",
      from: [{ id: "reflex", verb: "if the bronchi are inflamed, then", type: "causes" }],
      why: {
        beginner: "Swollen, sensitive breathing tubes make extra mucus and react to small triggers.",
        student: "Asthma (including cough-variant asthma), eosinophilic bronchitis, COPD and post-viral bronchial hyper-responsiveness. Bronchiectasis adds chronic infected secretions.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "lung",
      kind: "process",
      label: "Infection, tumour or fibrosis in the lung",
      from: [{ id: "reflex", verb: "if the lung itself is diseased, then", type: "causes" }],
      why: {
        beginner: "An infection, a growth or scarring in the lung irritates the airways and produces mucus or pulls on them.",
        student: "Pneumonia, tuberculosis, lung cancer (an endobronchial tumour distorts and irritates the airway), interstitial lung disease, pulmonary oedema and an inhaled foreign body.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "outside",
      kind: "process",
      label: "Reflux or a drug sensitises the reflex",
      from: [{ id: "reflex", verb: "if the reflex is sensitised from outside the lung, then", type: "causes" }],
      why: {
        beginner: "Acid from the stomach or a blood pressure tablet can make the cough reflex over-sensitive.",
        student: "Gastro-oesophageal reflux triggers cough by oesophageal-bronchial reflexes and by microaspiration. ACE inhibitors raise bradykinin and substance P in the airways, causing a dry cough in a minority of users.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Acute or chronic, dry or productive cough",
      from: [
        { id: "upper", verb: "causes", type: "causes" },
        { id: "airways", verb: "causes", type: "causes" },
        { id: "lung", verb: "causes", type: "causes" },
        { id: "outside", verb: "causes", type: "causes" },
      ],
      predict: "A cough has lasted 12 weeks in a non-smoker with a normal chest radiograph. Which branches are most likely?",
      why: {
        beginner: "How long it has lasted, and whether phlegm or blood comes up, point to the cause.",
        student: "Acute and productive: infection. Chronic and dry: asthma, reflux, ACE inhibitor, interstitial lung disease. Chronic and productive of large volumes: bronchiectasis or COPD. Nocturnal: asthma, reflux or heart failure. Blood: see haemoptysis.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Wheeze, crackles or clubbing",
      from: [
        { id: "airways", verb: "may be heard as wheeze", type: "reveals" },
        { id: "lung", verb: "may show as crackles or clubbing", type: "reveals" },
      ],
      why: {
        beginner: "Examining the chest and hands can show which part of the lung is affected, but it is often normal.",
        student: "Wheeze: asthma or COPD. Focal crackles and bronchial breathing: consolidation. Fine bibasal crackles: fibrosis or oedema. Coarse crackles: bronchiectasis. Clubbing: lung cancer, bronchiectasis, fibrosis. Cervical or supraclavicular nodes suggest malignancy or TB.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "An abnormal chest radiograph",
      from: [{ id: "lung", verb: "is seen on", type: "reveals" }],
      why: {
        beginner: "An X-ray of the chest shows infections, growths and scarring, though not every cause.",
        student: "Mass, hilar enlargement, collapse, consolidation, cavitation (TB, squamous carcinoma, abscess) or reticular shadowing. A normal film makes upper airway, airway and reflux causes more likely but does not exclude early cancer.",
      },
      claims: ["RSP-CGH-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Cough syncope, rib fracture, incontinence",
      from: [{ id: "cough", verb: "if forceful and persistent, can cause", type: "risk" }],
      why: {
        beginner: "Very hard or long-lasting coughing can make people faint, crack a rib or leak urine, and affects sleep and social life.",
        student: "Raised intrathoracic pressure reduces venous return (cough syncope, relevant to driving), fractures ribs, causes stress urinary incontinence and hernias, and impairs sleep and quality of life.",
      },
      claims: ["RSP-CGH-010"],
    },
  ],
  mindMap: [
    { label: "Acute", items: ["Viral upper respiratory tract infection", "Acute bronchitis", "Pneumonia", "Exacerbation of asthma or COPD", "Pulmonary embolism", "Inhaled foreign body"] },
    { label: "Chronic, normal radiograph", items: ["Asthma", "Eosinophilic bronchitis", "Upper airway cough", "Gastro-oesophageal reflux", "ACE inhibitor"] },
    { label: "Chronic, serious", items: ["Lung cancer", "Tuberculosis", "Bronchiectasis", "Interstitial lung disease", "Heart failure", "COPD"] },
    { label: "Children", items: ["Viral infection", "Croup", "Pertussis", "Asthma", "Inhaled foreign body", "Cystic fibrosis"] },
    { label: "Red flags", items: ["Haemoptysis", "Weight loss", "Hoarseness", "Night sweats", "Breathlessness", "Smoking history", "Clubbing"] },
    { label: "Key tests", items: ["Chest radiograph", "Spirometry", "Fractional exhaled nitric oxide", "Sputum culture and acid-fast bacilli", "CT of the chest", "Bronchoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Duration: under 3 weeks, 3 to 8 weeks, over 8 weeks", node: "cough" },
      { text: "Sputum: colour, volume, blood", node: "cough", presents: ["haemoptysis"] },
      { text: "Wheeze and breathlessness, worse at night or with exercise", node: "airways", presents: ["wheeze", "breathlessness"] },
      { text: "Heartburn, nasal symptoms, ACE inhibitor use", node: "outside" },
      { text: "Weight loss, night sweats, fever, hoarseness", node: "lung", presents: ["weight-loss", "night-sweats", "hoarseness-and-voice-change"] },
    ],
    signs: [
      { text: "Wheeze or crackles", node: "signs" },
      { text: "Finger clubbing", node: "signs", presents: ["nail-abnormalities"] },
      { text: "Cervical or supraclavicular lymphadenopathy", node: "lung", presents: ["lymphadenopathy"] },
      { text: "Nasal polyps or postnasal drip", node: "upper" },
    ],
    labs: [
      { text: "Chest radiograph: mass, consolidation, cavity or a normal film", node: "film" },
      { text: "Obstructive spirometry or raised exhaled nitric oxide", node: "airways" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest radiograph", shows: "Needed for any chronic cough, and urgently with red flags or a smoking history.", node: "film", claims: ["RSP-CGH-001", "RSP-CGH-020"] },
      { test: "Oxygen saturation, temperature and observations in acute cough", shows: "Identifies pneumonia and patients who need hospital assessment.", node: "lung", claims: ["RSP-CGH-001"] },
      { test: "Medication review", shows: "ACE inhibitor use.", node: "outside", claims: ["RSP-CGH-001"] },
    ],
    confirmatory: [
      { test: "Spirometry with reversibility and fractional exhaled nitric oxide", shows: "Asthma or COPD; a raised nitric oxide suggests eosinophilic airway inflammation.", node: "airways", claims: ["RSP-CGH-001", "RSP-CGH-020"] },
      {
        test: "Sputum culture, and acid-fast bacilli testing if TB is suspected",
        shows: {
          beginner: "Testing the phlegm finds the germ, including the one that causes TB.",
          student: "Bacterial pathogens in bronchiectasis or pneumonia; smear, culture and molecular testing for Mycobacterium tuberculosis.",
        },
        node: "lung",
        claims: ["RSP-CGH-020"],
      },
    ],
    definitive: [
      { test: "CT of the chest", shows: "Suspected cancer despite a normal film, bronchiectasis, or interstitial lung disease.", node: "lung", claims: ["RSP-CGH-020"] },
      { test: "Bronchoscopy", shows: "Endobronchial tumour, foreign body, tissue for diagnosis.", node: "lung", claims: ["RSP-CGH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute cough with breathlessness, hypoxia or signs of pneumonia: assess severity and treat as pneumonia or an exacerbation", claims: ["RSP-CGH-001", "RSP-CGH-020"] },
      { action: "Red flags (haemoptysis, weight loss, hoarseness, smoking history): urgent chest radiograph and referral on the suspected lung cancer pathway if suspicion persists", claims: ["RSP-CGH-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated acute viral cough: self-care advice such as honey and fluids; antibiotics are not routinely needed", claims: ["RSP-CGH-020"] },
      { action: "Treat the likely cause of chronic cough: stop an ACE inhibitor, treat asthma or rhinitis, treat reflux if typical symptoms; stop smoking", claims: ["RSP-CGH-001"] },
    ],
    definitive: [
      { action: "Specific treatment once the cause is confirmed: for example anti-tuberculous therapy, airway clearance for bronchiectasis, cancer treatment", claims: ["RSP-CGH-020"] },
    ],
    escalation: [
      { action: "Chronic cough unexplained after initial tests and treatment trials: refer to a respiratory or specialist cough clinic", claims: ["RSP-CGH-001"] },
      { action: "Suspected TB: isolate in hospital, refer to the TB service and notify", claims: ["RSP-CGH-020"] },
    ],
  },
  reasoning: [
    { answer: "Vagal receptors in the larynx and central airways trigger a reflex cough that clears material the mucociliary escalator cannot." },
    { answer: "Secretions, airway inflammation, lung disease, reflux or drugs stimulate or sensitise the reflex." },
    { answer: "Sleep disturbance, cough syncope, rib fracture and incontinence; and the underlying cause may be serious." },
    { answer: "Acute or chronic, dry or productive, with or without blood, wheeze, heartburn or nasal symptoms." },
    { answer: "Most likely: viral infection (acute); asthma, upper airway cough, reflux, ACE inhibitor (chronic). Most dangerous: lung cancer, tuberculosis, pulmonary embolism, inhaled foreign body, heart failure." },
    { answer: "Haemoptysis, weight loss, hoarseness, night sweats, breathlessness, clubbing, smoking history, a cough lasting beyond 3 weeks in a high-risk patient." },
    { answer: "Use duration and red flags to decide urgency, get a chest radiograph for chronic cough, then test and treat the common causes." },
    { answer: "Smoking history, age, an abnormal radiograph, TB risk factors, and failure of trials of treatment." },
  ],
  twist: {
    change: "The same 10-week cough occurs in a 30-year-old non-smoker who coughs at night and after running in cold air. Her chest radiograph is normal.",
    consequence: "Cough-variant asthma becomes the leading cause. Spirometry with reversibility, exhaled nitric oxide or peak flow monitoring, and a trial of inhaled corticosteroid replace the urgent cancer pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a cough is produced and why an ACE inhibitor can cause one.",
      prompt: "Name the stages of the cough and the mediator the drug affects.",
      keyPoints: ["Vagal afferents in larynx and airways sense irritation", "Deep inspiration, glottic closure, forced expiration, release", "ACE breaks down bradykinin", "Inhibition raises bradykinin and sensitises cough receptors"],
      model: "Irritation of vagal receptors in the larynx and large airways triggers a brainstem reflex: deep inspiration, glottic closure, a forceful expiratory effort against the closed glottis, and sudden release that expels material. ACE also breaks down bradykinin; inhibiting it lets bradykinin and related mediators accumulate in the airway, sensitising the receptors and causing a dry cough.",
      rule: "ACE inhibitor cough: bradykinin, not the blood pressure.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old ex-smoker has had a cough for two months, has coughed up streaks of blood twice and has lost weight. His fingers are clubbed.",
      prompt: "What is the most dangerous cause, and how urgently should it be pursued?",
      keyPoints: ["Lung cancer", "Smoking, haemoptysis, weight loss and clubbing", "Urgent chest radiograph", "Suspected cancer pathway referral"],
      model: "Lung cancer. Chronic cough with haemoptysis, weight loss and clubbing in an ex-smoker needs an urgent chest radiograph and referral on the suspected lung cancer pathway.",
      answerLabel: "Possible lung cancer",
      rule: "Smoker with chronic cough and blood: urgent pathway.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old non-smoker has had a dry cough for 12 weeks. It is worse after meals and lying down, and she has heartburn. Her chest radiograph and spirometry are normal.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Gastro-oesophageal reflux", why: "Correct. Cough linked to meals and lying flat, with heartburn and normal tests." },
        { text: "Lung cancer", why: "Possible in principle, but no risk factors or red flags and a normal radiograph.", errorType: "discrimination" },
        { text: "Bronchiectasis", why: "Usually a productive cough with large volumes of sputum.", errorType: "discrimination" },
        { text: "Pneumonia", why: "An acute illness with fever and an abnormal film.", errorType: "reading" },
        { text: "Interstitial lung disease", why: "Usually breathlessness and fine crackles; spirometry often restrictive.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "With a normal radiograph in a non-smoker, the commonest chronic causes are asthma, upper airway cough, reflux and ACE inhibitors. Her pattern points to reflux.",
      rule: "Normal film, non-smoker: look for the four common causes.",
    },
    q4: {
      kind: "investigation",
      stem: "A 52-year-old woman has had a cough for 9 weeks. She has never smoked, has no red flags and takes no regular medicines.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Chest radiograph", why: "Correct. Every chronic cough needs a chest radiograph." },
        { text: "Bronchoscopy", why: "Invasive; not a first test without a reason.", errorType: "sequencing" },
        { text: "CT of the chest", why: "Follows a radiograph or specific concern.", errorType: "sequencing" },
        { text: "Oesophageal pH monitoring", why: "Specialist test, not first line.", errorType: "sequencing" },
        { text: "No tests: reassure", why: "A cough beyond 8 weeks needs assessment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A chest radiograph screens for structural lung disease before targeted testing for asthma, reflux and upper airway causes.",
      rule: "Chronic cough: chest radiograph first.",
    },
    q5: {
      kind: "management",
      stem: "A 61-year-old man has had a dry, tickly cough for 6 weeks since ramipril was started. He has no other symptoms, and his examination and chest radiograph are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Stop ramipril and switch to an angiotensin receptor blocker", why: "Correct. ARBs do not raise bradykinin in the same way and rarely cause cough." },
        { text: "Prescribe an antibiotic", why: "There is no infection.", errorType: "knowledge" },
        { text: "Add codeine linctus and continue ramipril", why: "Treats the symptom but leaves the cause.", errorType: "application" },
        { text: "Refer urgently for CT on the cancer pathway", why: "No red flags; there is a clear drug cause to address first.", errorType: "discrimination" },
        { text: "Start an inhaled corticosteroid", why: "No evidence of asthma.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "ACE inhibitor cough can begin weeks or months after starting and may take weeks to resolve after stopping. Review if the cough persists.",
      rule: "New dry cough on an ACE inhibitor: switch the drug.",
    },
  },
  levels: {
    "Airway receptors trigger the cough reflex": { beginner: "Sensors in the airway start a cough" },
    "Upper airway secretions irritate the larynx": { beginner: "Mucus from the nose tickles the throat" },
    "Inflamed airways become hyper-responsive": { beginner: "Swollen, sensitive breathing tubes" },
    "Infection, tumour or fibrosis in the lung": { beginner: "Infection, a growth or scarring in the lung" },
    "Reflux or a drug sensitises the reflex": { beginner: "Stomach acid or a tablet makes the cough reflex touchy" },
    "Acute or chronic, dry or productive cough": { beginner: "A short or long cough, with or without phlegm" },
    "Wheeze, crackles or clubbing": { beginner: "Clues found on examination" },
    "An abnormal chest radiograph": { beginner: "A chest X-ray shows a problem" },
    "Cough syncope, rib fracture, incontinence": { beginner: "Fainting, cracked ribs or leaking urine from coughing" },
  },
  enquiry: {
    opening: "Some coughs outlast every cause that is found and treated.",
    questions: [
      {
        question: "Why does a cough sometimes persist long after the infection that started it has cleared?",
        status: "emerging",
        answer: {
          beginner: "The infection can leave the cough reflex over-sensitive, so ordinary things like talking or cold air set it off.",
          student: "Inflammation can sensitise airway sensory nerves and their central connections, lowering the threshold for coughing. This cough hypersensitivity can persist after the trigger resolves, so the cough continues without ongoing disease.",
          advanced: "The idea of cough hypersensitivity syndrome unifies many chronic coughs and draws parallels with chronic pain, where peripheral and central sensitisation maintain the symptom. Drugs acting on sensory nerve receptors and on central pathways are being studied, but how often sensitisation is the main driver, rather than an undetected cause, is still debated.",
        },
        discriminate: "Cough challenge tests measure the threshold for coughing to inhaled irritants; comparing thresholds before and after treating a cause helps separate persistent disease from sensitisation.",
        limits: "Cough challenge thresholds overlap between healthy people and patients, so they are research tools more than diagnostic tests.",
        claims: ["RSP-CGH-010"],
      },
    ],
  },
  sources: [S.cksCough, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-CGH-010", text: "The cough reflex and its receptors; upper airway, airway, parenchymal and extrapulmonary mechanisms including reflux and ACE inhibitor-related bradykinin; acute, subacute and chronic cough by duration; examination and radiographic findings; complications of persistent cough; cough hypersensitivity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-CGH-001", text: "Cough is acute (under 3 weeks, usually viral URTI), sub-acute (3 to 8 weeks, usually post-infectious) or chronic (over 8 weeks: smoking, ACE inhibitors, upper airway cough syndrome, asthma, GORD, eosinophilic bronchitis). Other causes include pneumonia, exacerbations, pneumothorax, PE, foreign body, heart failure, ILD, lung cancer, OSA, pertussis, TB and aortic aneurysm. Tests by context: pulse oximetry if unwell, peak flow for asthma, pertussis serology, CRP if pneumonia suspected, spirometry and chest X-ray for chronic cough of uncertain cause. Emergency admission for suspected PE, pneumothorax or foreign body, or signs of serious illness: respiratory rate over 30, heart rate over 130, systolic BP under 90 mmHg, SpO2 under 92% or central cyanosis, peak flow under 33% predicted, altered consciousness, accessory muscle use. Treat the cause or use sequential treatment trials; refer to a respiratory physician if no response or the diagnosis is uncertain.", source: "nice-cks-cough", locator: "Summary", review: "unreviewed" },
    { id: "RSP-CGH-020", text: "Exhaled nitric oxide; sputum culture and acid-fast bacilli; CT chest; bronchoscopy; urgent chest X-ray and suspected lung cancer pathway for red flags; self-care advice for viral cough; TB isolation and notification. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
