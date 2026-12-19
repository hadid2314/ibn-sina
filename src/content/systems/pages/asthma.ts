import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Asthma in adults and young people: mechanism, diagnosis, long-term treatment and the acute attack.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; the diagnostic sequence, inhaler
 * pathway and acute severity thresholds are not yet checked against current UK guidance, which has changed recently.
 */
export const asthma: TopicPage = {
  slug: "asthma",
  vignette: {
    text:
      "A 22-year-old student has had three months of a dry cough that wakes her in the early hours, and a tight, whistling chest when she runs in cold air. She had eczema as a child and gets hay fever each summer. Symptoms were worse after she moved in with a friend who has a cat. Today she feels well and her chest is clear. Her peak flow diary shows morning readings well below her evening readings on most days.",
    question: "Her chest is clear today. How can the airways be the problem?",
    reveal:
      "Asthma. Her airways are chronically inflamed and over-sensitive, so they narrow in response to triggers such as allergens, cold air and exercise, and open again between episodes. That variability, worse at night and in the early morning, is the hallmark, and a normal examination between episodes does not exclude it. The diagnosis needs an objective test, and treatment centres on an inhaled corticosteroid to control the inflammation rather than a reliever alone.",
  },
  summary: {
    beginner:
      "In asthma the breathing tubes are inflamed and twitchy. Triggers such as pollen, pets, colds, cold air or exercise make them tighten, swell and fill with sticky mucus, causing wheeze, cough, a tight chest and breathlessness. The narrowing comes and goes. Preventer inhalers containing a steroid calm the inflammation; reliever medicine opens the tubes quickly. A bad attack is an emergency.",
    student:
      "Asthma is chronic airway inflammation with bronchial hyper-responsiveness and variable, reversible airflow obstruction. Symptoms (wheeze, cough, chest tightness, breathlessness) vary over time, are worse at night and early morning and follow triggers. Diagnosis combines a suggestive history with an objective test: raised blood eosinophils or fractional exhaled nitric oxide (FeNO), bronchodilator reversibility on spirometry, peak expiratory flow (PEF) variability, or a bronchial challenge test. Long-term treatment is built on inhaled corticosteroid (ICS): current UK teaching starts adults on a combined low-dose ICS and formoterol inhaler used as needed, stepping up to maintenance and reliever therapy (MART) with the same inhaler; a short-acting beta-2 agonist (SABA) should not be prescribed alone. Acute attacks are graded by PEF and clinical features as moderate, severe or life-threatening and treated with oxygen, nebulised salbutamol and ipratropium, corticosteroid and, if severe, intravenous magnesium sulfate.",
    advanced:
      "Asthma is a syndrome with several underlying patterns. The allergic, eosinophilic (type 2) pattern responds well to corticosteroid and to biologic drugs aimed at immunoglobulin E (IgE), interleukin-5 or interleukin-4 and 13 signalling; asthma without type 2 inflammation, including neutrophilic and obesity-associated disease, responds less well. Long-standing disease can produce fixed obstruction through remodelling, blurring the line with chronic obstructive pulmonary disease (COPD), and tests of variability are frequently normal when the person is well.",
  },
  normal: {
    beginner: "Air travels down branching tubes to the air sacs. Rings of muscle in the tube walls are normally relaxed, so the tubes stay wide open.",
    student:
      "Airway calibre depends on bronchial smooth muscle tone (parasympathetic constriction through muscarinic receptors; relaxation through beta-2 receptors), wall thickness and secretions. Resistance varies with the fourth power of the radius, so small changes in calibre have large effects on flow.",
    advanced: "Airway calibre has a normal circadian rhythm with a trough in the early morning; in asthma the amplitude of this variation is exaggerated.",
  },
  keyPoints: [
    "Variable symptoms, worse at night and early morning, with triggers and often atopy.",
    "Confirm with an objective test; a normal examination or spirometry when well does not exclude asthma.",
    "Inhaled corticosteroid is the basis of treatment; do not treat with a SABA alone.",
    "Before stepping up: check inhaler technique, adherence and triggers.",
    "Severe attack: PEF 33 to 50% of best or predicted, cannot complete sentences, respiratory rate 25 or more, heart rate 110 or more.",
    "Life-threatening: PEF below 33%, oxygen saturation below 92%, silent chest, cyanosis, exhaustion, confusion, or a normal or rising PaCO2.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Atopy plus allergen, virus, cold air or exercise",
      why: {
        beginner: "Some people inherit a tendency to allergy. Pollen, dust mites, pets, colds, cold air, smoke and exercise can then set the airways off.",
        student: "Genetic predisposition and early-life exposures lead to sensitisation. Triggers include aeroallergens, viral infection, exercise, cold air, smoke, occupational agents, and drugs such as beta-blockers and non-steroidal anti-inflammatory drugs (NSAIDs).",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Type 2 airway inflammation",
      from: [{ id: "trigger", verb: "drives", type: "causes" }],
      why: {
        beginner: "The immune system treats harmless things as a threat. Allergy cells collect in the airway walls and keep them inflamed.",
        student: "T helper 2 cells release interleukins 4, 5 and 13; B cells make IgE, which arms mast cells; eosinophils are recruited. Allergen cross-links IgE and mast cells release histamine, leukotrienes and prostaglandins.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Bronchial hyper-responsiveness",
      from: [{ id: "inflammation", verb: "makes the airways twitchy:", type: "causes" }],
      why: {
        beginner: "Inflamed airways overreact to things that would not bother other people.",
        student: "Inflamed airways constrict excessively to stimuli; this is what bronchial challenge testing measures.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "narrowing",
      kind: "process",
      label: "Bronchoconstriction, oedema and mucus plugging",
      from: [
        { id: "hyper", verb: "on exposure produces", type: "causes" },
        { id: "inflammation", verb: "adds swelling and mucus to", type: "worsens" },
      ],
      predict: "Three things narrow the airway. Which one does a reliever inhaler reverse, and which does it not?",
      why: {
        beginner: "The muscle tightens, the lining swells and thick mucus blocks the tubes. Relievers relax the muscle; only steroids settle the swelling and mucus.",
        student: "An early response within minutes (smooth muscle contraction) is followed by a late response hours later (inflammatory oedema and mucus). Beta-2 agonists reverse the first; corticosteroids address the second.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Episodic wheeze, cough, tightness and breathlessness",
      from: [{ id: "narrowing", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Air squeezing through narrow tubes whistles, and the chest feels tight. It comes and goes, and is often worse at night.",
        student: "Expiratory polyphonic wheeze from many airways of differing calibre; diurnal variation with nocturnal and early morning symptoms.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Variable obstruction; raised FeNO or eosinophils",
      from: [
        { id: "narrowing", verb: "is measured as", type: "reveals" },
        { id: "inflammation", verb: "is detected by", type: "reveals" },
      ],
      why: {
        beginner: "Blowing tests show narrowing that improves with a reliever or varies from day to day. Breath and blood tests can show the allergic inflammation.",
        student: "Reduced FEV1/FVC that improves after bronchodilator (classically by 12% and 200 ml or more), PEF variability over two weeks, raised FeNO or blood eosinophils.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "trapping",
      kind: "process",
      label: "Air trapping and V/Q mismatch in an attack",
      from: [{ id: "narrowing", verb: "when severe causes", type: "causes" }],
      why: {
        beginner: "In a bad attack air gets in but cannot get out, so the chest over-inflates and breathing becomes exhausting. Oxygen levels fall.",
        student: "Expiratory flow limitation causes dynamic hyperinflation and a high work of breathing; ventilation-perfusion mismatch causes hypoxaemia. Hyperventilation at first lowers PaCO2.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Exhaustion and respiratory failure",
      from: [{ id: "trapping", verb: "if not reversed leads to", type: "risk" }],
      why: {
        beginner: "When the breathing muscles tire, the person can no longer move enough air. The chest goes quiet. This is life-threatening.",
        student: "A normal or rising PaCO2 in an acute attack means ventilation is failing. Silent chest, cyanosis, bradycardia, hypotension and confusion precede arrest. Pneumothorax may complicate hyperinflation.",
      },
      claims: ["RESP-ASTH-010"],
    },
    {
      id: "remodelling",
      kind: "complication",
      label: "Airway remodelling and fixed obstruction",
      from: [{ id: "inflammation", verb: "over years causes", type: "risk" }],
      why: {
        beginner: "Years of poorly controlled inflammation can thicken the airway walls permanently.",
        student: "Smooth muscle hypertrophy, subepithelial fibrosis and goblet cell hyperplasia give obstruction that no longer fully reverses.",
      },
      claims: ["RESP-ASTH-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["House dust mite, pollen, pets", "Viral infection", "Exercise and cold air", "Smoke and pollution", "Occupational agents", "Beta-blockers and NSAIDs"] },
    { label: "Atopic links", items: ["Eczema", "Allergic rhinitis", "Food allergy", "Family history"] },
    { label: "Objective tests", items: ["Blood eosinophils", "FeNO", "Spirometry with reversibility", "Peak flow diary", "Bronchial challenge"] },
    { label: "Long-term treatment", items: ["ICS and formoterol as needed", "MART", "Leukotriene receptor antagonist", "Long-acting muscarinic antagonist", "Biologics in severe asthma"] },
    { label: "Acute attack", items: ["Oxygen", "Nebulised salbutamol", "Nebulised ipratropium", "Prednisolone or hydrocortisone", "Intravenous magnesium sulfate", "Intensive care"] },
    { label: "Every review", items: ["Inhaler technique", "Adherence", "Personalised action plan", "Smoking", "Occupation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Wheeze, chest tightness and breathlessness that come and go", node: "symptoms", presents: ["wheeze", "breathlessness"] },
      { text: "Cough, often dry, worse at night and in the early morning", node: "symptoms", presents: ["cough"] },
      { text: "Symptoms after exercise, cold air, allergen exposure, or aspirin, NSAIDs or beta-blockers", node: "trigger" },
      { text: "Personal or family history of eczema, hay fever or allergy", node: "trigger", presents: ["allergy-allergic-reaction"] },
      { text: "Symptoms that improve away from work suggest occupational asthma", node: "trigger" },
    ],
    signs: [
      { text: "Often normal between episodes", node: "hyper" },
      { text: "Expiratory polyphonic wheeze and prolonged expiration", node: "narrowing" },
      { text: "Severe attack: cannot complete sentences, respiratory rate 25 or more, heart rate 110 or more", node: "trapping", presents: ["deteriorating-patient"] },
      { text: "Life-threatening attack: silent chest, cyanosis, poor respiratory effort, exhaustion, confusion, hypotension, arrhythmia", node: "failure", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Obstructive spirometry with bronchodilator reversibility; may be normal when well", node: "tests" },
      { text: "Variable peak flow readings over two weeks", node: "tests" },
      { text: "Raised FeNO or blood eosinophil count", node: "tests" },
      { text: "In an attack: PaCO2 low at first; normal or raised is life-threatening", node: "failure" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Structured history, then blood eosinophil count or FeNO",
        shows: {
          beginner: "The story of symptoms that come and go is the main clue. A blood or breath test can show allergic inflammation in the airways.",
          student: "Adults: diagnose if eosinophils are above the laboratory range or FeNO is 50 ppb or more (children 5 to 16: FeNO 35 ppb or more). Never confirm asthma without a suggestive history and a supporting objective test.",
        },
        node: "tests",
        claims: ["RESP-ASTH-001"],
      },
      { test: "In an acute attack: PEF as a percentage of best or predicted, oxygen saturation, and arterial blood gas if saturation is below 92% or there are life-threatening features", shows: "Grades severity; a normal or raised PaCO2 signals impending respiratory failure.", node: "failure", claims: ["RESP-ASTH-020"] },
    ],
    confirmatory: [
      { test: "Spirometry with bronchodilator reversibility", shows: "Next if eosinophils and FeNO do not confirm it: asthma if FEV1 rises by 12% or more and 200 mL or more (or 10% or more of predicted).", node: "tests", claims: ["RESP-ASTH-001"] },
      { test: "Peak flow diary, twice daily for two weeks", shows: "Used if spirometry is unavailable or delayed: asthma if variability (amplitude percentage mean) is 20% or more.", node: "tests", claims: ["RESP-ASTH-001"] },
    ],
    definitive: [
      { test: "Bronchial challenge test when other tests are inconclusive", shows: "Demonstrates hyper-responsiveness; a negative test makes asthma unlikely.", node: "hyper", claims: ["RESP-ASTH-001"] },
      { test: "Chest X-ray in an acute attack only if pneumothorax, consolidation or life-threatening asthma is suspected, or the response to treatment is poor", shows: "Complications and alternative diagnoses.", node: "trapping", claims: ["RESP-ASTH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute attack: oxygen to keep saturation at 94 to 98%, and high-dose salbutamol by spacer or oxygen-driven nebuliser, repeated or continuous if the response is poor", claims: ["RESP-ASTH-020"] },
      { action: "Corticosteroid early in every attack: oral prednisolone, or intravenous hydrocortisone if unable to swallow, continued for at least five days", claims: ["RESP-ASTH-020"] },
      { action: "Add nebulised ipratropium in severe or life-threatening attacks or when the response to salbutamol is poor", claims: ["RESP-ASTH-020"] },
    ],
    firstLine: [
      { action: "Newly diagnosed, aged 12 and over: a combined low-dose ICS and formoterol inhaler used as needed for symptoms; do not prescribe a SABA without an ICS", claims: ["RESP-ASTH-001"] },
      { action: "Education, inhaler technique, a written personalised asthma action plan, trigger avoidance, stopping smoking, vaccination and regular review", claims: ["RESP-ASTH-020"] },
    ],
    definitive: [
      { action: "If uncontrolled: low-dose MART (the same ICS and formoterol inhaler taken regularly and for relief), then moderate-dose MART", claims: ["RESP-ASTH-001"] },
      { action: "If uncontrolled on moderate-dose MART despite good adherence: check FeNO and eosinophils and refer to an asthma specialist if either is raised; if neither is, trial a leukotriene receptor antagonist or a long-acting muscarinic antagonist for 8 to 12 weeks, then the other; refer if still uncontrolled", claims: ["RESP-ASTH-001"] },
    ],
    escalation: [
      { action: "Acute attack not responding or life-threatening: senior and intensive care review, a single dose of intravenous magnesium sulfate, and preparation for intubation and ventilation", claims: ["RESP-ASTH-020"] },
      { action: "Severe asthma despite optimised inhaled treatment: specialist assessment for biologic therapy; suspected occupational asthma also needs specialist referral", claims: ["RESP-ASTH-020"] },
      { action: "After any attack: review within days, check technique and the action plan, and address the cause of the attack", claims: ["RESP-ASTH-020"] },
    ],
  },
  reasoning: [
    { answer: "Relaxed smooth muscle and a thin, uninflamed wall keep the airways wide and resistance low." },
    { answer: "Chronic, usually allergic, inflammation makes the airways hyper-responsive." },
    { answer: "Triggers cause smooth muscle constriction, oedema and mucus plugging, giving variable airflow obstruction; severe attacks trap air and exhaust the patient." },
    { answer: "Episodic wheeze, cough, tightness and breathlessness, worse at night, with triggers and atopy." },
    { answer: "COPD, heart failure, inducible laryngeal obstruction, bronchiectasis, foreign body or tumour, reflux, medicine-induced cough." },
    { answer: "Silent chest, cyanosis, exhaustion, confusion, oxygen saturation below 92%, PEF below 33%, or a normal or rising PaCO2." },
    { answer: "Control inflammation with inhaled corticosteroid, relieve constriction with a fast-acting bronchodilator, and treat attacks early with systemic corticosteroid." },
    { answer: "Poor technique or adherence, ongoing exposure, occupational cause, fixed obstruction, or failure of the tests to support asthma." },
  ],
  twist: {
    change: "During an attack the same student becomes quiet and drowsy. Her wheeze disappears and an arterial blood gas shows a PaCO2 in the normal range.",
    consequence: "This is not improvement. A silent chest and a 'normal' PaCO2 in a breathless asthmatic mean she is tiring and air is barely moving: life-threatening asthma needing immediate senior and intensive care help.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a normal PaCO2 is an alarming finding in an acute asthma attack.",
      prompt: "What should PaCO2 be in someone who is breathing fast?",
      keyPoints: ["Hypoxaemia and distress drive hyperventilation", "PaCO2 is expected to be low", "Air trapping raises the work of breathing", "A normal value means alveolar ventilation is falling", "Rising PaCO2 is near-fatal"],
      model: "In an attack the patient hyperventilates, so PaCO2 should be low. Airflow obstruction and hyperinflation make breathing hard work. When the muscles tire, alveolar ventilation falls and PaCO2 climbs back through the normal range on its way up. A normal value therefore signals exhaustion and impending respiratory failure.",
      rule: "Normal PaCO2 in acute asthma is not normal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old with asthma is breathless. She speaks in single words. Respiratory rate 30 per minute, heart rate 124 per minute, oxygen saturation 95% on air, PEF 40% of her best. Wheeze is loud throughout the chest.",
      prompt: "How severe is this attack and why?",
      keyPoints: ["PEF 33 to 50% of best", "Cannot complete sentences", "Respiratory rate 25 or more", "Heart rate 110 or more", "No life-threatening features"],
      model: "Acute severe asthma: PEF between 33 and 50% of best, inability to complete sentences, respiratory rate of 25 or more and heart rate of 110 or more, without any life-threatening feature.",
      answerLabel: "Acute severe asthma",
      rule: "One severe feature is enough to call it severe.",
    },
    q3: {
      kind: "management",
      stem: "A 26-year-old is brought in with an asthma attack. She is drowsy, her chest is almost silent and oxygen saturation is 89% on air. Oxygen, nebulised salbutamol with ipratropium and intravenous hydrocortisone have been started, with little change.",
      lead: "Which is the most appropriate next treatment while intensive care is called?",
      options: [
        { text: "Intravenous magnesium sulfate", why: "Correct. A single dose is given in life-threatening attacks or severe attacks not responding to initial treatment." },
        { text: "Intravenous amoxicillin", why: "Attacks are usually viral or allergic; antibiotics are not routine.", errorType: "knowledge" },
        { text: "Oral montelukast", why: "No role in rescuing an acute attack.", errorType: "application" },
        { text: "Inhaled salmeterol", why: "A slow-onset long-acting drug, not a rescue treatment.", errorType: "mechanism" },
        { text: "Sedation to reduce distress", why: "Depresses ventilation and can precipitate arrest outside a controlled intubation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Life-threatening features are present. After oxygen, bronchodilators and steroid, intravenous magnesium sulfate is the next step, with urgent intensive care review.",
      rule: "Not responding: magnesium and intensive care.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 19-year-old has newly confirmed asthma with symptoms a few times a week. She has had no treatment.",
      lead: "Which is the most appropriate initial prescription?",
      options: [
        { text: "A combined low-dose inhaled corticosteroid and formoterol inhaler, used as needed", why: "Correct. Gives anti-inflammatory treatment with every relief dose." },
        { text: "A salbutamol inhaler alone, used as needed", why: "Leaves the inflammation untreated and is associated with worse outcomes.", errorType: "mechanism" },
        { text: "A salmeterol inhaler alone", why: "A long-acting beta-2 agonist must never be used without an inhaled corticosteroid in asthma.", errorType: "knowledge" },
        { text: "Oral prednisolone daily", why: "Systemic steroid is for attacks, not initial maintenance.", errorType: "sequencing" },
        { text: "Oral theophylline", why: "Not an initial treatment; narrow therapeutic range.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Asthma is an inflammatory disease, so every treatment plan includes inhaled corticosteroid from the start.",
      rule: "No reliever without a preventer.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 55-year-old has breathlessness and wheeze. Which feature most favours asthma over COPD?",
      lead: "Choose one.",
      options: [
        { text: "Marked day-to-day variability with night-time waking", why: "Correct. Variability is the hallmark of asthma." },
        { text: "A 40 pack-year smoking history", why: "Points to COPD.", errorType: "discrimination" },
        { text: "Daily sputum production for years", why: "Typical of chronic bronchitis.", errorType: "discrimination" },
        { text: "Steadily progressive exertional breathlessness", why: "Persistent and progressive symptoms suggest COPD.", errorType: "discrimination" },
        { text: "Obstruction that persists after a bronchodilator", why: "Fixed obstruction defines COPD.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Asthma varies; COPD persists and progresses. Some people have features of both.",
      rule: "Asthma varies, COPD persists.",
    },
  },
  levels: {
    "Atopy plus allergen, virus, cold air or exercise": { beginner: "An allergic tendency meets a trigger" },
    "Type 2 airway inflammation": { beginner: "Allergy cells inflame the airways" },
    "Bronchial hyper-responsiveness": { beginner: "The airways become twitchy" },
    "Bronchoconstriction, oedema and mucus plugging": { beginner: "Tubes tighten, swell and clog" },
    "Episodic wheeze, cough, tightness and breathlessness": { beginner: "Wheeze, cough and a tight chest that come and go" },
    "Variable obstruction; raised FeNO or eosinophils": { beginner: "Blowing tests vary; allergy markers are up" },
    "Air trapping and V/Q mismatch in an attack": { beginner: "In an attack, air gets stuck and oxygen falls" },
    "Exhaustion and respiratory failure": { beginner: "The person tires and breathing fails" },
    "Airway remodelling and fixed obstruction": { beginner: "Over years the walls can thicken for good" },
  },
  enquiry: {
    opening: "Asthma symptoms keep a clock: they are worst in the small hours, when the person is lying still in a familiar bedroom.",
    questions: [
      {
        question: "Why is asthma worse at night and in the early morning?",
        status: "emerging",
        answer: {
          beginner: "The body's natural rhythm narrows the airways slightly in the early hours in everyone. In asthma that dip is much bigger. Bedroom allergens and lying flat may add to it.",
          student: "Airway calibre follows a circadian rhythm. Overnight, circulating cortisol and adrenaline are at their lowest and vagal tone is higher, so inflammation and bronchoconstriction are least opposed. Exposure to house dust mite in bedding, reflux and cooling of the airways may contribute.",
          advanced: "The relative weight of each factor is uncertain. Night-time worsening persists in studies that control posture, sleep and environment, which points to an intrinsic clock effect, and clock genes are expressed in airway cells; how this should change treatment timing is not established.",
        },
        discriminate: "Keeping people awake in constant conditions across the night separates the effect of the body clock from the effects of sleep, posture and bedding.",
        limits: "Laboratory protocols involve small numbers of volunteers and may not reflect everyday asthma.",
        claims: ["RESP-ASTH-010"],
      },
    ],
  },
  sources: [S.ng245, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-ASTH-010", text: "Control of airway calibre, atopy and triggers, type 2 inflammation with IgE, mast cells and eosinophils, bronchial hyper-responsiveness, early and late responses, variable airflow obstruction and the tests that show it, air trapping and gas exchange in acute attacks including the meaning of a normal PaCO2, airway remodelling, clinical features and differential diagnosis, non-type 2 asthma, and circadian variation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-ASTH-001", text: "Do not confirm asthma without a suggestive history and a supporting objective test. Adults: diagnose if eosinophil count is above the reference range or FeNO is 50 ppb or more; if not, bronchodilator reversibility (FEV1 rise of 12% or more and 200 mL or more, or 10% or more of predicted); if spirometry unavailable, PEF twice daily for 2 weeks with variability 20% or more; if still unconfirmed, refer for bronchial challenge. Children 5 to 16: FeNO 35 ppb or more first. Do not prescribe a SABA without an ICS at any age. Age 12 and over, newly diagnosed: offer as-needed low-dose ICS/formoterol (AIR); if uncontrolled, low-dose then moderate-dose MART; then check FeNO and eosinophils (refer if raised) or trial an LTRA or LAMA for 8 to 12 weeks; refer if uncontrolled after both. Review 8 to 12 weeks after any change. Offer a self-management programme with a personalised action plan.", source: "nice-ng245", locator: "Recommendations 1.1.2, 1.2.1 to 1.2.5, 1.6.3, 1.6.4, 1.7.1 to 1.7.6, 1.14.1", review: "unreviewed" },
    { id: "RESP-ASTH-020", text: "Grading of acute attacks by PEF, observations and blood gas; acute treatment with oxygen to 94 to 98%, salbutamol, ipratropium, systemic corticosteroid for at least five days and intravenous magnesium sulfate, with intensive care referral; long-term treatment starting with as-needed low-dose ICS and formoterol, stepping up through MART to add-on therapy and specialist referral; no SABA without ICS; education, action plans, inhaler technique and review after attacks; biologics for severe asthma. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
