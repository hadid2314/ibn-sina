import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Anaphylaxis (presentation): recognising a sudden, severe systemic hypersensitivity reaction by its airway,
 * breathing and circulation problems, telling it from mimics, and the first-minutes treatment with intramuscular
 * adrenaline. Teaching draft, not clinically reviewed. Investigation and management points, including the
 * adrenaline doses, come from general UK teaching and have not yet been checked against UK guidance.
 */
export const anaphylaxisPresentation: TopicPage = {
  slug: "anaphylaxis-presentation",
  vignette: {
    text:
      "A 16-year-old boy collapses at a friend's party shortly after eating a cereal bar. He is wheezy, his lips and eyelids are swelling, he has a blotchy red rash on his chest and he says his throat feels tight. His pulse is 130 per minute, blood pressure 78/40 mmHg and oxygen saturation 89% on air.",
    question: "What is happening, and what is the single most important first treatment?",
    reveal:
      "This is anaphylaxis, probably to nut in the cereal bar: a sudden systemic IgE-mediated reaction with airway (throat tightness, lip swelling), breathing (wheeze, low saturation) and circulation (hypotension, tachycardia) problems, plus skin changes. Call for help and give intramuscular adrenaline into the anterolateral thigh immediately, lie him flat with legs raised (or sitting if that eases breathing), give high-flow oxygen and intravenous fluid, and repeat adrenaline after about 5 minutes if he is not improving. Antihistamines and steroids do not treat the life-threatening problems.",
  },
  summary: {
    beginner:
      "Anaphylaxis is a severe allergic reaction that comes on fast and can kill. The throat can swell, breathing can tighten like asthma, and blood pressure can drop so the person collapses. There is often, but not always, a rash or swelling of the skin. The treatment is an injection of adrenaline into the thigh muscle straight away, then calling for help and giving more if needed.",
    student:
      "Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction. Recognise it when there is sudden onset and rapid progression, life-threatening airway (swelling, hoarseness, stridor), breathing (wheeze, breathlessness, hypoxia) or circulation (hypotension, collapse, arrhythmia) problems, usually with skin or mucosal changes (urticaria, flushing, angioedema), which may be absent. Common triggers are foods, drugs (antibiotics, neuromuscular blockers, NSAIDs (non-steroidal anti-inflammatory drugs)) and insect venom. Treatment is intramuscular (IM) adrenaline, repeated after 5 minutes if needed, with high-flow oxygen, positioning and intravenous fluid; refractory anaphylaxis needs an adrenaline infusion under critical care. Take timed mast cell tryptase, observe for a biphasic reaction, refer every case to an allergy service and provide adrenaline auto-injectors with training.",
    advanced:
      "Mast cell mediators cause vasodilatation and capillary leak that can shift a large fraction of plasma volume out of the circulation within minutes, so shock can precede any rash. Adrenaline works on all three problems: alpha-1 vasoconstriction and reduced leak, beta-1 inotropy, beta-2 bronchodilatation and inhibition of further mediator release. Beta-blockade blunts the response (glucagon is a specialist option). Deaths cluster in those kept upright, those with asthma and those given adrenaline late.",
  },
  normal: {
    beginner: "Mast cells in the skin, gut and airway hold chemicals like histamine to fight local invaders; normally they release only a little, in one place.",
    student:
      "Mast cells and basophils store histamine and tryptase and make leukotrienes and prostaglandins. Local release causes useful local inflammation. Blood pressure depends on vascular tone and circulating volume, both of which these mediators can disturb.",
    advanced: "The same mediators acting systemically overwhelm compensatory reflexes because they act on every vascular bed and on the endothelial barrier at once.",
  },
  keyPoints: [
    "Sudden airway, breathing or circulation problem after a likely trigger: anaphylaxis.",
    "First treatment: intramuscular adrenaline into the anterolateral thigh, repeated after 5 minutes if no improvement.",
    "Skin changes are usual but can be absent, especially when collapse is the main feature.",
    "Never sit up or stand a hypotensive patient: lie flat with legs raised.",
    "Every case: timed tryptase, observation, allergy referral, two adrenaline auto-injectors and training.",
  ],
  mechanism: [
    {
      id: "mast",
      kind: "trigger",
      label: "Mast cells hold mediators for local defence",
      why: {
        beginner: "Alarm cells in the body's linings carry histamine for small, local fights.",
        student: "Mast cells and basophils store histamine and tryptase and can quickly make leukotrienes and prostaglandins; release is normally local and limited.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "release",
      kind: "process",
      label: "Trigger cross-links IgE: sudden systemic mediator release",
      from: [{ id: "mast", verb: "after sensitisation undergo", type: "causes" }],
      why: {
        beginner: "Someone already allergic meets the trigger again and alarm cells all over the body burst at once.",
        student: "Allergen cross-links IgE on mast cells and basophils throughout the body (foods, venom, antibiotics, neuromuscular blockers). Some drugs (NSAIDs, contrast) cause similar release without IgE. Onset is within minutes of injected triggers and somewhat later after foods.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "airway",
      kind: "process",
      label: "Airway: oedema of tongue, pharynx and larynx",
      from: [{ id: "release", verb: "makes upper airway tissue leak, causing", type: "causes" }],
      why: {
        beginner: "The throat and tongue swell and can block breathing.",
        student: "Increased vascular permeability causes angioedema of the tongue, pharynx and larynx: throat tightness, difficulty swallowing, hoarse voice, then stridor.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "breathing",
      kind: "process",
      label: "Breathing: bronchospasm and mucus",
      from: [{ id: "release", verb: "contracts airway smooth muscle, causing", type: "causes" }],
      why: {
        beginner: "The small airways tighten as in asthma, so breathing becomes wheezy and hard.",
        student: "Histamine and leukotrienes cause bronchospasm, mucosal oedema and mucus: wheeze, breathlessness, tiring and hypoxia. Underlying asthma raises the risk of a fatal reaction.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "circulation",
      kind: "process",
      label: "Circulation: vasodilatation and capillary leak (distributive shock)",
      from: [{ id: "release", verb: "dilates and leaks blood vessels, causing", type: "causes" }],
      predict: "Why might the patient collapse and die if they are made to stand up?",
      why: {
        beginner: "Blood vessels widen and leak fluid, so blood pressure falls and the heart has too little blood to pump.",
        student: "Vasodilatation and loss of plasma into the tissues reduce venous return and systemic vascular resistance; the heart can empty, especially when the patient is upright ('empty ventricle'). Tachycardia is usual; mediators may also cause myocardial depression and arrhythmia.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "skin",
      kind: "symptom",
      label: "Flushing, urticaria and angioedema of skin and mucosa",
      from: [{ id: "release", verb: "in the skin usually causes", type: "causes" }],
      why: {
        beginner: "Most people get an itchy blotchy rash or swelling, but in some it is missing or appears late.",
        student: "Skin and mucosal changes occur in most cases and help recognition, but are absent in a minority and may be hidden in shock. Gut symptoms (cramp, vomiting, diarrhoea) also occur, especially with food and venom.",
      },
      claims: ["GMP-ANA-010"],
    },
    {
      id: "abc",
      kind: "sign",
      label: "Stridor or hoarseness, wheeze with hypoxia, hypotension or collapse",
      from: [
        { id: "airway", verb: "shows as", type: "reveals" },
        { id: "breathing", verb: "shows as", type: "reveals" },
        { id: "circulation", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "A noisy or hoarse voice, wheeze with low oxygen, or a low blood pressure tell you it is anaphylaxis.",
        student: "Any life-threatening airway, breathing or circulation feature, of sudden onset after a likely trigger, defines anaphylaxis and is the threshold for adrenaline. Anxiety and a 'sense of impending doom' are common.",
      },
      claims: ["GMP-ANA-010", "GMP-ANA-020"],
    },
    {
      id: "tryptase",
      kind: "lab",
      label: "Raised mast cell tryptase in timed samples",
      from: [{ id: "release", verb: "can be confirmed by", type: "reveals" }],
      why: {
        beginner: "A blood test taken after treatment starts shows that alarm cells burst; it never delays treatment.",
        student: "Tryptase rises after systemic mast cell degranulation and falls over the following hours; timed samples compared with a later baseline support the diagnosis. A normal value does not exclude anaphylaxis, especially with food triggers.",
      },
      claims: ["GMP-ANA-010", "GMP-ANA-020"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Airway obstruction, hypoxic or shock cardiac arrest; biphasic reaction",
      from: [{ id: "abc", verb: "untreated or refractory leads to", type: "risk" }],
      why: {
        beginner: "Without fast treatment the airway can close or the heart can stop; symptoms can also come back hours later.",
        student: "Death results from asphyxia, bronchospasm-related hypoxia or circulatory collapse, often within an hour of exposure. A biphasic reaction (recurrence without re-exposure) happens in a minority, which is why patients are observed before discharge.",
      },
      claims: ["GMP-ANA-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Food: peanut, tree nut, milk, egg, fish, shellfish", "Drugs: antibiotics, neuromuscular blockers, NSAIDs, contrast", "Insect venom: wasp, bee", "Latex", "Idiopathic"] },
    { label: "ABC problems", items: ["Airway: throat swelling, hoarseness, stridor", "Breathing: wheeze, breathlessness, hypoxia", "Circulation: hypotension, collapse, arrhythmia"] },
    { label: "Mimics", items: ["Acute severe asthma", "Vasovagal faint", "Panic attack", "ACE inhibitor angioedema", "Septic shock", "Skin-only allergic reaction"] },
    { label: "Red flags", items: ["Stridor or hoarse voice", "Silent chest or tiring", "Hypotension or collapse", "Asthma history", "Beta-blocker use", "Needed two adrenaline doses"] },
    { label: "Key steps", items: ["IM adrenaline anterolateral thigh", "Repeat after 5 minutes", "High-flow oxygen", "IV fluid bolus", "Timed tryptase", "Allergy referral and auto-injectors"] },
  ],
  presentation: {
    symptoms: [
      { text: "Throat tightness, difficulty swallowing, hoarse voice", node: "airway", presents: ["stridor", "hoarseness-and-voice-change"] },
      { text: "Sudden breathlessness and wheeze", node: "breathing", presents: ["wheeze", "breathlessness"] },
      { text: "Feeling faint, collapse, sense of impending doom", node: "circulation", presents: ["shock-presentation", "blackouts-and-faints"] },
      { text: "Itch, flushing, lip or eyelid swelling, abdominal cramp or vomiting", node: "skin", presents: ["allergy-allergic-reaction", "facial-periorbital-swelling", "vomiting"] },
    ],
    signs: [
      { text: "Stridor, drooling, swelling of tongue or uvula", node: "airway" },
      { text: "Wheeze, rising respiratory rate, falling oxygen saturation, cyanosis", node: "abc", presents: ["cyanosis"] },
      { text: "Hypotension, tachycardia, pale clammy skin, reduced consciousness", node: "abc", presents: ["low-blood-pressure", "decreased-loss-of-consciousness"], claims: ["GMP-ANA-020"] },
      { text: "Urticaria, erythema or angioedema (may be absent)", node: "skin" },
      { text: "Cardiac arrest", node: "arrest", presents: ["cardiorespiratory-arrest"] },
    ],
    labs: [
      { text: "Raised mast cell tryptase compared with baseline", node: "tryptase", claims: ["GMP-ANA-002"] },
      { text: "Arterial blood gas: hypoxaemia, lactate rise in shock", node: "circulation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis by ABCDE assessment; do not wait for any test before giving adrenaline",
        shows: {
          beginner: "The diagnosis is made by looking and listening; tests come afterwards.",
          student: "Sudden onset, an ABC problem and usually skin changes after a likely trigger. Attach monitoring: pulse oximetry, blood pressure and ECG.",
        },
        node: "abc",
        claims: ["GMP-ANA-020"],
      },
      { test: "Timed mast cell tryptase: as soon as possible after treatment starts, again ideally 1 to 2 hours (no later than 4 hours) after onset, and a baseline at follow-up", shows: "A rise above baseline supports anaphylaxis and helps the allergy clinic later.", node: "tryptase", claims: ["GMP-ANA-002"] },
    ],
    confirmatory: [
      { test: "Careful record of the exposure, timing, treatment given and response", shows: "Identifies the likely trigger and severity for the allergy specialist.", node: "release", claims: ["GMP-ANA-020"] },
      { test: "Blood gas and ECG in severe reactions", shows: "Hypoxaemia, lactate from hypoperfusion, arrhythmia or ischaemia.", node: "circulation", claims: ["GMP-ANA-020"] },
    ],
    definitive: [
      { test: "Specialist allergy assessment after the event: skin prick, specific IgE, component testing, or supervised challenge", shows: "Confirms the trigger so it can be avoided, and guides auto-injector and venom immunotherapy decisions.", node: "release", claims: ["GMP-ANA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help, remove the trigger if possible (stop infusion), and lie the patient flat (legs raised or not); sitting may make breathing easier; on the left side if pregnant; never stand them", claims: ["GMP-ANA-001"] },
      { action: "Intramuscular adrenaline into the anterolateral thigh: adult and child over 12 years 500 micrograms (0.5 mL of 1 mg/mL); child 6 to 12 years 300 micrograms; child 6 months to 6 years 150 micrograms; under 6 months 100 to 150 micrograms", claims: ["GMP-ANA-001"] },
      { action: "Repeat IM adrenaline after 5 minutes if not improving; give high-flow oxygen and an intravenous crystalloid fluid bolus; start CPR if cardiac arrest", claims: ["GMP-ANA-001", "GMP-ANA-020"] },
    ],
    firstLine: [
      { action: "After stabilisation: non-sedating oral antihistamine for skin symptoms; corticosteroids are no longer routine emergency treatment; inhaled bronchodilator for persisting wheeze", claims: ["GMP-ANA-020"] },
      { action: "Observe after resolution because of the risk of a biphasic reaction: from 2 hours (one prompt dose, full response) to at least 6 hours (2 doses) or at least 12 hours (more than 2 doses, severe breathing problems, out-of-hours)", claims: ["GMP-ANA-002"] },
    ],
    definitive: [
      { action: "Before discharge: two adrenaline auto-injectors with training, written emergency plan, avoidance advice and referral to a specialist allergy service", claims: ["GMP-ANA-002"] },
      { action: "Venom immunotherapy is considered by specialists after anaphylaxis to wasp or bee stings", claims: ["GMP-ANA-020"] },
    ],
    escalation: [
      { action: "Refractory anaphylaxis (no improvement after two IM doses): critical care support for an adrenaline infusion and further fluid", claims: ["GMP-ANA-001", "GMP-ANA-020"] },
      { action: "Airway swelling or stridor: immediate senior anaesthetic help for a difficult airway", claims: ["GMP-ANA-020"] },
      { action: "On a beta-blocker and not responding: specialist advice on glucagon", claims: ["GMP-ANA-020"] },
    ],
  },
  reasoning: [
    { answer: "Mast cells hold histamine and other mediators for local defence; normally release is small and local." },
    { answer: "A trigger in a sensitised person (or a direct mast cell activator) causes sudden release throughout the body." },
    { answer: "Upper airway swelling, bronchospasm, vasodilatation and capillary leak threaten airway, breathing and circulation within minutes; untreated, they cause cardiac arrest." },
    { answer: "Sudden onset after a trigger with throat tightness or hoarseness, wheeze, hypotension or collapse, usually with rash, flushing or swelling." },
    { answer: "Most likely: anaphylaxis to food, drug or venom. Mimics: acute severe asthma, vasovagal syncope, panic attack, skin-only allergic reaction, ACE inhibitor angioedema, septic shock." },
    { answer: "Stridor or hoarse voice, silent chest or tiring, hypotension or collapse, failure to respond to adrenaline, asthma or beta-blocker use." },
    { answer: "Adrenaline treats all three ABC problems, so it is given first and repeated; oxygen, position and fluid support it; antihistamines only ease skin symptoms." },
    { answer: "Refractory reaction leads to an adrenaline infusion and critical care; biphasic risk sets observation; the trigger and patient risk set auto-injectors, allergy referral and immunotherapy." },
  ],
  twist: {
    change: "The same boy has a widespread itchy rash and lip tingling after the cereal bar, but normal voice, no wheeze, oxygen saturation 98% and blood pressure 122/70 mmHg.",
    consequence: "This is an allergic reaction without an ABC problem, so it is not anaphylaxis now: give a non-sedating antihistamine and observe closely, with adrenaline ready if airway, breathing or circulation becomes involved.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with anaphylaxis may collapse and arrest if they are sat up or stood up.",
      prompt: "What has happened to venous return and vascular tone?",
      keyPoints: ["Vasodilatation lowers systemic vascular resistance", "Capillary leak loses plasma volume", "Upright posture pools blood in the legs", "Venous return and ventricular filling fall", "Cardiac output collapses (empty ventricle)"],
      model: "Mediators dilate vessels and make capillaries leak, so circulating volume and vascular tone both fall. Standing or sitting adds gravitational pooling in the legs, so venous return drops further and the heart fills too little to maintain output, which can lead to cardiac arrest. Lying flat with legs raised helps restore venous return.",
      rule: "Anaphylactic shock: keep them flat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman receiving intravenous co-amoxiclav develops sudden breathlessness, wheeze and a blood pressure of 75/40 mmHg. She has no rash.",
      prompt: "What is the most likely diagnosis and what do you do first?",
      keyPoints: ["Drug trigger given intravenously", "Sudden onset", "Breathing and circulation problems", "Rash can be absent", "Stop infusion and give IM adrenaline"],
      model: "Anaphylaxis to the antibiotic. Absence of a rash does not exclude it. Stop the infusion, call for help, lie her flat and give IM adrenaline, then high-flow oxygen and an IV fluid bolus, repeating adrenaline after 5 minutes if she does not improve.",
      answerLabel: "Anaphylaxis",
      rule: "No rash does not mean no anaphylaxis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man faints while having blood taken. He is pale and sweaty with a pulse of 45 per minute and blood pressure of 85/50 mmHg. He has no rash, no wheeze and recovers within a minute of lying flat.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Vasovagal syncope", why: "Correct. Bradycardia, pallor, a clear trigger and rapid recovery on lying flat are typical." },
        { text: "Anaphylaxis", why: "Anaphylaxis causes tachycardia, not bradycardia, and does not resolve within a minute without treatment.", errorType: "discrimination" },
        { text: "Septic shock", why: "No infection and instant recovery; septic shock does not resolve on lying flat.", errorType: "discrimination" },
        { text: "Acute severe asthma", why: "No wheeze or breathlessness.", errorType: "reading" },
        { text: "Panic attack", why: "Panic causes tachycardia and paraesthesia, not bradycardic hypotension.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The heart rate and recovery separate them: vasovagal syncope is bradycardic and resolves quickly; anaphylaxis is tachycardic and progresses without adrenaline.",
      rule: "Slow pulse and quick recovery: faint. Fast pulse and progression: think anaphylaxis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 19-year-old was treated with IM adrenaline for wheeze, lip swelling and hypotension after eating a satay dish. She is now stable.",
      lead: "Which investigation helps confirm that this was anaphylaxis?",
      options: [
        { text: "Timed serum mast cell tryptase", why: "Correct. A rise from baseline supports systemic mast cell activation." },
        { text: "Peak expiratory flow", why: "Measures airflow now; it does not confirm the cause.", errorType: "application" },
        { text: "Troponin", why: "For suspected myocardial injury, not for confirming anaphylaxis.", errorType: "knowledge" },
        { text: "Skin prick testing to peanut today", why: "Done weeks later in an allergy clinic, not in the acute phase.", errorType: "sequencing" },
        { text: "Chest X-ray", why: "Shows nothing specific in anaphylaxis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Tryptase taken after treatment begins and compared with a later baseline supports the diagnosis; it never delays treatment.",
      rule: "Treat first, tryptase second.",
    },
    q5: {
      kind: "management",
      stem: "A 60-kg adult develops stridor, wheeze and hypotension within minutes of a wasp sting. You have just called for help.",
      lead: "What is the most appropriate first drug treatment?",
      options: [
        { text: "Adrenaline 500 micrograms intramuscularly into the anterolateral thigh", why: "Correct. IM adrenaline is the first and most important treatment." },
        { text: "Intravenous chlorphenamine", why: "Antihistamines do not treat airway, breathing or circulation failure.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone", why: "Slow-acting and no longer routine in the emergency treatment.", errorType: "sequencing" },
        { text: "Intravenous adrenaline bolus", why: "Outside cardiac arrest an IV bolus risks severe hypertension and arrhythmia; IV adrenaline is given only as a titrated infusion by experienced staff.", errorType: "threshold" },
        { text: "Nebulised salbutamol alone", why: "Treats bronchospasm only and leaves airway and circulation untreated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "IM adrenaline acts on airway oedema, bronchospasm and shock; repeat after 5 minutes if needed.",
      rule: "Anaphylaxis: IM adrenaline before anything else.",
      safetyCritical: true,
    },
  },
  levels: {
    "Mast cells hold mediators for local defence": { beginner: "Alarm cells hold histamine" },
    "Trigger cross-links IgE: sudden systemic mediator release": { beginner: "Alarm cells burst all over the body" },
    "Airway: oedema of tongue, pharynx and larynx": { beginner: "The throat swells" },
    "Breathing: bronchospasm and mucus": { beginner: "Airways tighten" },
    "Circulation: vasodilatation and capillary leak (distributive shock)": { beginner: "Blood pressure falls" },
    "Flushing, urticaria and angioedema of skin and mucosa": { beginner: "Rash and swelling" },
    "Stridor or hoarseness, wheeze with hypoxia, hypotension or collapse": { beginner: "Signs that life is threatened" },
    "Raised mast cell tryptase in timed samples": { beginner: "A blood test confirms it later" },
    "Airway obstruction, hypoxic or shock cardiac arrest; biphasic reaction": { beginner: "The heart can stop" },
  },
  enquiry: {
    opening: "Some people react to a food only when they exercise, drink alcohol or take an anti-inflammatory painkiller on the same day.",
    questions: [
      {
        question: "Why do cofactors such as exercise turn a tolerated food into anaphylaxis?",
        status: "debated",
        answer: {
          beginner: "Nobody is fully sure. Exercise and some medicines may let more of the food into the blood or make alarm cells easier to set off.",
          student: "Proposed mechanisms include increased gut permeability and allergen absorption, redistribution of blood flow, lowered mast cell activation threshold and changes in osmolality. Food-dependent exercise-induced anaphylaxis to wheat is the best-described example.",
          advanced: "Each mechanism has some experimental support, but their relative contributions are unsettled and may differ by allergen and person.",
        },
        discriminate: "Does the reaction threshold fall when absorption is increased without exercise, for example by an NSAID alone?",
        limits: "Challenge studies are small and provocation testing carries risk, so data are limited.",
        claims: ["GMP-ANA-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.ng258, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-ANA-010", text: "Mast cell mediators and systemic release in anaphylaxis; mechanisms of upper airway oedema, bronchospasm, vasodilatation and capillary leak; the empty ventricle and upright posture; skin features and their absence; tryptase kinetics; biphasic reactions; and hypotheses for cofactor-dependent anaphylaxis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-ANA-001", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "GMP-ANA-002", text: "Tryptase: first sample as soon as possible after emergency treatment starts, second ideally 1 to 2 hours (no later than 4 hours) from onset in people 16 and over, considered in under 16s for venom, drug or idiopathic causes; baseline at allergy follow-up. Observation: consider discharge 2 hours after resolution if a single prompt IM dose worked fully and two in-date auto-injectors are held; at least 6 hours if 2 doses were needed or previous biphasic reaction; at least 12 hours if more than 2 doses, severe asthma or severe respiratory compromise, continuing absorption, out-of-hours presentation or poor access to care. Discharge with information, a brand-specific auto-injector demonstration and 2 in-date auto-injectors (unless an easily avoided drug was the cause); referral to a specialist allergy service.", source: "nice-ng258", locator: "Recommendations 1.1.4 to 1.1.10, 1.1.14 to 1.1.16", review: "unreviewed" },
    { id: "GMP-ANA-020", text: "Antihistamines and corticosteroids, inhaled bronchodilators, adrenaline infusion and critical care details for refractory anaphylaxis, airway expertise, glucagon with beta-blockers, specialist allergy testing and venom immunotherapy. Not in the parts of the Resuscitation Council UK algorithm or NICE NG258 that were read; not yet checked.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
