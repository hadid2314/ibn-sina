import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * The sick child: recognising and starting treatment for serious illness in children. Built on how children
 * compensate for respiratory and circulatory failure until late, with sepsis, respiratory failure, shock from
 * fluid loss, neurological and metabolic emergencies as the main branches. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const theSickChild: TopicPage = {
  slug: "the-sick-child",
  vignette: {
    text:
      "A 14-month-old boy is brought to the emergency department because he has been sleepy and off his feeds since this morning. He had a fever overnight. He is pale and mottled, difficult to rouse, and his hands and feet are cold. Heart rate 190 per minute, respiratory rate 50 per minute, capillary refill time 5 seconds, blood pressure within the normal range for age. There are a few dark spots on his legs that do not fade when a glass is pressed on them.",
    question: "How unwell is he, what is the most likely cause, and what are the first steps?",
    reveal:
      "He is critically ill with septic shock, most likely meningococcal disease given the non-blanching rash. His normal blood pressure is false reassurance: children keep their blood pressure up by raising the heart rate and clamping down the skin's vessels until late, so tachycardia, prolonged capillary refill, mottling and drowsiness are the signs that matter. Call for senior help, assess ABCDE, give high-flow oxygen, get intravenous or intraosseous access, take blood cultures and glucose, give intravenous antibiotics without delay, and give a fluid bolus with reassessment after each. Involve the paediatric intensive care team early.",
  },
  summary: {
    beginner:
      "Children can look surprisingly well for a while when they are seriously ill, then get worse quickly. Doctors look for warning signs: a child who is floppy, very sleepy or hard to wake, breathing fast or with effort, pale, mottled or blue, has cold hands and feet, is not feeding or passing urine, or has a rash that does not fade under a glass. These children need help straight away. Most children with a fever have a minor infection, but it is important to find the few who are seriously ill.",
    student:
      "Recognise serious illness by a structured ABCDE assessment and age-specific vital signs, with a paediatric early warning score (PEWS) and a traffic-light approach to fever (colour, activity, respiratory, circulation and hydration, and other features such as a non-blanching rash, neck stiffness, bulging fontanelle or seizures). Children compensate: tachycardia and peripheral vasoconstriction maintain blood pressure, so hypotension is a late, pre-arrest sign. Main causes: sepsis (including meningococcal disease and meningitis), respiratory failure (bronchiolitis, asthma, pneumonia, upper airway obstruction), shock from fluid loss (gastroenteritis, diabetic ketoacidosis), neurological emergencies (status epilepticus, raised intracranial pressure) and metabolic causes (hypoglycaemia). First steps: senior help, airway, high-flow oxygen, access (intraosseous if needed), glucose, cultures, antibiotics within the first hour for suspected sepsis, fluid boluses with reassessment, and early escalation to paediatric critical care. Fever in an infant under 3 months is treated as high risk.",
    advanced:
      "Respiratory failure is the commonest route to paediatric cardiac arrest, unlike adults, so falling effort or saturations in a tiring child may signal exhaustion rather than improvement. Fluid resuscitation is given in small boluses with reassessment because some children, such as those with myocarditis, cardiac disease or DKA, are harmed by large volumes. Scoring tools support but do not replace judgement; parental concern and a clinician's sense that the child is 'not right' carry information that scores miss.",
  },
  normal: {
    beginner: "Children have smaller airways, faster heart and breathing rates, and use more oxygen for their size than adults. Normal values change with age.",
    student:
      "Normal heart and respiratory rates fall with age. Infants have narrow airways, a compliant chest wall and a diaphragm-dependent breathing pattern; cardiac output depends mainly on heart rate. Children have high metabolic rates and small glycogen stores, so they become hypoglycaemic quickly when unwell.",
    advanced: "Strong sympathetic vasoconstriction lets children hold blood pressure despite large losses of circulating volume, so decompensation, when it comes, is abrupt.",
  },
  keyPoints: [
    "Tachycardia, prolonged capillary refill, mottling and drowsiness signal shock; hypotension is a late sign.",
    "A non-blanching rash with fever or an unwell child: treat as meningococcal sepsis.",
    "Don't ever forget glucose: check it in every seriously ill child.",
    "Respiratory failure is the commonest route to cardiac arrest in children.",
    "Get senior help early; listen to parents who say their child is not right.",
  ],
  mechanism: [
    {
      id: "reserve",
      kind: "trigger",
      label: "Children have high oxygen demand and little reserve",
      why: {
        beginner: "Children use a lot of oxygen and energy for their size, so illness can quickly use up their reserves.",
        student: "High metabolic rate, small airways, compliant chest walls and limited glycogen stores mean respiratory, circulatory and metabolic reserve is limited.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "sepsis",
      kind: "process",
      label: "Infection triggers a dysregulated response (sepsis, meningitis)",
      from: [{ id: "reserve", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "An infection spreads in the blood and the body's response damages the circulation and organs.",
        student: "Bacterial infection (Neisseria meningitidis, Streptococcus pneumoniae, group B streptococcus and Escherichia coli in young infants) causes vasodilatation, capillary leak and myocardial depression.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "resp",
      kind: "process",
      label: "Airways or lungs fail to oxygenate (bronchiolitis, asthma, pneumonia, croup)",
      from: [{ id: "reserve", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "Swollen or narrowed airways and infected lungs make breathing hard, and the child tires.",
        student: "Small airways narrow easily with oedema, mucus or bronchospasm; increased work of breathing consumes energy until fatigue leads to hypoventilation and hypoxia.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Fluid loss shrinks the circulation (gastroenteritis, DKA)",
      from: [{ id: "reserve", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "Vomiting, diarrhoea or high blood sugar drain water from the body faster than a small child can replace it.",
        student: "Hypovolaemia from gastrointestinal losses, or osmotic diuresis in diabetic ketoacidosis; small body size means proportionally large losses.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "The brain is injured or starved (seizures, raised pressure, low glucose)",
      from: [{ id: "reserve", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "Prolonged fits, swelling in the brain or low blood sugar can make a child drowsy or unconscious.",
        student: "Status epilepticus, meningitis or encephalitis, raised intracranial pressure (trauma, tumour, inflicted injury) and hypoglycaemia reduce consciousness and can compromise the airway.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "compensate",
      kind: "compensation",
      label: "Tachycardia, tachypnoea and vasoconstriction hold blood pressure",
      from: [
        { id: "sepsis", verb: "is offset by", type: "compensates" },
        { id: "fluid", verb: "is offset by", type: "compensates" },
      ],
      predict: "Why can a child in shock still have a normal blood pressure?",
      why: {
        beginner: "The heart beats faster and the skin's vessels tighten to keep blood going to the brain and heart.",
        student: "Sympathetic activation raises heart rate and systemic vascular resistance, maintaining blood pressure while perfusion of skin and kidneys falls.",
      },
      claims: ["PDP-SIC-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Mottled, cold, slow capillary refill, drowsy, grunting, non-blanching rash",
      from: [{ id: "compensate", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "Pale or mottled skin, cold hands and feet, fast breathing and a sleepy, floppy child are warning signs.",
        student: "Red features include pale, mottled or blue colour; not responding normally or hard to rouse; grunting, marked recession or tachypnoea; capillary refill of 3 seconds or more with tachycardia; reduced skin turgor; non-blanching rash; bulging fontanelle; neck stiffness; seizures.",
      },
      claims: ["PDP-SIC-010", "PDP-SIC-020"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Low glucose, raised lactate, acidosis or raised CRP on bedside tests",
      from: [
        { id: "sepsis", verb: "is supported by", type: "reveals" },
        { id: "neuro", verb: "may be explained by", type: "reveals" },
      ],
      why: {
        beginner: "Quick blood tests show low sugar, poor oxygen delivery or infection.",
        student: "Capillary glucose (hypoglycaemia, or hyperglycaemia with ketones in DKA); blood gas with lactate (tissue hypoperfusion, respiratory or metabolic acidosis); blood count, CRP and cultures for infection.",
      },
      claims: ["PDP-SIC-020"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Decompensation: hypotension, bradycardia and cardiorespiratory arrest",
      from: [
        { id: "compensate", verb: "when exhausted gives way to", type: "risk" },
        { id: "resp", verb: "if untreated leads to", type: "risk" },
      ],
      why: "When compensation fails, blood pressure falls and the heart slows; bradycardia in a hypoxic child is a pre-arrest sign. Most paediatric arrests follow respiratory or circulatory failure rather than a primary cardiac cause.",
      claims: ["PDP-SIC-010"],
    },
  ],
  mindMap: [
    { label: "Infection", items: ["Sepsis", "Meningococcal disease", "Meningitis or encephalitis", "Pneumonia", "Urinary tract infection in infants"] },
    { label: "Respiratory", items: ["Bronchiolitis", "Acute asthma", "Croup and epiglottitis", "Inhaled foreign body", "Anaphylaxis"] },
    { label: "Circulation and fluid", items: ["Gastroenteritis with dehydration", "Diabetic ketoacidosis", "Haemorrhage", "Congenital heart disease presenting with collapse"] },
    { label: "Neurological and metabolic", items: ["Status epilepticus", "Raised intracranial pressure", "Hypoglycaemia", "Inborn error of metabolism", "Poisoning"] },
    { label: "Don't forget", items: ["Inflicted injury", "Intussusception", "Volvulus", "Testicular torsion"] },
    { label: "Red flags", items: ["Pale, mottled or blue", "Hard to rouse or floppy", "Grunting or marked recession", "Capillary refill 3 seconds or more", "Non-blanching rash", "Fever under 3 months"] },
    { label: "Key tests", items: ["Capillary glucose", "Blood gas and lactate", "Blood culture", "FBC and CRP", "Urine", "Lumbar puncture when safe"] },
  ],
  presentation: {
    symptoms: [
      { text: "Drowsy, floppy, weak or high-pitched cry, not responding normally", node: "neuro", presents: ["decreased-loss-of-consciousness"] },
      { text: "Fever, especially in an infant under 3 months", node: "sepsis", presents: ["fever"], claims: ["PDP-SIC-001", "PDP-SIC-020"] },
      { text: "Not feeding, vomiting, diarrhoea, few wet nappies", node: "fluid", presents: ["dehydration", "vomiting", "diarrhoea"] },
      { text: "Noisy or fast breathing, pauses in breathing", node: "resp", presents: ["breathlessness", "stridor", "wheeze"] },
      { text: "Parent or carer says the child is not their usual self", node: "signs", presents: ["worried-parent"] },
    ],
    signs: [
      { text: "Tachycardia, prolonged capillary refill, cold peripheries, mottling", node: "signs", presents: ["shock-presentation"] },
      { text: "Grunting, recession, nasal flaring, low saturations", node: "resp", presents: ["cyanosis"] },
      { text: "Non-blanching petechial or purpuric rash", node: "sepsis", presents: ["purpuric-petechial-rash"], claims: ["PDP-SIC-020"] },
      { text: "Bulging fontanelle, neck stiffness, seizures, focal signs", node: "neuro", presents: ["fits-seizures"] },
    ],
    labs: [
      { text: "Low capillary glucose", node: "gas", claims: ["PDP-SIC-020"] },
      { text: "Raised lactate and metabolic acidosis", node: "gas" },
      { text: "Raised CRP and white cell count, positive blood culture", node: "gas" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with age-specific vital signs and an early warning score",
        shows: {
          beginner: "How sick the child is and which body system is failing.",
          student: "Airway patency, work of breathing, saturations, heart rate, capillary refill, blood pressure, conscious level (AVPU), pupils, temperature, glucose; plot on a PEWS chart and use a traffic-light approach for febrile children.",
        },
        node: "signs",
        claims: ["PDP-SIC-020"],
      },
      { test: "Capillary glucose and blood gas with lactate", shows: "Hypoglycaemia, ketoacidosis, hypoperfusion and respiratory failure.", node: "gas", claims: ["PDP-SIC-020"] },
    ],
    confirmatory: [
      { test: "Blood culture, full blood count, CRP, electrolytes, coagulation; urine sample", shows: "Infection source and severity, electrolyte disturbance, coagulopathy in sepsis.", node: "sepsis", claims: ["PDP-SIC-001", "PDP-SIC-020"] },
      { test: "Chest X-ray where respiratory signs suggest pneumonia or other lung disease", shows: "Consolidation, effusion, pneumothorax, foreign body signs.", node: "resp", claims: ["PDP-SIC-020"] },
    ],
    definitive: [
      { test: "Lumbar puncture once the child is stable and there are no contraindications; imaging for suspected raised intracranial pressure", shows: "Meningitis or encephalitis; space-occupying lesions or bleeding.", node: "neuro", claims: ["PDP-SIC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for senior paediatric help; ABCDE with airway opening and high-flow oxygen; monitoring; intravenous or intraosseous access within minutes", claims: ["PDP-SIC-020"] },
      { action: "Check glucose and treat hypoglycaemia; suspected meningococcal disease in the community: give intramuscular or intravenous benzylpenicillin if it will not delay transfer", claims: ["PDP-SIC-020"] },
    ],
    firstLine: [
      { action: "Suspected sepsis: blood cultures then intravenous antibiotics within the first hour; isotonic fluid boluses in small volumes with reassessment after each", claims: ["PDP-SIC-020"] },
      { action: "Respiratory failure: treat the cause (for example nebulised bronchodilators in asthma, nebulised adrenaline in severe croup), with respiratory support as needed", claims: ["PDP-SIC-020"] },
    ],
    definitive: [
      { action: "Treat the specific cause: anticonvulsant pathway for status epilepticus, DKA protocol with careful fluids and insulin, surgical review for abdominal emergencies", claims: ["PDP-SIC-020"] },
    ],
    escalation: [
      { action: "Persistent shock after fluid boluses, respiratory failure or falling conscious level: anaesthetic and paediatric intensive care involvement, inotropes, intubation and retrieval to a paediatric intensive care unit", claims: ["PDP-SIC-020"] },
      { action: "Children going home: clear safety-netting with written information on warning signs and how to get help", claims: ["PDP-SIC-020"] },
    ],
  },
  reasoning: [
    { answer: "Children have high oxygen and energy demands, age-dependent normal values and limited reserve." },
    { answer: "Sepsis, respiratory failure, fluid loss, neurological injury or metabolic failure overwhelm that reserve." },
    { answer: "Compensation (tachycardia, tachypnoea, vasoconstriction) holds blood pressure until it suddenly fails, leading to arrest." },
    { answer: "Drowsiness, abnormal colour, increased work of breathing, prolonged capillary refill, poor feeding and reduced wet nappies, a non-blanching rash." },
    { answer: "Common: viral illness, bronchiolitis, gastroenteritis. Dangerous: sepsis and meningococcal disease, meningitis, respiratory failure, DKA, status epilepticus, inflicted injury, surgical abdomen." },
    { answer: "Pale, mottled or blue; hard to rouse; grunting; capillary refill 3 seconds or more; non-blanching rash; bulging fontanelle; fever under 3 months; hypotension or bradycardia (late)." },
    { answer: "Senior help, ABCDE, oxygen, access, glucose, cultures and early antibiotics, fluid boluses with reassessment, then treat the cause." },
    { answer: "Response to each intervention decides escalation: persistent shock or respiratory failure needs intensive care; specific causes need specific pathways." },
  ],
  twist: {
    change: "A 2-year-old with a cold is alert, playing and drinking, with a temperature of 38.5 °C, normal colour, heart rate at the upper end of normal for age that settles with paracetamol, capillary refill under 2 seconds and no rash.",
    consequence: "Low risk of serious illness: no tests needed beyond checking for a source; manage at home with clear safety-netting advice about warning signs and when to return.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with septic shock may have a normal blood pressure, and which signs show the shock.",
      prompt: "How does the body defend blood pressure when the circulating volume falls?",
      keyPoints: ["Sympathetic activation", "Tachycardia raises cardiac output", "Vasoconstriction raises vascular resistance", "Skin and kidneys sacrifice perfusion", "Hypotension appears only when compensation fails"],
      model: "In shock, falling effective circulating volume triggers sympathetic activation. Children raise their heart rate and constrict peripheral vessels strongly, maintaining blood pressure while skin and kidney perfusion fall. So the signs of shock are tachycardia, prolonged capillary refill, cold mottled skin, reduced urine and altered consciousness; hypotension appears only when these mechanisms fail, which is a pre-arrest sign.",
      rule: "In children, low blood pressure is late.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old girl has had a fever for 6 hours. She is now drowsy with cold hands and feet, a heart rate of 170 per minute, and purple spots on her trunk that do not blanch.",
      prompt: "What is the most dangerous likely diagnosis, and what is the immediate treatment?",
      keyPoints: ["Fever with non-blanching rash", "Signs of shock", "Altered consciousness", "Meningococcal sepsis", "Oxygen, access, cultures, immediate antibiotics, fluid boluses, senior help"],
      model: "Meningococcal septicaemia with shock. Call for senior help, give high-flow oxygen, obtain intravenous or intraosseous access, take cultures and glucose, give intravenous antibiotics immediately, give fluid boluses with reassessment, and involve paediatric intensive care early.",
      answerLabel: "Meningococcal sepsis",
      rule: "Fever plus non-blanching rash: antibiotics now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-month-old baby has had a cough and runny nose for 3 days. He now has a respiratory rate of 65 per minute, subcostal recession, fine crackles throughout and saturations of 91% in air. He is taking half his usual feeds.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Bronchiolitis", why: "Correct. A coryzal infant under 1 year with tachypnoea, recession, widespread crackles and poor feeding." },
        { text: "Acute asthma", why: "Asthma is not diagnosed in infants this young, and wheeze rather than crackles predominates.", errorType: "knowledge" },
        { text: "Croup", why: "Croup causes a barking cough and stridor, not widespread crackles.", errorType: "discrimination" },
        { text: "Inhaled foreign body", why: "Sudden onset with focal signs; not a coryzal prodrome.", errorType: "discrimination" },
        { text: "Heart failure from a congenital lesion", why: "Possible, but the coryzal prodrome and age fit bronchiolitis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Coryza followed by increasing work of breathing and crackles in an infant points to bronchiolitis; supportive care with oxygen and feeding support.",
      rule: "Coryzal infant, crackles, poor feeds: bronchiolitis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-year-old boy is brought in fitting and is now drowsy after the seizure stops. He has diabetes, and his temperature is normal.",
      lead: "What is the first investigation?",
      options: [
        { text: "Capillary blood glucose", why: "Correct. Hypoglycaemia is quick to check, common in diabetes and immediately treatable." },
        { text: "CT head", why: "May be needed later, but glucose comes first.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "Not in a drowsy child before assessment, and no fever.", errorType: "sequencing" },
        { text: "EEG", why: "Not an emergency investigation.", errorType: "sequencing" },
        { text: "Serum sodium", why: "Useful, but slower than a bedside glucose.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In every seriously ill child, and especially one with diabetes and a fit, check glucose at the bedside straight away.",
      rule: "Don't ever forget glucose.",
    },
    q5: {
      kind: "management",
      stem: "A 9-month-old girl with diarrhoea and vomiting is lethargic, with a heart rate of 185 per minute, capillary refill 4 seconds and cold, mottled legs. Her blood pressure is normal. Glucose is normal.",
      lead: "What is the most appropriate immediate step after oxygen and calling for help?",
      options: [
        { text: "Intravenous or intraosseous access and an isotonic fluid bolus, then reassess", why: "Correct. She is in compensated shock from fluid loss and needs circulating volume restored." },
        { text: "Oral rehydration solution by syringe", why: "Not appropriate in shock; oral fluids are for mild to moderate dehydration.", errorType: "threshold" },
        { text: "Wait for blood results before giving fluids", why: "Shock needs treatment now; results come later.", errorType: "sequencing" },
        { text: "Maintenance fluids only", why: "Maintenance does not correct a circulatory deficit.", errorType: "mechanism" },
        { text: "Nothing yet, as blood pressure is normal", why: "Normal blood pressure does not exclude shock in children.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Treat compensated shock with access and fluid boluses, reassessing after each, then replace the deficit and maintenance.",
      rule: "Fast heart, slow refill: give a bolus and reassess.",
      safetyCritical: true,
    },
  },
  levels: {
    "Children have high oxygen demand and little reserve": { beginner: "Children have little in reserve" },
    "Infection triggers a dysregulated response (sepsis, meningitis)": { beginner: "A severe infection" },
    "Airways or lungs fail to oxygenate (bronchiolitis, asthma, pneumonia, croup)": { beginner: "Breathing fails" },
    "Fluid loss shrinks the circulation (gastroenteritis, DKA)": { beginner: "Too much fluid lost" },
    "The brain is injured or starved (seizures, raised pressure, low glucose)": { beginner: "The brain is affected" },
    "Tachycardia, tachypnoea and vasoconstriction hold blood pressure": { beginner: "The body hides the problem for a while" },
    "Mottled, cold, slow capillary refill, drowsy, grunting, non-blanching rash": { beginner: "Warning signs on the outside" },
    "Low glucose, raised lactate, acidosis or raised CRP on bedside tests": { beginner: "Quick blood tests show trouble" },
    "Decompensation: hypotension, bradycardia and cardiorespiratory arrest": { beginner: "The body can no longer cope" },
  },
  enquiry: {
    opening: "Experienced clinicians often say a child 'just looks sick' before any number is abnormal, and parents often notice first.",
    questions: [
      {
        question: "What makes a clinician's or parent's gut feeling that a child is seriously ill useful?",
        status: "emerging",
        answer: {
          beginner: "People who know a child well, or who have seen many sick children, notice small changes in how the child behaves and responds.",
          student: "Observational studies in primary care suggest a clinician's sense that something is wrong, and parental concern that the illness is different from before, add information to vital signs in identifying serious infection.",
          advanced: "Gut feeling probably integrates subtle cues (responsiveness, cry, colour, interaction) that scoring systems measure poorly; it is not well defined, and its value depends on the observer's experience and on the base rate of serious illness.",
        },
        discriminate: "Do structured descriptions of 'gut feeling' cues predict serious illness as well as unstructured gut feeling, across clinicians of different experience?",
        limits: "Studies are mostly observational, in particular settings, with few serious cases.",
        claims: ["PDP-SIC-010"],
      },
    ],
  },
  sources: [S.ng143, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-SIC-010", text: "Paediatric physiology and limited reserve; age-dependent vital signs; mechanisms of sepsis, respiratory failure, hypovolaemia, neurological and metabolic emergencies in children; compensation by tachycardia and vasoconstriction with late hypotension; respiratory failure as the main route to paediatric arrest; features of bronchiolitis and other causes; and research on clinician and parental gut feeling. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-SIC-001", text: "NICE NG143 (under 5s with fever): assess with the traffic light system; children with red features need urgent face-to-face assessment within 2 hours or specialist referral, amber features need face-to-face assessment or a safety net; test urine for urinary tract infection as set out in the UTI guideline; infants under 3 months need blood count, culture, CRP and urine testing, with lumbar puncture under 1 month and in unwell 1 to 3 month olds; consider immediate parenteral antibiotics with reduced consciousness and look for meningitis and herpes simplex encephalitis; antipyretics do not prevent febrile convulsions and should not be used for this purpose, nor solely to lower temperature, but may be used for distress; do not rely on response to antipyretics to judge severity.", source: "nice-ng143", locator: "Recommendations 1.2.3-1.2.14, 1.3.2-1.3.5, 1.4.2-1.4.8, 1.5.2-1.5.21, 1.6.1-1.6.5, 1.7.1", review: "unreviewed" },
    { id: "PDP-SIC-020", text: "ABCDE assessment with age-specific vital signs, early warning scores and a traffic-light approach to fever including red features such as capillary refill of 3 seconds or more and non-blanching rash; fever under 3 months as high risk; glucose, blood gas, lactate, cultures, blood tests, urine, chest X-ray, lumbar puncture when safe and imaging; senior help, oxygen, intravenous or intraosseous access; pre-hospital benzylpenicillin for suspected meningococcal disease; antibiotics within the first hour for sepsis; small isotonic fluid boluses with reassessment; cause-specific treatment for respiratory failure, status epilepticus and DKA; escalation to paediatric intensive care and retrieval; safety-netting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
