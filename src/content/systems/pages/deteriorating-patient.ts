import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Deteriorating patient: how failing oxygen delivery shows first as compensation (rising respiratory and heart rate,
 * new confusion) before blood pressure falls, the main causes (sepsis, bleeding, respiratory, cardiac, neurological
 * and metabolic), early warning scores and structured escalation. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const deterioratingPatient: TopicPage = {
  slug: "deteriorating-patient",
  vignette: {
    text:
      "You are the foundation doctor on a surgical ward at night. A 72-year-old woman is two days after a bowel resection. The nurse says she 'just doesn't seem right'. Her respiratory rate has risen from 16 to 26 per minute over six hours, heart rate is 118 per minute, blood pressure 104/62 mmHg (her usual is 150/85), oxygen saturation 93% on air, temperature 38.4 °C, and she is newly muddled about where she is. She has passed little urine since the evening.",
    question: "How worried should you be, what is the likely problem and what do you do in the next hour?",
    reveal:
      "She is deteriorating and compensating: a rising respiratory rate, tachycardia, relative hypotension, new confusion and low urine output with fever point to sepsis, most likely from an anastomotic leak or another surgical source. Her early warning score is in the range that needs an urgent or emergency response. Assess with ABCDE, give oxygen to target, take blood cultures, a venous or arterial gas with lactate and bloods, start broad-spectrum antibiotics and intravenous fluid promptly, monitor urine output, and escalate early using SBAR to the surgical registrar and critical care outreach. A source needs imaging and possibly surgery.",
  },
  summary: {
    beginner:
      "A deteriorating patient is someone who is getting sicker, often slowly over hours. The body tries to cope by breathing faster and making the heart beat faster, so those changes come before blood pressure falls. Hospitals score the basic observations to spot this early. The doctor's job is to assess quickly in a set order, start simple treatment and call for senior help early.",
    student:
      "Clinical deterioration is failure of oxygen delivery to meet tissue demand, from sepsis, hypovolaemia or haemorrhage, respiratory failure, cardiac causes (acute coronary syndrome, arrhythmia, pulmonary embolism, heart failure) or neurological and metabolic causes (stroke, opioid toxicity, hypoglycaemia, electrolyte disturbance). Compensation (tachypnoea, tachycardia, vasoconstriction) hides falling output until late, so a rising respiratory rate and new confusion are early, sensitive warnings and hypotension is late. The National Early Warning Score 2 (NEWS2) aggregates respiratory rate, oxygen saturation, supplemental oxygen, systolic blood pressure, pulse, consciousness (including new confusion) and temperature to trigger a graded response. Manage with an ABCDE (airway, breathing, circulation, disability, exposure) assessment, treating as you go, then escalate with SBAR (situation, background, assessment, recommendation), respecting any treatment escalation plan.",
    advanced:
      "Scores are only as good as the observations and the response they trigger. Trends matter more than single values; beta-blockers, pacemakers, chronic hypoxaemia, pregnancy and old age blunt or alter the usual signals, and staff or family concern is a valid trigger in its own right. Failure to rescue more often reflects delayed recognition or escalation than lack of treatment options, which is why systems emphasise clear escalation pathways and early decisions about ceilings of care.",
  },
  normal: {
    beginner: "The body keeps oxygen reaching every organ by matching breathing, heart pumping and blood pressure to need.",
    student:
      "Oxygen delivery equals cardiac output times arterial oxygen content. Chemoreceptors and baroreceptors adjust ventilation, heart rate and vascular tone to maintain blood pressure and oxygenation of the brain, heart and kidneys.",
    advanced: "Tissues can raise oxygen extraction when delivery falls, but beyond a critical point they switch to anaerobic metabolism and lactate rises.",
  },
  keyPoints: [
    "A rising respiratory rate is often the earliest sign of deterioration and is the most often missed.",
    "Hypotension is a late sign; tachycardia, new confusion and low urine output come first.",
    "Assess ABCDE and treat each problem as you find it; always check glucose.",
    "Use the early warning score and the trend, but take staff or family concern seriously too.",
    "Escalate early with SBAR, and know the patient's treatment escalation and resuscitation decisions.",
  ],
  mechanism: [
    {
      id: "delivery",
      kind: "trigger",
      label: "Oxygen delivery matched to tissue demand",
      why: {
        beginner: "The lungs, heart and blood vessels work together to keep every organ supplied with oxygen.",
        student: "Oxygen delivery depends on ventilation, gas exchange, haemoglobin, cardiac output and vascular tone; reflexes keep these matched to demand.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "sepsis",
      kind: "process",
      label: "Sepsis: dysregulated response to infection",
      from: [{ id: "delivery", verb: "is undermined by", type: "causes" }],
      why: {
        beginner: "An infection makes the body react so strongly that vessels leak and widen and organs stop working well.",
        student: "Vasodilatation, capillary leak, raised metabolic demand and microcirculatory failure reduce effective delivery: fever or hypothermia, tachypnoea, tachycardia, confusion and oliguria. Commonest cause of deterioration on wards.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "volume",
      kind: "process",
      label: "Hypovolaemia or haemorrhage reduces preload",
      from: [{ id: "delivery", verb: "falls when", type: "causes" }],
      why: {
        beginner: "Losing blood or fluid leaves the heart with too little to pump.",
        student: "Bleeding (post-operative, gastrointestinal), vomiting, diarrhoea, high stoma output or poor intake lower venous return and stroke volume; haemoglobin falls late in acute bleeding.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "resp",
      kind: "process",
      label: "Respiratory failure: hypoxaemia or hypercapnia",
      from: [{ id: "delivery", verb: "fails at the lung when", type: "causes" }],
      why: {
        beginner: "The lungs cannot get oxygen in or carbon dioxide out, because of infection, fluid, a clot or tiredness.",
        student: "Pneumonia, pulmonary oedema, pulmonary embolism, exacerbation of COPD (chronic obstructive pulmonary disease) or asthma, aspiration, or hypoventilation from opioids or exhaustion.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "cardneuro",
      kind: "process",
      label: "Pump, brain or metabolic failure",
      from: [{ id: "delivery", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The heart may fail or beat abnormally, or the brain may be affected by a stroke, low sugar or medicines.",
        student: "Acute coronary syndrome, arrhythmia or acute heart failure reduce output. Stroke, seizure, opioid or sedative toxicity, hypoglycaemia, hyponatraemia or hypercalcaemia reduce consciousness and protective reflexes.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "compensate",
      kind: "compensation",
      label: "Compensation: rising respiratory rate and heart rate, vasoconstriction",
      from: [
        { id: "sepsis", verb: "is met by", type: "compensates" },
        { id: "volume", verb: "is met by", type: "compensates" },
        { id: "resp", verb: "is met by", type: "compensates" },
      ],
      predict: "Why might blood pressure stay normal for hours while the patient is getting worse?",
      why: {
        beginner: "The body breathes faster and pumps faster to keep blood pressure up, which hides the problem at first.",
        student: "Sympathetic activation raises heart rate and vascular tone, preserving blood pressure; respiratory rate rises from hypoxaemia, metabolic acidosis and fever. Pulse pressure narrows and skin becomes cool with slow capillary refill.",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "organ",
      kind: "symptom",
      label: "New confusion, oliguria, falling blood pressure",
      from: [
        { id: "compensate", verb: "when overwhelmed gives way to", type: "causes" },
        { id: "cardneuro", verb: "directly causes", type: "causes" },
      ],
      why: {
        beginner: "When coping fails, the brain and kidneys show it first: the person becomes muddled and passes little urine, then blood pressure drops.",
        student: "Reduced cerebral and renal perfusion causes delirium and oliguria; decompensation brings hypotension, rising lactate and organ dysfunction (acute kidney injury, coagulopathy).",
      },
      claims: ["GMP-DET-010"],
    },
    {
      id: "score",
      kind: "lab",
      label: "Raised early warning score; lactate and blood gas abnormal",
      from: [
        { id: "compensate", verb: "is captured by", type: "reveals" },
        { id: "organ", verb: "is measured by", type: "reveals" },
      ],
      why: {
        beginner: "Scoring the basic observations turns many small changes into one number that triggers help; a blood test shows whether tissues are short of oxygen.",
        student: "NEWS2 rises with tachypnoea, low saturation, oxygen use, hypotension, tachycardia, new confusion and temperature change. Raised lactate and metabolic acidosis show tissue hypoperfusion; a gas also shows hypoxaemia and hypercapnia.",
      },
      claims: ["GMP-DET-010", "GMP-DET-020"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Cardiac arrest or unplanned critical care admission",
      from: [{ id: "organ", verb: "unrecognised or untreated leads to", type: "risk" }],
      why: {
        beginner: "If no one acts, the heart can stop; most in-hospital arrests follow hours of warning signs.",
        student: "Most in-hospital cardiac arrests are preceded by recorded abnormal observations; delayed recognition and escalation (failure to rescue) worsen outcome.",
      },
      claims: ["GMP-DET-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Sepsis", "Haemorrhage or hypovolaemia", "Pneumonia, aspiration, pulmonary oedema", "Pulmonary embolism", "Acute coronary syndrome or arrhythmia", "Stroke or seizure", "Opioid or sedative toxicity", "Hypoglycaemia or electrolyte disturbance"] },
    { label: "Early signs", items: ["Rising respiratory rate", "Tachycardia", "New confusion", "Falling urine output", "Staff or family concern"] },
    { label: "Late signs", items: ["Hypotension", "Falling oxygen saturation", "Reduced consciousness", "Bradycardia before arrest"] },
    { label: "Approach", items: ["ABCDE", "Check glucose", "NEWS2 and trend", "SBAR escalation", "Treatment escalation plan"] },
    { label: "Key tests", items: ["Blood gas with lactate", "Capillary glucose", "Blood cultures", "Full blood count, renal function, CRP, coagulation", "ECG", "Chest X-ray"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathless, can't finish sentences, or drowsy", node: "resp", presents: ["breathlessness"] },
      { text: "Fever, rigors or feeling generally unwell", node: "sepsis", presents: ["fever"] },
      { text: "New confusion or agitation", node: "organ", presents: ["confusion-acute-and-chronic", "agitation"] },
      { text: "Chest pain, palpitations or collapse", node: "cardneuro", presents: ["chest-pain", "palpitations"] },
      { text: "Staff or family say the patient is 'not right'", node: "compensate", claims: ["GMP-DET-001"] },
    ],
    signs: [
      { text: "Raised respiratory rate, falling oxygen saturation", node: "compensate", presents: ["cyanosis"] },
      { text: "Tachycardia, cool peripheries, prolonged capillary refill", node: "compensate" },
      { text: "Hypotension relative to the patient's usual pressure", node: "organ", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Low urine output", node: "organ", presents: ["oliguria-anuria"] },
      { text: "Reduced consciousness, pinpoint pupils on opioids", node: "cardneuro", presents: ["decreased-loss-of-consciousness"] },
      { text: "Wound ooze, drain output or melaena", node: "volume", presents: ["melaena", "massive-haemorrhage"] },
    ],
    labs: [
      { text: "Raised NEWS2 or a rising trend", node: "score", claims: ["GMP-DET-001"] },
      { text: "Raised lactate, metabolic acidosis", node: "score" },
      { text: "Low capillary glucose", node: "cardneuro" },
      { text: "Rising creatinine, falling haemoglobin, raised CRP and white cells", node: "organ" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with full observations, early warning score and capillary glucose",
        shows: {
          beginner: "A quick, ordered check of the whole patient finds the most dangerous problem first.",
          student: "Airway patency; respiratory rate, saturation, chest signs; pulse, blood pressure, capillary refill, urine output; consciousness (ACVPU), pupils, glucose; temperature, wounds, drains, calves and abdomen. Compare with the trend.",
        },
        node: "score",
        claims: ["GMP-DET-001", "GMP-DET-020"],
      },
      { test: "Arterial or venous blood gas with lactate", shows: "Hypoxaemia, hypercapnia, acidosis, raised lactate, potassium and haemoglobin within minutes.", node: "score", claims: ["GMP-DET-020"] },
      { test: "Blood cultures, full blood count, renal and liver function, CRP, coagulation, group and save; 12-lead ECG", shows: "Infection, bleeding, kidney injury, ischaemia or arrhythmia.", node: "organ", claims: ["GMP-DET-020"] },
    ],
    confirmatory: [
      { test: "Chest X-ray, urinalysis and cultures from likely sources", shows: "Pneumonia, pulmonary oedema, urinary source.", node: "sepsis", claims: ["GMP-DET-020"] },
      { test: "Review the drug chart and fluid balance", shows: "Opioid or sedative accumulation, missed medicines, fluid deficit or overload.", node: "cardneuro", claims: ["GMP-DET-020"] },
    ],
    definitive: [
      { test: "Targeted imaging once stable enough: CT for a surgical source or bleeding, CT pulmonary angiography, CT head, echocardiography", shows: "Confirms the cause that needs definitive treatment.", node: "sepsis", claims: ["GMP-DET-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, treating as you go: open the airway, oxygen to a target saturation (usually 94 to 98%, or 88 to 92% if at risk of hypercapnic respiratory failure), intravenous access, fluid bolus if hypovolaemic, glucose if low", claims: ["GMP-DET-020"] },
      { action: "Call for help early; in peri-arrest or cardiac arrest, call the resuscitation team", claims: ["GMP-DET-020"] },
    ],
    firstLine: [
      { action: "Suspected sepsis: cultures then prompt broad-spectrum antibiotics, lactate, fluid resuscitation and urine output monitoring, all within the first hour", claims: ["GMP-DET-020"] },
      { action: "Treat the specific cause found: naloxone for opioid toxicity, stop bleeding and transfuse, bronchodilators, diuretics or anticoagulation as indicated", claims: ["GMP-DET-020"] },
    ],
    definitive: [
      { action: "Source control or specialist treatment: surgery or drainage, endoscopy, reperfusion, non-invasive ventilation", claims: ["GMP-DET-020"] },
      { action: "Agree and document a treatment escalation plan and resuscitation decision with the patient or family where appropriate", claims: ["GMP-DET-001", "GMP-DET-020"] },
    ],
    escalation: [
      { action: "Escalate by early warning score and trend: a medium score needs urgent review by a clinician competent in acute illness; a high score needs an emergency response including critical care outreach; communicate with SBAR", claims: ["GMP-DET-001"] },
      { action: "Reassess after each intervention and escalate again if not improving; take patient, family and nursing concern as a trigger for review", claims: ["GMP-DET-001"] },
    ],
  },
  reasoning: [
    { answer: "Breathing, circulation and blood keep oxygen delivery matched to tissue demand, defended by reflexes." },
    { answer: "Infection, bleeding or fluid loss, lung failure, heart failure or arrhythmia, and brain or metabolic problems reduce delivery or raise demand." },
    { answer: "Compensation raises respiratory and heart rate and constricts vessels; when it fails, confusion, oliguria, hypotension, lactic acidosis and eventually cardiac arrest follow." },
    { answer: "Rising respiratory rate, tachycardia, new confusion, low urine output, falling saturation, then hypotension; often a nurse or relative notices first." },
    { answer: "Most likely on a ward: sepsis, then hypovolaemia or bleeding, pneumonia or aspiration, opioid toxicity. Most dangerous: haemorrhage, pulmonary embolism, acute coronary syndrome or arrhythmia, septic shock, hypoglycaemia." },
    { answer: "High or rising early warning score, threatened airway, respiratory rate very high or low, hypotension, reduced consciousness, raised lactate, poor response to treatment." },
    { answer: "ABCDE treats the most immediate threat first; time-critical treatments (oxygen, fluids, antibiotics, glucose) are started while the cause is sought; seniors are involved early." },
    { answer: "The cause found, the response to first treatment and the patient's ceiling of care and wishes decide between ward care, critical care, theatre, or comfort-focused care." },
  ],
  twist: {
    change: "The same patient is found drowsy with a respiratory rate of 8 per minute, pinpoint pupils and saturation of 88%, two hours after extra morphine was given for pain; she has no fever.",
    consequence: "Opioid toxicity with hypoventilation is now the leading cause: support the airway and breathing, give oxygen and titrated naloxone, review the analgesia and renal function (morphine metabolites accumulate in kidney injury), and still look for the underlying surgical problem.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a falling blood pressure is a late sign in a deteriorating patient, and which signs come earlier.",
      prompt: "What does the body do first when oxygen delivery falls?",
      keyPoints: ["Baroreflex and sympathetic activation", "Tachycardia and vasoconstriction maintain pressure", "Respiratory rate rises with hypoxaemia and acidosis", "Brain and kidneys show hypoperfusion: confusion, oliguria", "Hypotension appears when compensation is exhausted"],
      model: "When oxygen delivery falls, sympathetic activation raises heart rate and vascular tone so blood pressure is held. Respiratory rate rises in response to hypoxaemia, acidosis and fever. Organs with high flow needs show reduced perfusion as confusion and oliguria. Only when these mechanisms are overwhelmed does blood pressure fall, so hypotension marks late, decompensated illness.",
      rule: "Count the breaths: respiratory rate rises first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old man is a day after a hip replacement. His respiratory rate is 30 per minute, heart rate 125 per minute, blood pressure 96/60 mmHg, saturation 90% on air and he has new pleuritic chest pain. Temperature is normal.",
      prompt: "What is the most dangerous likely cause and what do you do?",
      keyPoints: ["Post-operative orthopaedic patient", "Sudden tachypnoea, tachycardia, hypoxaemia", "Pleuritic chest pain without fever", "Pulmonary embolism with haemodynamic compromise", "ABCDE, oxygen, senior help, CT pulmonary angiography or immediate treatment"],
      model: "A pulmonary embolism with borderline hypotension is the most dangerous likely cause. Give oxygen to target, gain IV access, take a gas and ECG, call for senior help immediately and arrange urgent imaging; if he becomes shocked, senior teams consider thrombolysis.",
      answerLabel: "Pulmonary embolism",
      rule: "Sudden hypoxia after surgery: think embolism.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 66-year-old woman on a medical ward has a heart rate of 120 per minute, blood pressure 90/50 mmHg, cool peripheries and a falling haemoglobin. She passed black stool this morning. Temperature is 36.8 °C.",
      lead: "Which is the most likely cause of her deterioration?",
      options: [
        { text: "Upper gastrointestinal bleeding with hypovolaemia", why: "Correct. Melaena, falling haemoglobin and shock without fever point to haemorrhage." },
        { text: "Sepsis from a urinary source", why: "Sepsis usually brings fever and warm peripheries early, and melaena points elsewhere.", errorType: "discrimination" },
        { text: "Opioid toxicity", why: "Causes hypoventilation and drowsiness, not tachycardic shock.", errorType: "mechanism" },
        { text: "Acute pulmonary oedema", why: "Would cause breathlessness, crackles and hypoxaemia, not melaena.", errorType: "reading" },
        { text: "Hypoglycaemia", why: "Can cause sweating and tachycardia, but not a falling haemoglobin or melaena.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Look for the source in the history and exposure: melaena with a falling haemoglobin is bleeding until proven otherwise.",
      rule: "Shock plus melaena: bleeding.",
    },
    q4: {
      kind: "investigation",
      stem: "An 80-year-old man becomes newly drowsy on the ward. His airway is clear and he is breathing normally with normal saturation.",
      lead: "Which test should be done first, at the bedside, during the ABCDE assessment?",
      options: [
        { text: "Capillary blood glucose", why: "Correct. Hypoglycaemia is quick to find, quick to treat and dangerous to miss." },
        { text: "CT head", why: "May be needed, but only after bedside assessment and correction of reversible causes.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "Not a first test and unsafe before assessment.", errorType: "sequencing" },
        { text: "EEG", why: "For suspected non-convulsive seizures after first-line assessment.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Rarely the cause of acute drowsiness and slow to return.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Under D in ABCDE, always check glucose and pupils; then review drugs and gas before imaging.",
      rule: "Don't ever forget glucose.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old woman with pneumonia has a NEWS2 that has risen to a high score over two hours despite oxygen and antibiotics. Respiratory rate is 32 per minute and she is tiring.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Emergency escalation to a senior and critical care outreach using SBAR", why: "Correct. A high or rising score despite treatment needs an emergency response." },
        { text: "Repeat observations in four hours", why: "Delays care for a deteriorating patient.", errorType: "threshold" },
        { text: "Change to a different oral antibiotic", why: "Does not address respiratory failure or the need for escalation.", errorType: "application" },
        { text: "Give a sedative for agitation", why: "Sedation in a tiring, hypoxic patient can precipitate respiratory arrest.", errorType: "mechanism" },
        { text: "Wait for the morning ward round", why: "Escalation is time-critical; waiting is a failure to rescue.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A high early warning score, or failure to respond, triggers an emergency review by a team with critical care skills.",
      rule: "Not improving: escalate, don't wait.",
      safetyCritical: true,
    },
  },
  levels: {
    "Oxygen delivery matched to tissue demand": { beginner: "Organs get the oxygen they need" },
    "Sepsis: dysregulated response to infection": { beginner: "Infection overwhelms the body" },
    "Hypovolaemia or haemorrhage reduces preload": { beginner: "Loss of blood or fluid" },
    "Respiratory failure: hypoxaemia or hypercapnia": { beginner: "The lungs fail" },
    "Pump, brain or metabolic failure": { beginner: "Heart, brain or chemistry problem" },
    "Compensation: rising respiratory rate and heart rate, vasoconstriction": { beginner: "Faster breathing and pulse" },
    "New confusion, oliguria, falling blood pressure": { beginner: "Confusion, little urine, low pressure" },
    "Raised early warning score; lactate and blood gas abnormal": { beginner: "Scores and tests flag danger" },
    "Cardiac arrest or unplanned critical care admission": { beginner: "The heart can stop" },
  },
  enquiry: {
    opening: "Most in-hospital cardiac arrests follow hours of abnormal observations that were written down.",
    questions: [
      {
        question: "Do early warning scores and rapid response teams actually save lives?",
        status: "debated",
        answer: {
          beginner: "They help staff notice sick patients sooner, but whether they reduce deaths overall is less clear.",
          student: "Scores predict deterioration and death reasonably well, and rapid response systems are associated with fewer cardiac arrests outside critical care. Effects on overall hospital mortality are inconsistent across studies.",
          advanced: "Benefit depends on the afferent limb (accurate observation and triggering) and the efferent limb (a timely, capable response); many studies are before-and-after designs open to confounding.",
        },
        discriminate: "Do hospitals that improve response times after a trigger, without changing the score, see fewer deaths?",
        limits: "Randomised trials are hard to run at hospital level, and outcomes depend on local culture and staffing.",
        claims: ["GMP-DET-010"],
      },
    ],
  },
  sources: [S.cg50, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-DET-010", text: "Oxygen delivery and its determinants; mechanisms of sepsis, hypovolaemia, respiratory, cardiac, neurological and metabolic deterioration; sympathetic and respiratory compensation and why hypotension is late; lactate and tissue hypoperfusion; antecedent abnormal observations before in-hospital cardiac arrest; and the evidence debate on early warning and rapid response systems. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-DET-001", text: "Adults in acute hospital settings: record heart rate, respiratory rate, systolic blood pressure, level of consciousness, oxygen saturation and temperature at admission, with a written monitoring plan; observe at least every 12 hours unless a senior decides otherwise, more often if abnormal. Use an aggregate weighted track and trigger system (NEWS2 endorsed by NHS England); add urine output, lactate, glucose, base deficit, pH or pain assessment when relevant. Response is triggered by the score or by clinical concern. Graded response: low score, more frequent observations and alert the nurse in charge; medium score, urgent call to the primary team and to staff with acute illness competencies (for example outreach); high score, emergency call to a team with critical care and advanced airway skills, immediate response. Clinical emergencies bypass the grading. For medium and high scores, intervene, assess response and plan location and level of care; critical care admission decided by the ward consultant and the critical care consultant together. Avoid transfer out of critical care between 10 pm and 7 am.", source: "nice-cg50", locator: "CG50 1.1 to 1.14", review: "unreviewed" },
    { id: "GMP-DET-020", text: "ABCDE assessment with glucose; early warning scores (NEWS2) and graded urgent and emergency responses; target oxygen saturations of 94 to 98% or 88 to 92% in those at risk of hypercapnia; blood gas, cultures and bloods, ECG and imaging; sepsis care within the first hour; cause-specific treatments including naloxone; SBAR escalation and critical care outreach; treatment escalation plans and resuscitation decisions; staff and family concern as a trigger for review. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
