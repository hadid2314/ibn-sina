import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Poisoning: exposure to non-medicinal toxins (gases, toxic alcohols, pesticides, corrosives, household and plant
 * products) by swallowing, breathing or skin contact. Covers recognition by toxidrome and exposure history, the
 * first-hour approach, TOXBASE and poisons advice, antidotes named in general terms, decontamination, public health
 * and safeguarding, and mental health follow-up after deliberate poisoning. Teaching draft, not clinically reviewed.
 * No doses or quantities: check the current UK reference. Management points have not yet been checked against UK guidance.
 */
export const poisoning: TopicPage = {
  slug: "poisoning",
  vignette: {
    text:
      "On a cold January morning a 36-year-old woman brings her two children, aged 4 and 7, to the GP surgery. For several days all three have had headaches, nausea and dizziness that are worse at home and ease when they are out at school and work. Their dog has been lethargic. The family recently moved into an older rented flat with a gas boiler. The woman's heart rate is 104 per minute and her oxygen saturation is 99% on air.",
    question: "What is causing their symptoms, and what should be done first?",
    reveal:
      "Carbon monoxide poisoning from a faulty fuel-burning appliance. Carbon monoxide binds haemoglobin far more avidly than oxygen and impairs oxygen release and cellular respiration, so tissues are hypoxic even though pulse oximetry reads normally (it cannot tell carboxyhaemoglobin from oxyhaemoglobin). Clustering in a household, improvement away from home and an affected pet are the clues. Send all three to the emergency department for high-flow oxygen and co-oximetry carboxyhaemoglobin measurement, with an ECG and neurological assessment. The home must not be re-entered until the appliance is made safe: contact the gas emergency service. Ask about pregnancy, which raises concern for the fetus.",
  },
  summary: {
    beginner:
      "Poisoning means being harmed by a substance that is not a medicine, such as a gas, a chemical, a cleaning product, a plant or a pesticide, by swallowing it, breathing it in or getting it on the skin. Some poisons give a clear pattern of signs; others, like carbon monoxide, cause vague symptoms that are easy to miss. Doctors make the person safe, find out what it was, get advice from the national poisons service, and give a specific antidote if one exists.",
    student:
      "Approach: make the scene and staff safe, decontaminate if needed, assess ABCDE and glucose, then identify the agent from the history (substance, route, amount, time, container) and the toxidrome. Key UK resources are TOXBASE and the National Poisons Information Service (NPIS). Important poisons: carbon monoxide (headache, normal saturations, raised carboxyhaemoglobin), toxic alcohols such as methanol and ethylene glycol (high anion gap metabolic acidosis with a raised osmolar gap), organophosphate insecticides (cholinergic toxidrome), corrosives (burns of mouth and oesophagus) and iron in children. Antidotes in general terms: oxygen for carbon monoxide, an alcohol dehydrogenase blocker for toxic alcohols, atropine and an oxime for organophosphates, desferrioxamine for iron. Check doses in the current UK reference. In children, consider safeguarding; after deliberate poisoning, arrange a psychosocial assessment.",
    advanced:
      "Early toxic alcohol poisoning may show a raised osmolar gap before acidosis, and late presentations the reverse, so a normal value of one does not exclude it. Carboxyhaemoglobin falls with time and oxygen before sampling, so the level correlates poorly with severity; delayed neuropsychological sequelae occur. The role of hyperbaric oxygen is debated. Organophosphate poisoning can be followed by an intermediate syndrome of proximal and respiratory muscle weakness days later.",
  },
  normal: {
    beginner: "Skin, gut lining and lungs keep most harmful substances out, and the liver and kidneys clear the rest.",
    student:
      "Barriers (skin, mucosa) limit absorption; haemoglobin carries oxygen and releases it to tissues; mitochondria use it for oxidative phosphorylation; acetylcholinesterase ends cholinergic signalling; the liver metabolises and the kidneys excrete most xenobiotics.",
    advanced:
      "Many poisons act by hijacking these normal processes: competition at haemoglobin, inhibition of mitochondrial enzymes, irreversible enzyme inhibition, or metabolism of a relatively harmless parent compound to a toxic product (lethal synthesis).",
  },
  keyPoints: [
    "Safety first: protect staff, remove the person from the source, decontaminate skin and eyes.",
    "Carbon monoxide: vague symptoms, normal pulse oximetry; measure carboxyhaemoglobin and give high-flow oxygen.",
    "High anion gap acidosis with a raised osmolar gap: think methanol or ethylene glycol.",
    "Salivation, sweating, small pupils, slow heart and bronchorrhoea: cholinergic (organophosphate) toxidrome.",
    "Use TOXBASE or the National Poisons Information Service; consider safeguarding, public health and mental health follow-up.",
  ],
  mechanism: [
    {
      id: "expose",
      kind: "trigger",
      label: "Exposure to a toxin by swallowing, breathing or skin contact",
      why: {
        beginner: "A harmful substance gets past the body's barriers.",
        student: "Accidental (children, household products, faulty appliances, occupational), environmental, or deliberate exposure. The route, dose and duration set the severity.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "co",
      kind: "process",
      label: "Carbon monoxide binds haemoglobin and blocks oxygen delivery",
      from: [{ id: "expose", verb: "harms when", type: "causes" }],
      predict: "Why does a pulse oximeter read normally in carbon monoxide poisoning?",
      why: {
        beginner: "The gas sticks to the blood's oxygen carrier much more tightly than oxygen does, so tissues are starved of oxygen.",
        student: "Carboxyhaemoglobin reduces oxygen-carrying capacity, shifts the dissociation curve to the left so less oxygen is released, and carbon monoxide also inhibits mitochondrial cytochrome oxidase. Brain and heart suffer most.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "alc",
      kind: "process",
      label: "Toxic alcohols are metabolised to toxic acids",
      from: [{ id: "expose", verb: "harms when", type: "causes" }],
      why: {
        beginner: "Some chemicals, such as antifreeze and some solvents, are turned into poisons by the liver.",
        student: "Alcohol dehydrogenase converts methanol to formic acid (retinal and basal ganglia toxicity) and ethylene glycol to glycolic and oxalic acids (acidosis, calcium oxalate deposition, acute kidney injury). Blocking alcohol dehydrogenase stops the toxic step.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "ach",
      kind: "process",
      label: "Organophosphates inhibit acetylcholinesterase",
      from: [{ id: "expose", verb: "harms when", type: "causes" }],
      why: {
        beginner: "Some insecticides stop a nerve chemical being cleared, so nerves fire too much.",
        student: "Acetylcholine accumulates at muscarinic synapses (secretions, bradycardia, bronchospasm, miosis), nicotinic junctions (fasciculation then weakness) and in the brain (confusion, seizures). Oximes reactivate the enzyme if given before it 'ages'.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "corr",
      kind: "process",
      label: "Corrosives and irritants burn the surfaces they touch",
      from: [{ id: "expose", verb: "harms when", type: "causes" }],
      why: {
        beginner: "Strong acids, alkalis and some gases burn the mouth, gullet, airway, eyes or skin.",
        student: "Alkalis cause liquefactive necrosis penetrating deeply; acids cause coagulative necrosis. Inhaled irritants injure the airway and lung. Do not induce vomiting.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "tox",
      kind: "sign",
      label: "Toxidrome: cholinergic signs, headache with normal saturations, or airway burns",
      from: [
        { id: "co", verb: "is seen as", type: "reveals" },
        { id: "ach", verb: "is seen as", type: "reveals" },
        { id: "corr", verb: "is seen as", type: "reveals" },
      ],
      why: {
        beginner: "The pattern of symptoms in the person, and often in others exposed with them, points to the poison.",
        student: "Carbon monoxide: headache, nausea, dizziness, confusion, sometimes several people or pets affected. Cholinergic: salivation, lacrimation, urination, diarrhoea, sweating, bronchorrhoea, bradycardia, miosis, fasciculation. Corrosive: drooling, dysphagia, stridor, oral burns.",
      },
      claims: ["PHP-POI-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Carboxyhaemoglobin, anion gap, osmolar gap and lactate",
      from: [
        { id: "co", verb: "is measured by", type: "reveals" },
        { id: "alc", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "A blood gas test measures the poison in the blood or the acid it creates.",
        student: "Co-oximetry measures carboxyhaemoglobin. Toxic alcohols give a high anion gap metabolic acidosis and a raised osmolar gap (measured minus calculated osmolality). Cholinesterase activity supports organophosphate poisoning but should not delay treatment.",
      },
      claims: ["PHP-POI-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Coma, seizures, respiratory failure, blindness, kidney injury or delayed brain injury",
      from: [
        { id: "co", verb: "can cause", type: "risk" },
        { id: "alc", verb: "can cause", type: "risk" },
        { id: "ach", verb: "can cause", type: "risk" },
      ],
      why: "Carbon monoxide causes myocardial ischaemia, coma and delayed neuropsychological damage; methanol blindness; ethylene glycol acute kidney injury; organophosphates respiratory failure from secretions and muscle weakness; corrosives perforation and later strictures.",
      claims: ["PHP-POI-010"],
    },
    {
      id: "context",
      kind: "process",
      label: "Who else is at risk: household, workplace, children and intent",
      from: [{ id: "expose", verb: "raises the question of", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Poisoning may affect a whole household or workplace, may mean a child was not kept safe, or may have been deliberate.",
        student: "Shared sources (appliances, workplace chemicals) need public health or workplace action; child ingestions may raise supervision or safeguarding concerns; deliberate self-poisoning needs psychosocial assessment.",
      },
      claims: ["PHP-POI-010", "PHP-POI-020"],
    },
  ],
  mindMap: [
    { label: "Gases", items: ["Carbon monoxide", "Cyanide (smoke from fires)", "Irritant gases (chlorine, ammonia)"] },
    { label: "Alcohols and solvents", items: ["Ethanol", "Methanol", "Ethylene glycol (antifreeze)", "Volatile substances"] },
    { label: "Agricultural and household", items: ["Organophosphate and carbamate insecticides", "Corrosives (bleach, drain cleaner)", "Detergent capsules", "Button batteries", "Plants and mushrooms"] },
    { label: "Metals", items: ["Iron (children)", "Lead", "Lithium"] },
    { label: "Red flags", items: ["Several people or pets affected", "Reduced GCS or seizures", "Unexplained metabolic acidosis", "Stridor or drooling", "Bradycardia with secretions", "Pregnancy", "A child with an unwitnessed ingestion"] },
    { label: "Key tests", items: ["Blood gas with co-oximetry", "Anion and osmolar gaps", "Glucose", "ECG", "U&E, LFTs", "Paracetamol and salicylate if any doubt"] },
  ],
  presentation: {
    symptoms: [
      { text: "What, how, when and where: substance, container, route, duration, others exposed", node: "expose", claims: ["PHP-POI-020"] },
      { text: "Headache, nausea, dizziness, worse at home or work, others or pets affected", node: "co", presents: ["headache", "dizziness", "nausea"] },
      { text: "Blurred vision after drinking a solvent or homemade spirit", node: "alc", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Painful swallowing, drooling or hoarse voice after a household chemical", node: "corr", presents: ["swallowing-problems", "hoarseness-and-voice-change"] },
      { text: "Intent, mood, and who supervised a child", node: "context", presents: ["self-harm-presentation", "child-abuse-and-neglect"] },
    ],
    signs: [
      { text: "Salivation, sweating, small pupils, bradycardia, wheeze and fasciculation", node: "tox", presents: ["wheeze", "fasciculation"] },
      { text: "Confusion, reduced consciousness or seizures", node: "harm", presents: ["decreased-loss-of-consciousness", "fits-seizures", "confusion-acute-and-chronic"] },
      { text: "Oral burns, stridor, chemical burns of skin or eyes", node: "corr", presents: ["stridor", "burns-presentation"] },
      { text: "Rapid deep breathing (acidosis)", node: "alc" },
    ],
    labs: [
      { text: "Raised carboxyhaemoglobin with normal pulse oximetry", node: "gas", claims: ["PHP-POI-020"] },
      { text: "High anion gap metabolic acidosis with a raised osmolar gap", node: "gas" },
      { text: "Rising creatinine (ethylene glycol), ECG ischaemia (carbon monoxide)", node: "harm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, GCS, capillary glucose, 12-lead ECG and cardiac monitoring",
        shows: {
          beginner: "Checks breathing, the heart and blood sugar first.",
          student: "Airway risk, hypoglycaemia, bradycardia or arrhythmia, and myocardial ischaemia from carbon monoxide.",
        },
        node: "tox",
        claims: ["PHP-POI-001", "PHP-POI-020"],
      },
      { test: "Venous or arterial blood gas with co-oximetry, lactate, anion gap and laboratory osmolality", shows: "Carboxyhaemoglobin, acidosis, and the osmolar gap for toxic alcohols.", node: "gas", claims: ["PHP-POI-020"] },
      { test: "U&E, LFTs, creatine kinase, and paracetamol and salicylate levels if the history is uncertain", shows: "Organ function and hidden co-ingestion.", node: "gas", claims: ["PHP-POI-020"] },
    ],
    confirmatory: [
      { test: "TOXBASE or a call to the National Poisons Information Service", shows: "Agent-specific toxicity, observation period, investigations and antidotes.", node: "expose", claims: ["PHP-POI-020"] },
      { test: "Specific levels where available and useful (toxic alcohols, iron, lithium, cholinesterase activity)", shows: "Confirms the agent and guides antidote or dialysis.", node: "gas", claims: ["PHP-POI-020"] },
    ],
    definitive: [
      { test: "Endoscopy for significant corrosive ingestion; chest radiograph for inhalation; radiograph for suspected button battery", shows: "Grade of mucosal injury, lung injury, location of a battery needing urgent removal.", node: "corr", claims: ["PHP-POI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Remove from the source, protect staff with appropriate protective equipment, remove contaminated clothing and irrigate skin and eyes", claims: ["PHP-POI-020"] },
      { action: "ABCDE; high-flow oxygen through a non-rebreathe mask for suspected carbon monoxide or smoke inhalation; treat seizures and hypoglycaemia", claims: ["PHP-POI-002", "PHP-POI-020"] },
    ],
    firstLine: [
      { action: "Antidotes in general terms, on poisons advice (check doses in the current UK reference): an alcohol dehydrogenase blocker for toxic alcohols; atropine with an oxime for organophosphates; desferrioxamine for significant iron poisoning; a cyanide antidote for smoke inhalation with severe lactic acidosis", claims: ["PHP-POI-020"] },
      { action: "Corrosives: do not induce vomiting or attempt neutralisation; keep nil by mouth if there are burns or stridor and secure the airway early", claims: ["PHP-POI-020"] },
    ],
    definitive: [
      { action: "Haemodialysis for severe toxic alcohol poisoning (acidosis, visual or renal involvement) on poisons and renal advice; discuss hyperbaric oxygen for severe carbon monoxide poisoning with the poisons service", claims: ["PHP-POI-020"] },
      { action: "Carbon monoxide: the source must be made safe before return (gas emergency service), and others in the household assessed", claims: ["PHP-POI-002", "PHP-POI-020"] },
      { action: "Child ingestion: home safety advice and consider safeguarding. Deliberate poisoning: psychosocial assessment, safety plan and follow-up before discharge; assess capacity if treatment is refused", claims: ["PHP-POI-001", "PHP-POI-003", "PHP-POI-020"] },
    ],
    escalation: [
      { action: "Reduced GCS, airway burns, respiratory failure, arrhythmia or severe acidosis: critical care and anaesthesia. Chemical incidents and shared exposures: involve public health (UK Health Security Agency) as advised", claims: ["PHP-POI-001", "PHP-POI-020"] },
    ],
  },
  reasoning: [
    { answer: "Skin and mucosal barriers, oxygen delivery by haemoglobin, mitochondrial respiration, enzyme clearance of transmitters and liver and kidney clearance protect the body." },
    { answer: "A toxin breaches the barriers and blocks oxygen transport, is metabolised to toxic acids, inhibits an enzyme, or burns tissue directly." },
    { answer: "Tissue hypoxia, acidosis, excess cholinergic activity or tissue destruction, leading to coma, seizures, respiratory failure and organ damage." },
    { answer: "An exposure history, a toxidrome, clustering in households or workplaces, or unexplained acidosis or reduced consciousness." },
    { answer: "Common: carbon monoxide, household products in children, alcohol. Dangerous: toxic alcohols, organophosphates, cyanide in smoke, corrosives, iron, button batteries. Mimics: viral illness or migraine (carbon monoxide), diabetic ketoacidosis or sepsis (acidosis), stroke." },
    { answer: "Several people affected, reduced GCS, seizures, unexplained acidosis, stridor or drooling, cholinergic crisis, pregnancy, an unexplained child ingestion." },
    { answer: "Make safe, decontaminate, stabilise, identify the agent with poisons advice, block the toxic step with an antidote or remove the toxin, then prevent re-exposure." },
    { answer: "The specific agent, time since exposure, acid-base status, pregnancy, others exposed, and whether the exposure was accidental or deliberate." },
  ],
  twist: {
    change: "Instead, a 52-year-old man arrives drowsy and breathing deeply after drinking from a bottle in his garage. Carboxyhaemoglobin is normal; the blood gas shows a severe high anion gap metabolic acidosis and the osmolar gap is raised.",
    consequence: "Toxic alcohol poisoning (for example ethylene glycol) becomes the leading diagnosis. Give an alcohol dehydrogenase blocker without waiting for confirmation and arrange haemodialysis on poisons and renal advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how carbon monoxide causes tissue hypoxia while the pulse oximeter reads normal.",
      prompt: "What does a standard pulse oximeter measure?",
      keyPoints: ["Carbon monoxide binds haemoglobin with much higher affinity than oxygen", "Less haemoglobin is available to carry oxygen", "Dissociation curve shifts left, so less oxygen is released", "Mitochondrial respiration is inhibited", "Oximeters cannot distinguish carboxyhaemoglobin from oxyhaemoglobin"],
      model: "Carbon monoxide occupies haemoglobin's oxygen-binding sites, lowering carrying capacity, and makes the remaining haemoglobin hold on to oxygen more tightly, so less is unloaded in tissues. It also inhibits mitochondrial cytochrome oxidase. Standard two-wavelength pulse oximeters read carboxyhaemoglobin as if it were oxyhaemoglobin, so saturation appears normal; co-oximetry is needed.",
      rule: "Headache with normal sats in winter: measure carboxyhaemoglobin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old farm worker has vomiting, diarrhoea, profuse sweating and salivation, wheeze with copious secretions, small pupils, heart rate 44 per minute and muscle twitching after spraying crops.",
      prompt: "What is the most likely cause and first-line treatment?",
      keyPoints: ["Occupational exposure", "Muscarinic excess: secretions, bradycardia, miosis", "Nicotinic excess: fasciculation", "Organophosphate poisoning", "Decontaminate, atropine to dry secretions, oxime on advice"],
      model: "Organophosphate poisoning. Staff wear protective equipment; remove clothing and wash the skin; support the airway; give atropine titrated to drying of chest secretions and adequate heart rate, and an oxime on poisons advice. Watch for respiratory muscle weakness.",
      answerLabel: "Organophosphate poisoning",
      rule: "Wet, slow and small pupils: cholinergic crisis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old man is drowsy. Blood gas shows a high anion gap metabolic acidosis with a raised osmolar gap. Glucose is normal, ketones are negative and lactate is mildly raised.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Ethylene glycol poisoning", why: "Correct. High anion gap acidosis with a raised osmolar gap and no ketones or hyperglycaemia." },
        { text: "Diabetic ketoacidosis", why: "Excluded by normal glucose and negative ketones.", errorType: "reading" },
        { text: "Carbon monoxide poisoning", why: "Can cause lactic acidosis but does not raise the osmolar gap.", errorType: "discrimination" },
        { text: "Opioid toxicity", why: "Causes respiratory acidosis, not a high anion gap metabolic acidosis with an osmolar gap.", errorType: "mechanism" },
        { text: "Diarrhoea", why: "Causes a normal anion gap acidosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Unmeasured osmoles (the parent alcohol) raise the osmolar gap; their acid metabolites raise the anion gap.",
      rule: "Two gaps up: toxic alcohol.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman rescued from a house fire has a headache and confusion. Oxygen saturation is 98% on a non-rebreathe mask.",
      lead: "Which investigation is most useful first?",
      options: [
        { text: "Blood gas with co-oximetry and lactate", why: "Correct. Measures carboxyhaemoglobin; a high lactate also raises concern for cyanide from burning materials." },
        { text: "Rely on pulse oximetry", why: "Pulse oximetry is falsely reassuring in carbon monoxide poisoning.", errorType: "knowledge" },
        { text: "CT head first", why: "May be needed later, but does not identify the poisoning.", errorType: "sequencing" },
        { text: "D-dimer", why: "Not relevant to smoke inhalation.", errorType: "guessing" },
        { text: "Serum ethanol", why: "Does not explain hypoxia in a fire victim.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In smoke inhalation, a blood gas with co-oximetry and lactate assesses carbon monoxide and possible cyanide toxicity together.",
      rule: "Smoke and confusion: gas with co-oximetry and lactate.",
    },
    q5: {
      kind: "management",
      stem: "A 2-year-old swallowed liquid drain cleaner 30 minutes ago. He is drooling and crying, with burns on his lips. Observations are stable.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Keep nil by mouth, assess the airway closely and get poisons and senior airway advice", why: "Correct. Drooling and oral burns suggest significant injury; the airway can deteriorate." },
        { text: "Induce vomiting", why: "Re-exposes the oesophagus and airway to the corrosive.", errorType: "mechanism" },
        { text: "Give an acid to neutralise the alkali", why: "Neutralisation generates heat and worsens injury.", errorType: "mechanism" },
        { text: "Activated charcoal", why: "Does not bind corrosives and obscures endoscopy.", errorType: "knowledge" },
        { text: "Discharge with advice as he is stable", why: "Drooling and burns indicate likely oesophageal injury.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Corrosive ingestion: protect the airway, nothing by mouth, poisons advice and endoscopy to grade injury. Ask how it happened and consider home safety and safeguarding.",
      rule: "Corrosive in: nothing in, nothing up.",
      safetyCritical: true,
    },
  },
  levels: {
    "Exposure to a toxin by swallowing, breathing or skin contact": { beginner: "A poison gets in" },
    "Carbon monoxide binds haemoglobin and blocks oxygen delivery": { beginner: "A gas blocks oxygen in the blood" },
    "Toxic alcohols are metabolised to toxic acids": { beginner: "Some chemicals turn into acids" },
    "Organophosphates inhibit acetylcholinesterase": { beginner: "Insecticides make nerves overfire" },
    "Corrosives and irritants burn the surfaces they touch": { beginner: "Chemicals burn what they touch" },
    "Toxidrome: cholinergic signs, headache with normal saturations, or airway burns": { beginner: "The pattern of signs points to the poison" },
    "Carboxyhaemoglobin, anion gap, osmolar gap and lactate": { beginner: "Blood gas tests" },
    "Coma, seizures, respiratory failure, blindness, kidney injury or delayed brain injury": { beginner: "Serious organ damage" },
    "Who else is at risk: household, workplace, children and intent": { beginner: "Who else might be harmed" },
  },
  enquiry: {
    opening: "Some people recover from carbon monoxide poisoning and weeks later develop memory and mood problems.",
    questions: [
      {
        question: "Why does carbon monoxide cause delayed brain injury when the blood level has already returned to normal?",
        status: "debated",
        answer: {
          beginner: "The gas seems to start a slow process of damage in the brain that carries on after it has left the blood.",
          student: "Beyond hypoxia, carbon monoxide is thought to trigger oxidative stress, inflammation and damage to myelin, particularly in the basal ganglia and white matter. This could explain delayed neuropsychological sequelae.",
          advanced: "Whether hyperbaric oxygen reduces delayed sequelae is debated: trials have differed in patient selection, timing and outcome measures, and practice varies between countries.",
        },
        discriminate: "Serial imaging and cognitive testing in patients randomised to different oxygen treatments, with markers of inflammation and demyelination.",
        limits: "Exposure duration and concentration are rarely known, and carboxyhaemoglobin at presentation reflects time since exposure more than severity.",
        claims: ["PHP-POI-010"],
      },
    ],
  },
  sources: [S.ng225, S.cksCO, S.cksPoisoning, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHP-POI-010", text: "Routes of exposure; carbon monoxide binding to haemoglobin, left shift of the dissociation curve and mitochondrial inhibition; metabolism of methanol and ethylene glycol by alcohol dehydrogenase to toxic acids; organophosphate inhibition of acetylcholinesterase and the cholinergic toxidrome; corrosive injury; complications; household, occupational, safeguarding and intent considerations; proposed mechanisms of delayed carbon monoxide brain injury. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHP-POI-001", text: "NICE CKS Poisoning or overdose (revised March 2024): paracetamol is the commonest medicine in deliberate overdose in the UK. Initial assessment: airway, conscious level, respiratory rate, pulse, blood pressure, temperature, then general and neurological examination for signs of the substance; after deliberate self-poisoning, assess mental state, risk of further self-harm or suicide and safeguarding. Arrange emergency transfer after a seizure or with reduced consciousness, low respiratory rate or oxygen saturation, hypotension, abnormal pulse, hypo- or hyperthermia or deterioration. Refer urgently to hospital everyone who has deliberately self-poisoned, is symptomatic, has taken a delayed-action poison or an unknown poison. If the person refuses, explain the consequences and assess capacity; consider the Mental Health Act where appropriate.", source: "nice-cks-poisoning-or-overdose", locator: "CKS Poisoning or overdose: Summary", review: "unreviewed" },
    { id: "PHP-POI-002", text: "Carbon monoxide binds haemoglobin with about 240 times the affinity of oxygen, forming carboxyhaemoglobin and causing tissue hypoxia; it is underdiagnosed (about 40 deaths and over 440 admissions a year in England and Wales). Sources include faulty fuel-burning appliances, engine exhaust in enclosed spaces, fire smoke, barbecues or camping stoves indoors and shisha. Suspect when symptoms correlate with exposure to a source. Highest risk: older people, children, pregnancy, cardiorespiratory disease, anaemia. Low exposure: headache, dizziness, nausea; high exposure: confusion, hypotension, myocardial infarction, loss of consciousness; chronic exposure: cognitive and neuropsychological problems. Management: exhaled CO breath test, heparinised venous sample, CO-pulse oximetry if available, 100% oxygen by tight-fitting mask until asymptomatic and COHb 2% or lower in non-smokers (10% or lower in smokers), neurological examination, emergency referral if needed or at increased risk, advice to avoid re-exposure and follow-up for delayed symptoms.", source: "nice-cks-carbon-monoxide-poisoning", locator: "CKS Carbon monoxide poisoning: Summary", review: "unreviewed" },
    { id: "PHP-POI-003", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PHP-POI-020", text: "Scene safety and decontamination; ABCDE, glucose and ECG; blood gas with co-oximetry, lactate, anion and osmolar gaps; paracetamol and salicylate levels if uncertain; TOXBASE and National Poisons Information Service advice; high-flow oxygen for carbon monoxide; antidotes in general terms (alcohol dehydrogenase blocker, atropine and an oxime, desferrioxamine, cyanide antidote); no induced vomiting or neutralisation for corrosives; endoscopy and imaging; haemodialysis for severe toxic alcohol poisoning; hyperbaric oxygen discussed with poisons service; making the carbon monoxide source safe; safeguarding, psychosocial assessment and capacity; critical care and public health escalation. Doses deliberately omitted. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
