import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acid-base abnormality: the four primary disturbances, centred on metabolic acidosis.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const acidBaseAbnormality: TopicPage = {
  slug: "acid-base-abnormality",
  vignette: {
    text:
      "A 22-year-old woman with type 1 diabetes has vomited for a day and missed her insulin. She is drowsy and dry, and is taking deep, sighing breaths at 30 a minute although her chest is clear and her oxygen saturation is 99% on air. An arterial blood gas shows pH 7.12, PaCO2 2.6 kPa and bicarbonate 8 mmol/L.",
    question: "Her lungs are healthy, so why is she breathing so hard?",
    reveal:
      "A metabolic acidosis with respiratory compensation, here from diabetic ketoacidosis. Ketoacids have used up her bicarbonate, so the pH has fallen. Chemoreceptors sense the acid and drive deep, fast breathing to blow off carbon dioxide, which pulls the pH part of the way back. The anion gap is raised because the ketoacid anions are not measured. Treatment is aimed at the cause: fluid and insulin, with careful potassium replacement.",
  },
  summary: {
    beginner:
      "Blood has to stay very slightly alkaline for the body's chemistry to work. Acid is made all the time; the lungs remove it as carbon dioxide and the kidneys remove the rest. If acid builds up or is lost, breathing and the kidneys try to correct it. A blood gas test shows which way the balance has tipped and why.",
    student:
      "Normal arterial pH is 7.35 to 7.45, PaCO2 about 4.7 to 6.0 kPa and bicarbonate (HCO3) about 22 to 26 mmol/L. Read an arterial blood gas (ABG) in order: pH (acidaemia or alkalaemia), then PaCO2 and HCO3 to find the primary process, then whether the other system has compensated. Metabolic acidosis: low HCO3; split by anion gap (sodium plus potassium, minus chloride and bicarbonate). Raised gap: lactate, ketones, renal failure, toxins (salicylate, methanol, ethylene glycol). Normal gap: diarrhoea, renal tubular acidosis, large volumes of 0.9% saline. Metabolic alkalosis: high HCO3 from vomiting, diuretics or mineralocorticoid excess. Respiratory acidosis: high PaCO2 from hypoventilation. Respiratory alkalosis: low PaCO2 from hyperventilation. Treat the cause.",
    advanced:
      "Compensation never fully normalises pH and never overshoots, so a normal pH with abnormal PaCO2 and HCO3, or a PaCO2 that is not where expected for the bicarbonate, means a mixed disorder (for example salicylate poisoning: respiratory alkalosis with metabolic acidosis). Comparing the rise in anion gap with the fall in bicarbonate reveals a hidden second metabolic process. The anion gap is largely albumin, so hypoalbuminaemia hides a raised gap. The bicarbonate-centred model describes but does not fully explain; the strong ion (Stewart) approach explains hyperchloraemic acidosis after saline more directly.",
  },
  normal: {
    beginner: "The body makes acid all day. Buffers in the blood soak it up at once, the lungs breathe out carbon dioxide within minutes, and the kidneys remove acid and make new bicarbonate over days.",
    student:
      "pH is set by the ratio of bicarbonate to dissolved carbon dioxide (Henderson-Hasselbalch). Buffers act in seconds, ventilation changes PaCO2 in minutes, and the kidney reabsorbs filtered bicarbonate and excretes hydrogen ions as ammonium and titratable acid over days.",
    advanced: "Central chemoreceptors respond to cerebrospinal fluid pH, so respiratory compensation lags behind a rapid metabolic change and persists after it is corrected. Renal ammonium production is the main adaptable route of acid excretion.",
  },
  keyPoints: [
    "Read the gas in order: pH, PaCO2, bicarbonate, compensation, anion gap.",
    "pH and PaCO2 moving in opposite directions: respiratory. Moving the same way: metabolic.",
    "Raised anion gap acidosis: lactate, ketones, renal failure, toxins.",
    "Normal anion gap acidosis: bicarbonate lost from gut or kidney, or chloride given.",
    "A normal pH with abnormal PaCO2 and bicarbonate is a mixed disorder, not a normal gas.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Acid gained or bicarbonate lost",
      why: {
        beginner: "Either the body makes extra acid (as in a diabetic emergency or poor blood supply to tissues), or it loses its acid-neutraliser in diarrhoea, or the kidneys stop clearing acid.",
        student: "Added acid (lactate, ketoacids, toxins), failure of renal acid excretion, or loss of bicarbonate from the gut or the renal tubule.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "buffer",
      kind: "process",
      label: "Bicarbonate is consumed by buffering",
      from: [{ id: "cause", verb: "uses up", type: "causes" }],
      why: {
        beginner: "Bicarbonate mops up the acid and is used up doing so.",
        student: "Hydrogen ions combine with bicarbonate to form carbon dioxide and water, so plasma bicarbonate falls.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "ph",
      kind: "process",
      label: "Arterial pH falls (acidaemia)",
      from: [{ id: "buffer", verb: "lowers the ratio, so", type: "causes" }],
      predict: "Bicarbonate has halved. What must happen to PaCO2 to bring the pH back towards normal?",
      why: {
        beginner: "With less neutraliser the blood becomes more acidic.",
        student: "pH follows the ratio of bicarbonate to PaCO2; a lower bicarbonate with unchanged PaCO2 lowers pH.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "resp",
      kind: "compensation",
      label: "Hyperventilation lowers PaCO2",
      from: [{ id: "ph", verb: "stimulates chemoreceptors, driving", type: "compensates" }],
      why: {
        beginner: "The brain senses the acid and makes breathing deeper and faster to blow off carbon dioxide, which is itself an acid.",
        student: "Peripheral then central chemoreceptors increase ventilation within minutes; PaCO2 falls and pH moves back towards, but not to, normal.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "kussmaul",
      kind: "sign",
      label: "Deep sighing (Kussmaul) breathing",
      from: [{ id: "resp", verb: "is seen as", type: "causes" }],
      why: "Deep, regular, laboured breathing with clear lungs and normal oxygen saturation points to a metabolic acidosis rather than lung disease.",
      claims: ["KID-ABA-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Low pH, low bicarbonate, low PaCO2",
      from: [
        { id: "ph", verb: "is measured as", type: "reveals" },
        { id: "resp", verb: "adds a low PaCO2 to", type: "reveals" },
      ],
      why: {
        beginner: "The blood gas shows acid blood, a low level of neutraliser and low carbon dioxide from the hard breathing.",
        student: "Primary fall in bicarbonate with a secondary fall in PaCO2. A PaCO2 that is normal or high in this setting means the patient is tiring or has a second, respiratory problem.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "gap",
      kind: "lab",
      label: "Anion gap separates the causes",
      from: [{ id: "cause", verb: "is identified by", type: "reveals" }],
      why: {
        beginner: "A simple sum on the blood salts shows whether an unmeasured acid has been added.",
        student: "Added acids bring unmeasured anions (lactate, ketones, toxins, retained sulphate and phosphate) and raise the gap. Bicarbonate loss is matched by chloride retention, so the gap stays normal.",
      },
      claims: ["KID-ABA-010"],
    },
    {
      id: "potassium",
      kind: "complication",
      label: "Hyperkalaemia",
      from: [{ id: "ph", verb: "shifts potassium out of cells, risking", type: "risk" }],
      why: "Acidaemia, insulin lack and renal failure raise plasma potassium even when total body potassium is low; it falls quickly with treatment.",
      claims: ["KID-ABA-010"],
    },
    {
      id: "collapse",
      kind: "complication",
      label: "Poor cardiac contraction, arrhythmia, coma",
      from: [{ id: "ph", verb: "when severe causes", type: "risk" }],
      why: {
        beginner: "Very acid blood stops the heart and brain working properly.",
        student: "Severe acidaemia depresses myocardial contractility, blunts the response to catecholamines, causes vasodilatation and impairs consciousness.",
      },
      claims: ["KID-ABA-010"],
    },
  ],
  mindMap: [
    { label: "Raised anion gap acidosis", items: ["Lactic acidosis", "Ketoacidosis", "Renal failure", "Salicylate", "Methanol", "Ethylene glycol"] },
    { label: "Normal anion gap acidosis", items: ["Diarrhoea", "Renal tubular acidosis", "Excess 0.9% saline", "Adrenal insufficiency", "Acetazolamide", "Ureteric diversion"] },
    { label: "Metabolic alkalosis", items: ["Vomiting", "Loop and thiazide diuretics", "Primary hyperaldosteronism", "Cushing syndrome", "Hypokalaemia"] },
    { label: "Respiratory acidosis", items: ["COPD exacerbation", "Opioids and sedatives", "Neuromuscular weakness", "Obesity hypoventilation", "Life-threatening asthma"] },
    { label: "Respiratory alkalosis", items: ["Anxiety hyperventilation", "Pulmonary embolism", "Hypoxia and altitude", "Early salicylate poisoning", "Pregnancy", "Sepsis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness or 'air hunger' with a clear chest", node: "kussmaul", presents: ["breathlessness"] },
      { text: "Nausea, vomiting and abdominal pain in ketoacidosis", node: "cause", presents: ["vomiting"] },
      { text: "Drowsiness or confusion", node: "collapse", presents: ["confusion-acute-and-chronic"] },
      { text: "Tingling of the lips and fingers and carpopedal spasm in acute respiratory alkalosis", node: "ph", presents: ["altered-sensation-numbness-and-tingling"], detail: "Alkalaemia lowers ionised calcium by increasing its binding to albumin." },
    ],
    signs: [
      { text: "Deep sighing (Kussmaul) breathing", node: "kussmaul" },
      { text: "Signs of the cause: dehydration, shock, sepsis, ketotic breath", node: "cause", presents: ["dehydration", "shock-presentation"] },
      { text: "Flapping tremor, bounding pulse and drowsiness in carbon dioxide retention", node: "collapse", presents: ["decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "Low pH, low bicarbonate, low PaCO2", node: "gas", presents: ["electrolyte-abnormalities"] },
      { text: "Anion gap separates the causes", node: "gap" },
      { text: "Raised potassium with acidaemia; low potassium with alkalosis", node: "potassium" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Arterial or venous blood gas with lactate",
        shows: {
          beginner: "Shows how acid the blood is and whether the problem lies with breathing or with body chemistry.",
          student: "pH, PaCO2, bicarbonate and lactate. A venous gas is adequate for pH and bicarbonate; an arterial sample is needed to assess oxygenation and PaCO2 accurately.",
        },
        node: "gas",
        claims: ["KID-ABA-020"],
      },
      { test: "Urea and electrolytes, chloride, glucose and ketones", shows: "Renal function, potassium, the anion gap, and ketoacidosis.", node: "gap", claims: ["KID-ABA-020"] },
    ],
    confirmatory: [
      { test: "Tests for the suspected cause: salicylate and paracetamol levels, osmolar gap, urinary pH and electrolytes", shows: "Toxic alcohols raise the osmolar gap; an inappropriately alkaline urine in a normal gap acidosis suggests renal tubular acidosis.", node: "cause", claims: ["KID-ABA-020"] },
    ],
    definitive: [
      { test: "Repeat gases after treatment", shows: "The trend in pH, PaCO2 and lactate shows whether treatment of the cause is working and whether the patient is tiring.", node: "gas", claims: ["KID-ABA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess airway, breathing and circulation; give oxygen and intravenous fluid as needed and get senior help early in severe acidaemia", claims: ["KID-ABA-020"] },
      { action: "Check and treat potassium", claims: ["KID-ABA-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: fluid and insulin in ketoacidosis, restoring perfusion and treating sepsis in lactic acidosis, stopping the responsible medicine", claims: ["KID-ABA-020"] },
      { action: "Respiratory acidosis in COPD: controlled oxygen aiming for saturations of 88 to 92%, bronchodilators and steroids", claims: ["KID-ABA-020"] },
      { action: "Metabolic alkalosis from vomiting: replace volume, chloride and potassium with 0.9% sodium chloride and potassium", claims: ["KID-ABA-020"] },
    ],
    definitive: [
      { action: "Non-invasive ventilation for a respiratory acidosis that persists despite standard treatment", claims: ["KID-ABA-020"] },
      { action: "Oral sodium bicarbonate for the chronic acidosis of kidney disease or renal tubular acidosis, under specialist advice", claims: ["KID-ABA-020"] },
    ],
    escalation: [
      { action: "Critical care for worsening acidaemia, falling consciousness or tiring; renal replacement therapy for severe acidosis with kidney failure or a dialysable toxin; intravenous bicarbonate only for specific indications under senior guidance", claims: ["KID-ABA-020"] },
    ],
  },
  reasoning: [
    { answer: "Buffers, the lungs and the kidneys hold pH between 7.35 and 7.45 by keeping bicarbonate and carbon dioxide in proportion." },
    { answer: "Acid is added, bicarbonate is lost, or carbon dioxide is retained or blown off, and the ratio shifts." },
    { answer: "The other system compensates, potassium and ionised calcium shift, and severe disturbance depresses the heart and brain." },
    { answer: "Usually as the cause, with deep breathing in metabolic acidosis, drowsiness in carbon dioxide retention and tingling in acute alkalosis." },
    { answer: "For each pattern list the causes: raised gap, normal gap, metabolic alkalosis, hypoventilation, hyperventilation; then look for a mixed disorder." },
    { answer: "Very low pH, a rising PaCO2 in a breathless patient, high lactate, high potassium or reduced consciousness need immediate senior review." },
    { answer: "Treat the cause and support breathing and circulation; correcting the number with bicarbonate is rarely the answer." },
    { answer: "A PaCO2 that is not where compensation predicts means a second disorder or a tiring patient and changes the urgency." },
  ],
  twist: {
    change: "An hour later she is quieter, her breathing has slowed to 14 a minute, and a repeat gas shows pH 7.02 with PaCO2 5.4 kPa.",
    consequence: "A 'normal' PaCO2 here is a failure of compensation: she is tiring or her conscious level is falling. This is a mixed metabolic and respiratory acidosis and needs immediate critical care review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with metabolic acidosis has a low PaCO2.",
      prompt: "What senses the change, and what does the response achieve?",
      keyPoints: ["Hydrogen ions consume bicarbonate", "pH falls", "Chemoreceptors increase ventilation", "PaCO2 falls, restoring the ratio in part", "Compensation is never complete"],
      model: "Added acid is buffered by bicarbonate, which falls, and pH drops. Chemoreceptors detect the acidaemia and increase the depth and rate of breathing, so more carbon dioxide is excreted and PaCO2 falls. This moves the bicarbonate to carbon dioxide ratio, and so the pH, back towards normal but does not fully correct it.",
      rule: "pH follows the ratio; the lungs change the bottom line in minutes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man with septic shock has pH 7.21, PaCO2 3.4 kPa, bicarbonate 10 mmol/L, sodium 138, potassium 5.0, chloride 100 mmol/L.",
      prompt: "Name the disturbance and the most likely cause.",
      keyPoints: ["Acidaemia", "Low bicarbonate: metabolic", "Low PaCO2: respiratory compensation", "Anion gap raised (33)", "Lactic acidosis from poor perfusion"],
      model: "A raised anion gap metabolic acidosis with respiratory compensation. The gap is 138 plus 5, minus 100 and 10, which is 33. In septic shock the likely unmeasured anion is lactate; measure it and restore perfusion.",
      answerLabel: "Raised anion gap metabolic acidosis (lactic)",
      rule: "Low bicarbonate: work out the gap.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old man has vomited repeatedly for three days from pyloric obstruction. Gas: pH 7.52, PaCO2 6.2 kPa, bicarbonate 38 mmol/L. Potassium is 2.9 mmol/L.",
      lead: "Which is the primary acid-base disturbance?",
      options: [
        { text: "Metabolic alkalosis", why: "Correct. High pH with a high bicarbonate; the slightly raised PaCO2 is compensation." },
        { text: "Respiratory alkalosis", why: "PaCO2 would be low, not high.", errorType: "reading" },
        { text: "Respiratory acidosis", why: "The pH is alkaline; the raised PaCO2 is the compensation, not the primary change.", errorType: "mechanism" },
        { text: "Normal anion gap metabolic acidosis", why: "Bicarbonate is high, not low.", errorType: "reading" },
        { text: "Raised anion gap metabolic acidosis", why: "The pH and bicarbonate are both raised.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Loss of gastric acid and chloride, with volume depletion and hypokalaemia maintaining the alkalosis. Hypoventilation raises PaCO2 a little in compensation.",
      rule: "Vomiting: hypochloraemic, hypokalaemic metabolic alkalosis.",
    },
    q4: {
      kind: "discrimination",
      stem: "A woman has a metabolic acidosis: sodium 140, potassium 3.0, chloride 116, bicarbonate 13 mmol/L.",
      lead: "Which cause best fits?",
      options: [
        { text: "Severe diarrhoea", why: "Correct. The anion gap is normal (14) with a high chloride and low potassium: bicarbonate and potassium lost from the gut." },
        { text: "Diabetic ketoacidosis", why: "Ketoacids raise the anion gap.", errorType: "discrimination" },
        { text: "Lactic acidosis", why: "Lactate raises the anion gap.", errorType: "discrimination" },
        { text: "Methanol poisoning", why: "Toxic alcohols raise the anion gap.", errorType: "discrimination" },
        { text: "Persistent vomiting", why: "Vomiting causes a metabolic alkalosis.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Normal gap (hyperchloraemic) acidosis means bicarbonate has been lost or chloride gained. Gut loss and renal tubular acidosis are the main causes; both can lower potassium.",
      rule: "Normal gap: gut or tubule.",
      },
    q5: {
      kind: "management",
      stem: "A 72-year-old man with COPD arrives on high-flow oxygen. He is drowsy. Gas: pH 7.27, PaCO2 9.1 kPa, PaO2 14 kPa, bicarbonate 31 mmol/L.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Reduce oxygen to target saturations of 88 to 92% and repeat the gas", why: "Correct. Excess oxygen is worsening carbon dioxide retention; titrate it, treat the exacerbation and reassess for non-invasive ventilation.", },
        { text: "Remove the oxygen completely", why: "Abrupt withdrawal causes dangerous hypoxia; oxygen is titrated, not stopped.", errorType: "application" },
        { text: "Give intravenous sodium bicarbonate", why: "Does not treat hypoventilation and generates more carbon dioxide.", errorType: "mechanism" },
        { text: "Continue high-flow oxygen and observe", why: "The acidosis and drowsiness will worsen.", errorType: "sequencing" },
        { text: "Give a benzodiazepine for agitation", why: "Sedatives depress ventilation further.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Acute-on-chronic respiratory acidosis (the raised bicarbonate shows chronic retention). Controlled oxygen and treatment of the exacerbation come first; non-invasive ventilation follows if the acidosis persists.",
      rule: "Hypercapnic and acidotic: control the oxygen, then consider ventilation.",
      safetyCritical: true,
    },
  },
  levels: {
    "Acid gained or bicarbonate lost": { beginner: "Too much acid, or neutraliser lost" },
    "Bicarbonate is consumed by buffering": { beginner: "The neutraliser gets used up" },
    "Arterial pH falls (acidaemia)": { beginner: "The blood turns more acid" },
    "Hyperventilation lowers PaCO2": { beginner: "Hard breathing blows off acid" },
    "Deep sighing (Kussmaul) breathing": { beginner: "Deep, sighing breaths" },
    "Low pH, low bicarbonate, low PaCO2": { beginner: "The blood gas shows the pattern" },
    "Anion gap separates the causes": { beginner: "A sum on the salts points to the cause" },
    "Hyperkalaemia": { beginner: "Potassium in the blood rises" },
    "Poor cardiac contraction, arrhythmia, coma": { beginner: "Heart and brain start to fail" },
  },
  enquiry: {
    opening: "If the blood is too acid, giving alkali seems the obvious cure. For most acidoses it is not what helps.",
    questions: [
      {
        question: "Why is sodium bicarbonate not routinely given for lactic acidosis or ketoacidosis?",
        status: "debated",
        answer: {
          beginner: "The acid is a sign of an underlying problem. Fixing the problem clears the acid; adding alkali only changes the number for a while and can cause harm.",
          student: "Bicarbonate reacts with acid to make carbon dioxide, which must be breathed off and crosses into cells more readily than bicarbonate. It also brings a sodium load, lowers potassium and ionised calcium, and treating the cause lets lactate and ketones be metabolised back to bicarbonate anyway.",
          advanced: "Benefit has not been shown consistently for lactic acidosis or ketoacidosis, and practice varies for very severe acidaemia and for acidosis with acute kidney injury, where some clinicians do use it. Accepted uses are narrower: for example certain poisonings and bicarbonate-losing states.",
        },
        discriminate: "Does outcome improve when pH is raised with bicarbonate while the cause and its treatment are held constant?",
        limits: "Patients with the most severe acidaemia are the hardest to study, so the evidence is thinnest where the question matters most.",
        claims: ["KID-ABA-010", "KID-ABA-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-ABA-010", text: "Buffering, respiratory and renal compensation, the Henderson-Hasselbalch relationship, the anion gap and its causes, causes of the four primary disturbances, potassium and ionised calcium shifts with pH, effects of severe acidaemia, and mixed disorders. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-ABA-020", text: "Blood gas, electrolytes, lactate, glucose and ketones as first tests with cause-directed further tests; treatment directed at the cause; controlled oxygen with a saturation target of 88 to 92% and non-invasive ventilation for persisting respiratory acidosis in COPD; saline and potassium for the alkalosis of vomiting; oral bicarbonate in chronic kidney disease; restricted use of intravenous bicarbonate; renal replacement therapy and critical care for severe cases. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
