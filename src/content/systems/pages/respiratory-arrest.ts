import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Respiratory arrest: breathing has stopped but there is still a pulse. Teaching draft, not clinically reviewed.
 * The resuscitation steps are general UK teaching and have not been checked against Resuscitation Council UK guidance.
 */
export const respiratoryArrest: TopicPage = {
  slug: "respiratory-arrest",
  vignette: {
    text:
      "A 79-year-old woman is on the orthopaedic ward the night after a hip fracture repair, with morphine prescribed for pain. At 02:00 a healthcare assistant cannot wake her. She is lying on her back, her lips are blue and her chest is not moving. Her pupils are very small. A carotid pulse is present at 48 beats per minute. The last recorded respiratory rate, two hours earlier, was 8 per minute.",
    question: "Her heart is still beating. How long will that last, and what does she need in the next minute?",
    reveal:
      "Respiratory arrest from opioid toxicity. Morphine has switched off the brainstem's drive to breathe. Oxygen held in the lungs and blood lasts only a few minutes; then the heart slows and stops. Call the resuscitation team, open the airway, and ventilate with a bag-valve-mask and high-flow oxygen at about 10 breaths a minute, rechecking the pulse every minute. Once she is being ventilated, give naloxone in small repeated doses. A respiratory rate of 8 was the missed warning.",
  },
  summary: {
    beginner:
      "In a respiratory arrest the person has stopped breathing but the heart is still beating. Without breaths, oxygen runs out within minutes and the heart then stops too. The treatment is to open the airway and breathe for the person straight away, and then find and reverse the cause.",
    student:
      "Respiratory arrest is absent breathing with a palpable pulse. Causes are airway obstruction (tongue in the unconscious, foreign body, swelling), depressed central drive (opioids, sedatives, stroke, head injury, severe hypercapnia), neuromuscular failure (Guillain-Barré syndrome, myasthenic crisis, high spinal cord injury) and exhaustion in severe lung disease (asthma, chronic obstructive pulmonary disease (COPD), pneumonia). Untreated it becomes cardiac arrest, usually with a non-shockable rhythm. Management: call for help, open the airway, ventilate with a bag-valve-mask and oxygen at about 10 breaths per minute, check the pulse every minute and start cardiopulmonary resuscitation (CPR) if it is lost or in doubt, then treat the cause and secure the airway. Most arrests are preceded by warning signs that an early warning score can detect.",
    advanced:
      "The pulse check is unreliable even in trained hands, so if there is any doubt the person is treated as being in cardiac arrest. Agonal gasping is a sign of cardiac arrest, not of breathing. The time available before the heart stops depends on oxygen stores: it is shortest in children, pregnancy, obesity and lung disease, where functional residual capacity is small or oxygen consumption high. Ventilating too fast or too hard raises intrathoracic pressure, lowers venous return and inflates the stomach.",
  },
  normal: {
    beginner: "A centre at the base of the brain sends a signal to the breathing muscles about a dozen times a minute. It speeds up when carbon dioxide rises.",
    student:
      "Rhythm is generated in the medulla and adjusted by central chemoreceptors (carbon dioxide, through pH) and peripheral chemoreceptors (oxygen). Breathing needs an open airway, intact phrenic and intercostal nerves, working muscles and a compliant chest.",
    advanced: "The functional residual capacity is the main oxygen store during apnoea; breathing oxygen beforehand replaces its nitrogen and greatly extends the safe period.",
  },
  keyPoints: [
    "Not breathing but with a pulse: ventilate now, about 10 breaths a minute, and recheck the pulse every minute.",
    "If unsure whether there is a pulse, or breathing is only occasional gasps: start CPR.",
    "The commonest airway obstruction in an unconscious person is their own tongue: head tilt and chin lift.",
    "Think opioids when the pupils are small; ventilate first, then give naloxone.",
    "A falling respiratory rate, drowsiness or exhaustion is a warning: act before the arrest.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Blocked airway, depressed drive or failing muscles",
      why: {
        beginner: "The airway is blocked, the brain stops sending the signal to breathe, or the breathing muscles give out.",
        student: "Obstruction (tongue, vomit, foreign body, anaphylaxis, epiglottitis); central depression (opioids, benzodiazepines, alcohol, stroke, raised intracranial pressure, carbon dioxide narcosis); neuromuscular weakness; fatigue in severe asthma, COPD or pneumonia.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "warning",
      kind: "symptom",
      label: "Warning phase: drowsiness, exhaustion, slow or laboured breathing",
      from: [{ id: "cause", verb: "first produces", type: "causes" }],
      why: {
        beginner: "Before breathing stops there is usually a period when the person is drowsy, worn out or breathing slowly, noisily or with great effort.",
        student: "Respiratory rate below about 8 or rising above 30, use of accessory muscles giving way to feeble effort, a silent chest in asthma, inability to speak, falling consciousness, snoring or stridor.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "apnoea",
      kind: "process",
      label: "Breathing stops while the heart still beats",
      from: [{ id: "warning", verb: "if not reversed progresses until", type: "causes" }],
      why: {
        beginner: "No air moves in or out, but for now the heart carries on.",
        student: "Alveolar ventilation is zero. Circulation continues, drawing on oxygen in the lungs and bound to haemoglobin.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "stores",
      kind: "process",
      label: "Oxygen stores run down within minutes",
      from: [{ id: "apnoea", verb: "means", type: "causes" }],
      predict: "The body uses about 250 mL of oxygen a minute at rest. Where is the reserve, and who has the smallest one?",
      why: {
        beginner: "The only spare oxygen is the air left in the lungs. It is used up in a few minutes, faster in children, pregnancy and people with obesity.",
        student: "The functional residual capacity holds most of the reserve. On room air it lasts only a minute or two before saturation falls steeply along the oxyhaemoglobin curve. Carbon dioxide rises more slowly, by a few tenths of a kilopascal each minute.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "No chest movement, cyanosis, pulse present",
      from: [{ id: "apnoea", verb: "is recognised by", type: "reveals" }],
      why: "Look, listen and feel for breathing with the airway open for up to 10 seconds while feeling for a carotid pulse. Occasional slow, noisy gasps are agonal and indicate cardiac arrest.",
      claims: ["RESP-RA-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Falling oxygen saturation, rising carbon dioxide, acidosis",
      from: [{ id: "stores", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "The finger probe shows oxygen dropping, and a blood test shows waste gas building up and the blood turning acid.",
        student: "Severe hypoxaemia with acute respiratory acidosis (high PaCO2, low pH, bicarbonate not yet raised). Pulse oximetry lags behind and reads poorly when perfusion is poor.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "brady",
      kind: "process",
      label: "Hypoxic heart slows",
      from: [{ id: "stores", verb: "once exhausted causes", type: "causes" }],
      why: {
        beginner: "Heart muscle starved of oxygen beats more and more slowly.",
        student: "Myocardial hypoxia and acidosis cause bradycardia and falling output. In a child, bradycardia in a hypoxic patient is a pre-arrest sign.",
      },
      claims: ["RESP-RA-010"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Cardiac arrest and hypoxic brain injury",
      from: [{ id: "brady", verb: "ends in", type: "risk" }],
      why: {
        beginner: "The heart stops. The brain is the first organ to be damaged by lack of oxygen.",
        student: "Usually pulseless electrical activity or asystole, with a worse outlook than a shockable rhythm. Neurones are injured within minutes of circulatory standstill.",
      },
      claims: ["RESP-RA-010"],
    },
  ],
  mindMap: [
    { label: "Airway obstruction", items: ["Tongue in an unconscious person", "Vomit or blood", "Foreign body", "Anaphylaxis", "Epiglottitis", "Laryngospasm"] },
    { label: "Depressed drive", items: ["Opioids", "Benzodiazepines", "Alcohol", "Stroke", "Head injury", "Carbon dioxide narcosis"] },
    { label: "Pump failure", items: ["Guillain-Barré syndrome", "Myasthenic crisis", "High spinal cord injury", "Exhaustion in asthma or COPD", "Tension pneumothorax"] },
    { label: "Airway manoeuvres", items: ["Head tilt and chin lift", "Jaw thrust", "Suction", "Oropharyngeal airway", "Nasopharyngeal airway", "Supraglottic airway"] },
    { label: "Reversal", items: ["Naloxone", "Adrenaline for anaphylaxis", "Back blows and abdominal thrusts", "Decompression of tension pneumothorax"] },
  ],
  presentation: {
    symptoms: [
      { text: "Before the arrest: increasing breathlessness, then exhaustion, drowsiness or confusion", node: "warning", presents: ["breathlessness", "confusion-acute-and-chronic"] },
      { text: "Choking: clutching the throat, unable to speak or cough", node: "cause", presents: ["choking"] },
      { text: "Unresponsive when found", node: "apnoea", presents: ["decreased-loss-of-consciousness"] },
    ],
    signs: [
      { text: "No chest movement and no breath sounds at the mouth", node: "signs", presents: ["cardiorespiratory-arrest"] },
      { text: "Central cyanosis", node: "signs", presents: ["cyanosis"] },
      { text: "Pulse present, becoming slow", node: "brady" },
      { text: "Pinpoint pupils in opioid toxicity", node: "cause" },
      { text: "Snoring, gurgling or stridor before breathing stops: partial obstruction", node: "warning", presents: ["stridor"] },
    ],
    labs: [
      { text: "Oxygen saturation falling or unrecordable", node: "gas" },
      { text: "Arterial blood gas: low PaO2, high PaCO2, low pH", node: "gas" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Open the airway, then look, listen and feel for breathing while checking a carotid pulse, for no more than 10 seconds",
        shows: {
          beginner: "Whether the person is breathing and whether the heart is beating. These two answers decide what to do.",
          student: "No breathing with a definite pulse is respiratory arrest. No pulse, doubt about the pulse, or agonal gasps is cardiac arrest: start CPR.",
        },
        node: "signs",
        claims: ["RESP-RA-002", "RESP-RA-020"],
      },
      { test: "Attach monitoring: pulse oximetry, ECG, blood pressure; check capillary glucose", shows: "Depth of hypoxia, heart rhythm and rate, and hypoglycaemia as a reversible cause of unconsciousness.", node: "gas", claims: ["RESP-RA-020"] },
    ],
    confirmatory: [
      { test: "Arterial blood gas once ventilation is under way", shows: "Degree of hypoxaemia, hypercapnia and acidosis, and the response to ventilation.", node: "gas", claims: ["RESP-RA-020"] },
      { test: "Review the drug chart, observation chart and history", shows: "Opioids or sedatives, renal impairment causing accumulation, and warning signs in the preceding hours.", node: "cause", claims: ["RESP-RA-020"] },
    ],
    definitive: [
      { test: "Tests for the cause after stabilisation: chest radiograph, CT of the head, toxicology, vital capacity in neuromuscular disease", shows: "Pneumonia or pneumothorax, an intracranial event, poisoning, or respiratory muscle weakness.", node: "cause", claims: ["RESP-RA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help: the resuscitation team on 2222 in hospital, or 999 outside", claims: ["RESP-RA-002", "RESP-RA-020"] },
      { action: "Open the airway with head tilt and chin lift (jaw thrust if neck injury is possible); remove visible obstruction and suction", claims: ["RESP-RA-020"] },
      { action: "Pulse present but not breathing: ventilate with a bag-valve-mask and high-flow oxygen at about 10 breaths per minute, and recheck the pulse about every minute; start CPR if it is lost or in doubt", claims: ["RESP-RA-020"] },
    ],
    firstLine: [
      { action: "Improve ventilation: oropharyngeal or nasopharyngeal airway, two-person bag-mask technique, then a supraglottic airway if trained", claims: ["RESP-RA-001", "RESP-RA-020"] },
      { action: "Reverse the cause: titrated naloxone for opioid toxicity, intramuscular adrenaline for anaphylaxis, back blows and abdominal thrusts for a choking person who is still conscious, decompression of a tension pneumothorax", claims: ["RESP-RA-020"] },
    ],
    definitive: [
      { action: "Tracheal intubation and mechanical ventilation by a trained clinician, with transfer to critical care", claims: ["RESP-RA-001", "RESP-RA-020"] },
      { action: "After opioid reversal, observe closely: naloxone wears off before most opioids, so repeat doses or an infusion may be needed", claims: ["RESP-RA-020"] },
    ],
    escalation: [
      { action: "Loss of pulse: advanced life support. Cannot ventilate or intubate: emergency front-of-neck airway by the most experienced person present", claims: ["RESP-RA-001", "RESP-RA-020"] },
      { action: "Afterwards: review why warning signs were missed, the prescription, and the treatment escalation plan, including any valid decision not to attempt resuscitation", claims: ["RESP-RA-020"] },
    ],
  },
  reasoning: [
    { answer: "The medulla drives the respiratory muscles to move air through an open airway, matched to carbon dioxide." },
    { answer: "The airway blocks, the drive is suppressed, or the muscles fail, and breathing stops." },
    { answer: "Oxygen stores are used within minutes; the heart slows and then arrests, and the brain is injured." },
    { answer: "An unresponsive, cyanosed person with no chest movement but a palpable pulse, often after a period of drowsiness or distress." },
    { answer: "Cardiac arrest with agonal gasps, deep sedation with shallow breathing, seizure or post-ictal state, hypoglycaemia, simple faint." },
    { answer: "No pulse or doubt about it, agonal gasps, bradycardia, complete airway obstruction: all demand immediate action." },
    { answer: "Open the airway and ventilate with oxygen first, keep checking the circulation, then reverse the cause and secure the airway." },
    { answer: "Loss of the pulse, an obstructed airway that cannot be cleared, a reversible drug cause, or a valid decision not to attempt resuscitation." },
  ],
  twist: {
    change: "When the airway is opened the woman takes a slow, snoring gasp every 15 seconds or so, and no carotid pulse can be felt.",
    consequence: "Agonal gasps without a pulse mean cardiac arrest. Start chest compressions at once at 30 compressions to 2 ventilations, attach a defibrillator and follow advanced life support; naloxone can be given but must not delay CPR.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the heart continues to beat for a few minutes after breathing stops, and why it then slows.",
      prompt: "Where is the oxygen coming from?",
      keyPoints: ["Oxygen reserve in the functional residual capacity and on haemoglobin", "Circulation continues to deliver it", "Reserve is used within minutes", "Myocardial hypoxia and acidosis cause bradycardia, then arrest"],
      model: "When ventilation stops, the circulation keeps drawing oxygen from the gas left in the lungs and from haemoglobin. This reserve covers only a few minutes of resting consumption. Once it is spent, the heart muscle becomes hypoxic and acidotic, the rate falls, and pulseless electrical activity or asystole follows.",
      rule: "Apnoea becomes cardiac arrest within minutes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old with Guillain-Barré syndrome has a weak voice and cough. He is using his neck muscles to breathe and his abdomen moves inward as he breathes in. Oxygen saturation is 96% on air.",
      prompt: "What is about to happen, and which measurement should be followed?",
      keyPoints: ["Respiratory muscle failure is imminent", "Paradoxical abdominal movement shows diaphragm weakness", "Saturation is falsely reassuring and falls late", "Serial forced vital capacity; early critical care review"],
      model: "Impending respiratory arrest from respiratory muscle weakness. Oxygen saturation stays normal until late, so serial forced vital capacity is followed and critical care is involved before he tires.",
      answerLabel: "Impending neuromuscular respiratory failure",
      rule: "In weakness, measure vital capacity, not saturation.",
    },
    q3: {
      kind: "management",
      stem: "A man on a morphine infusion is found unresponsive and not breathing. His carotid pulse is 54 per minute. The airway has been opened and help has been called.",
      lead: "What is the next step?",
      options: [
        { text: "Ventilate with a bag-valve-mask and high-flow oxygen", why: "Correct. He needs oxygen delivered to his lungs now; naloxone follows." },
        { text: "Start chest compressions", why: "He has a definite pulse; compressions are for cardiac arrest or doubt about the pulse.", errorType: "discrimination" },
        { text: "Apply a non-rebreathe mask at 15 litres per minute", why: "A mask delivers nothing to a person who is not breathing.", errorType: "mechanism" },
        { text: "Give naloxone and wait for it to work", why: "Minutes without ventilation will lead to cardiac arrest.", errorType: "sequencing" },
        { text: "Take an arterial blood gas", why: "Does not treat him and delays ventilation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Airway, then breathing: ventilate first, then give the antidote, checking the pulse every minute.",
      rule: "Not breathing with a pulse: bag him.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A woman collapses in the outpatient waiting room. She is unresponsive. With her airway open she makes a slow, noisy gasp roughly every 10 seconds. You are not sure you can feel a carotid pulse.",
      lead: "What is the correct interpretation and action?",
      options: [
        { text: "Cardiac arrest: start chest compressions", why: "Correct. Agonal gasps and an uncertain pulse are treated as cardiac arrest." },
        { text: "Respiratory arrest: give rescue breaths only", why: "Requires a definite pulse and misreads the gasps.", errorType: "discrimination" },
        { text: "She is breathing: place her in the recovery position", why: "Agonal gasps are not normal breathing.", errorType: "knowledge" },
        { text: "A seizure: wait for it to end", why: "There is no convulsion, and waiting loses time.", errorType: "reading" },
        { text: "Check the pulse again for a full minute to be certain", why: "Assessment should take no more than 10 seconds.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Agonal breathing is common in the first minutes of cardiac arrest and is a frequent reason for delayed CPR.",
      rule: "Gasping and unsure of the pulse: start CPR.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 19-year-old with acute severe asthma has been wheezy and distressed for two hours. She is now quieter and drowsy. An arterial blood gas on oxygen shows pH 7.31 and PaCO2 6.4 kPa.",
      lead: "What does this result mean?",
      options: [
        { text: "She is tiring and at risk of respiratory arrest; call critical care now", why: "Correct. In acute asthma the PaCO2 should be low; a raised value means ventilatory failure." },
        { text: "She is improving because she is less distressed", why: "A quiet, drowsy patient with rising carbon dioxide is exhausted.", errorType: "reading" },
        { text: "The carbon dioxide is raised because she was given too much oxygen", why: "Oxygen-induced hypercapnia is a feature of chronic lung disease, not acute asthma.", errorType: "mechanism" },
        { text: "The result is within normal limits for an anxious patient", why: "Anxiety lowers PaCO2; a value above 6 kPa with acidosis is abnormal.", errorType: "threshold" },
        { text: "Repeat the gas in four hours before acting", why: "She may arrest long before then.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A normal or high PaCO2 in an asthma attack is a near-fatal feature: the patient can no longer sustain the work of breathing.",
      rule: "Rising carbon dioxide in asthma means imminent arrest.",
      safetyCritical: true,
    },
  },
  levels: {
    "Blocked airway, depressed drive or failing muscles": { beginner: "Blocked airway, no signal to breathe, or tired muscles" },
    "Warning phase: drowsiness, exhaustion, slow or laboured breathing": { beginner: "Warning signs: drowsy, worn out, breathing badly" },
    "Breathing stops while the heart still beats": { beginner: "Breathing stops, heart still beating" },
    "Oxygen stores run down within minutes": { beginner: "Spare oxygen runs out in minutes" },
    "No chest movement, cyanosis, pulse present": { beginner: "Chest still, lips blue, pulse present" },
    "Falling oxygen saturation, rising carbon dioxide, acidosis": { beginner: "Oxygen falls and waste gas builds up" },
    "Hypoxic heart slows": { beginner: "The heart slows" },
    "Cardiac arrest and hypoxic brain injury": { beginner: "The heart stops and the brain is harmed" },
  },
  enquiry: {
    opening: "An anaesthetist can stop a patient breathing for several minutes with no fall in oxygen saturation. On a ward, the same pause can kill.",
    questions: [
      {
        question: "Why does breathing oxygen beforehand buy so much time?",
        status: "established",
        answer: {
          beginner: "Normally the air left in the lungs is mostly nitrogen, which is no use. Breathing pure oxygen for a few minutes swaps it for oxygen, so the lungs hold a much bigger reserve.",
          student: "The functional residual capacity is about 2.5 litres in an adult, of which only about a fifth is oxygen on room air. After breathing 100% oxygen it is nearly all oxygen, multiplying the store several-fold and extending the time before desaturation from a minute or two to several minutes in a healthy adult.",
          advanced: "The benefit is much smaller when functional residual capacity is reduced (obesity, pregnancy, lying flat, lung disease) or oxygen consumption is high (children, sepsis), and saturation then falls steeply once it begins. Carbon dioxide still accumulates, so pre-oxygenation delays hypoxia but does not replace ventilation.",
        },
        discriminate: "Measure time from the onset of apnoea to a set fall in saturation with and without pre-oxygenation in groups with different lung volumes.",
        limits: "Figures quoted are for healthy adults and are illustrative; sick patients on a ward have far less reserve.",
        claims: ["RESP-RA-010"],
      },
    ],
  },
  sources: [S.rcukBls2025, S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-RA-010", text: "Control of breathing, causes of respiratory arrest, warning signs, oxygen stores and the time course of desaturation in apnoea, progression to bradycardia and non-shockable cardiac arrest, agonal breathing, respiratory muscle failure in neuromuscular disease, hypercapnia in exhausted asthma, and the physiology of pre-oxygenation (figures illustrative). Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-RA-001", text: "RCUK 2025 adult ALS (airway and ventilation in cardiac arrest): start with basic airway techniques and progress stepwise according to skill; highest feasible inspired oxygen; optimise bag-mask seal, using a two-person technique if needed, each breath over 1 second to visible chest rise, avoiding hypo- and hyperventilation. Tracheal intubation only by rescuers with a high success rate (over 95% within two attempts), with continuous waveform capnography (a sustained ETCO2 trace excludes oesophageal placement); videolaryngoscopy is preferred where immediately available. With a tracheal tube or supraglottic airway ventilate at 10 per minute without pausing compressions. If standard airway strategies fail, trained rescuers should perform surgical cricothyroidotomy.", source: "rcuk-als-2025", locator: "Airway and ventilation", review: "unreviewed" },
    { id: "RESP-RA-002", text: "If a person is unresponsive with abnormal breathing, assume cardiac arrest and start chest compressions as soon as possible, at 100 to 120 per minute and 5 to 6 cm deep; with rescue breaths, use 30 compressions to 2 breaths and avoid over-ventilation.", source: "rcuk-bls-2025", locator: "Guidelines: chest compressions", review: "unreviewed" },
    { id: "RESP-RA-020", text: "Calling for help; airway opening manoeuvres; simultaneous breathing and pulse check for up to 10 seconds; bag-valve-mask ventilation with oxygen at about 10 breaths per minute with a pulse check about every minute; CPR if the pulse is absent or in doubt; airway adjuncts; reversal of causes including naloxone; intubation and critical care; front-of-neck access; observation after naloxone; review afterwards. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
