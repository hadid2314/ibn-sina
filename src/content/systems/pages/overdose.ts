import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Overdose: how an excess of a medicine or drug harms the body, how to recognise the common dangerous patterns
 * (sedative and opioid toxicity, paracetamol liver injury, sodium-channel cardiotoxicity, salicylate toxicity), and the
 * first-hour approach: ABCDE, timed levels, poisons advice, antidotes in general terms and psychosocial assessment.
 * Teaching draft, not clinically reviewed. No doses or quantities: check the current UK reference (TOXBASE, BNF).
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const overdose: TopicPage = {
  slug: "overdose",
  vignette: {
    text:
      "A 19-year-old woman is brought to the emergency department by a friend. After an argument earlier in the day she took tablets from the household medicine cupboard; she is not sure which ones or when. She is alert and tearful, feels sick and has some vague upper abdominal discomfort. Heart rate 98 per minute, blood pressure 118/72 mmHg, respiratory rate 16 per minute, oxygen saturation 98% on air, capillary glucose normal. Pupils are normal and she has no tinnitus.",
    question: "Which drug is the most important to exclude, and what must happen before she leaves the department?",
    reveal:
      "Paracetamol must be excluded in every overdose, because early poisoning causes few or no symptoms while liver injury develops over the next days, and the antidote (acetylcysteine) works best when started early. Because the timing is unknown, she should be treated as a staggered or uncertain-time ingestion: take paracetamol and salicylate levels, liver function, INR, renal function and a venous gas, and start acetylcysteine without waiting for results, following TOXBASE advice. An ECG looks for drugs that slow cardiac conduction. Once she is medically safe, she needs a psychosocial assessment of the reason for the overdose, her current risk and her support before discharge.",
  },
  summary: {
    beginner:
      "An overdose means taking more of a medicine or drug than the body can safely handle, on purpose or by accident. Some drugs make people drowsy and slow their breathing; others, like paracetamol, can quietly damage the liver over days while the person feels well. Doctors check breathing and the heart, do blood tests for common drugs, give specific antidotes when they exist, and always talk with the person about how they are feeling and how to keep them safe.",
    student:
      "Assess ABCDE and glucose, then take a focused history (what, how much, when, with what, why) and look for a toxidrome. All overdose patients need paracetamol and salicylate levels, an ECG, urea and electrolytes, liver function, INR and a blood gas. Use TOXBASE (the UK National Poisons Information Service database) or phone the NPIS for agent-specific advice. Antidotes are named here only in general terms: acetylcysteine for paracetamol, naloxone for opioid respiratory depression, sodium bicarbonate for sodium-channel blocker cardiotoxicity, urinary alkalinisation or haemodialysis for severe salicylate poisoning. Check doses in the current UK reference. Every deliberate overdose needs a psychosocial (mental health) assessment and a capacity assessment if the person refuses treatment.",
    advanced:
      "History is often unreliable, and mixed ingestions (with alcohol) are common, so investigations and observation are driven by the worst plausible agent. Activated charcoal is only useful early, for a drug it binds, in a patient who can protect their airway. Naloxone can unmask withdrawal or a co-ingested stimulant and is shorter acting than many opioids, so the patient may sedate again. A normal paracetamol level does not exclude toxicity when the time of ingestion is uncertain or the ingestion was staggered; transaminases and INR guide continuation.",
  },
  normal: {
    beginner: "The liver and kidneys normally break down and remove medicines so their levels stay in a safe range.",
    student:
      "At therapeutic doses, drugs are absorbed, distributed, metabolised (largely in the liver, through conjugation and cytochrome P450 pathways) and excreted by the kidneys, keeping plasma concentration within the therapeutic window. Protective pathways, such as glutathione conjugation of reactive metabolites, have spare capacity.",
    advanced:
      "In overdose, saturable pathways switch from first-order to zero-order kinetics, minor toxic pathways take a larger share, protective stores deplete, and absorption may be prolonged (modified-release preparations, bezoars, drugs that slow gut motility).",
  },
  keyPoints: [
    "ABCDE and glucose first; then what, how much, when, with what and why.",
    "Check paracetamol and salicylate levels in every overdose, even if the person denies taking them.",
    "Use TOXBASE or the National Poisons Information Service for agent-specific advice; check doses in the current UK reference.",
    "Unknown or staggered timing: start acetylcysteine without waiting for the level.",
    "Every deliberate overdose needs a psychosocial assessment before discharge; assess capacity if treatment is refused.",
  ],
  mechanism: [
    {
      id: "ingest",
      kind: "trigger",
      label: "More drug taken than the body can safely clear",
      why: {
        beginner: "A larger amount of a medicine or drug enters the body than the liver and kidneys can deal with safely.",
        student: "Intentional or accidental ingestion overwhelms metabolism and excretion; saturation and depletion of protective pathways turn normal pharmacology into toxicity.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "cns",
      kind: "process",
      label: "Opioids, benzodiazepines and alcohol depress the brainstem",
      from: [{ id: "ingest", verb: "can cause harm when", type: "causes" }],
      why: {
        beginner: "Some drugs slow the brain, so the person becomes drowsy and breathes too little.",
        student: "Mu-opioid receptor agonism in the brainstem reduces the respiratory drive to carbon dioxide; GABA-A potentiation (benzodiazepines, alcohol) adds sedation and loss of airway reflexes. The effects are additive in mixed ingestions.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "para",
      kind: "process",
      label: "Paracetamol's toxic metabolite exhausts liver glutathione",
      from: [{ id: "ingest", verb: "can cause harm when", type: "causes" }],
      predict: "Why might someone with a dangerous paracetamol overdose look well on arrival?",
      why: {
        beginner: "When too much paracetamol is broken down, a harmful by-product builds up and damages liver cells over the following days.",
        student: "Glucuronidation and sulfation saturate; more drug goes through cytochrome P450 to NAPQI (N-acetyl-p-benzoquinone imine). Once glutathione is used up, NAPQI binds hepatocyte proteins, causing centrilobular necrosis. Acetylcysteine replenishes glutathione.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "nach",
      kind: "process",
      label: "Tricyclic-type drugs block cardiac sodium channels and muscarinic receptors",
      from: [{ id: "ingest", verb: "can cause harm when", type: "causes" }],
      why: {
        beginner: "Some antidepressants and other medicines slow the heart's electrical wiring and cause a dry, hot, confused state.",
        student: "Fast sodium-channel blockade slows ventricular depolarisation (broad QRS, arrhythmia, hypotension); antimuscarinic effects give tachycardia, dilated pupils, dry skin, urinary retention and agitation; seizures can follow.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "sal",
      kind: "process",
      label: "Salicylate stimulates breathing and uncouples cell metabolism",
      from: [{ id: "ingest", verb: "can cause harm when", type: "causes" }],
      why: {
        beginner: "Too much aspirin makes people breathe fast, hear ringing in the ears and become acidic in the blood.",
        student: "Direct respiratory centre stimulation gives an early respiratory alkalosis; uncoupling of oxidative phosphorylation then produces a high anion gap metabolic acidosis, with tinnitus, vomiting, sweating and hyperthermia.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "toxid",
      kind: "sign",
      label: "Toxidrome: reduced consciousness, slow breathing, pinpoint pupils or antimuscarinic signs",
      from: [
        { id: "cns", verb: "is seen as", type: "reveals" },
        { id: "nach", verb: "is seen as", type: "reveals" },
      ],
      why: {
        beginner: "The pattern of the pupils, breathing, heart rate and skin hints at which drug was taken.",
        student: "Opioid: reduced GCS, slow shallow breathing, pinpoint pupils. Sedative: reduced GCS with near-normal pupils. Antimuscarinic: tachycardia, dilated pupils, dry flushed skin, confusion. Salicylate: rapid deep breathing, tinnitus, sweating.",
      },
      claims: ["PHP-OVD-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Timed drug levels, liver tests, INR, blood gas and ECG",
      from: [
        { id: "para", verb: "is measured by", type: "reveals" },
        { id: "sal", verb: "is measured by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show how much of some drugs is in the body and whether the liver or blood chemistry is affected; a heart tracing shows electrical slowing.",
        student: "A paracetamol level is only interpretable on the treatment nomogram from 4 hours after a single, timed ingestion. Rising ALT and INR show liver injury; a blood gas shows acid-base disturbance; the ECG shows QRS or QT prolongation.",
      },
      claims: ["PHP-OVD-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Aspiration, respiratory arrest, arrhythmia or acute liver failure",
      from: [
        { id: "cns", verb: "can cause", type: "risk" },
        { id: "nach", verb: "can cause", type: "risk" },
        { id: "para", verb: "can progress to", type: "risk" },
      ],
      why: "Loss of airway reflexes leads to aspiration; hypoventilation to hypoxic arrest; sodium-channel blockade to ventricular arrhythmia; untreated paracetamol toxicity to acute liver failure with encephalopathy, coagulopathy and hypoglycaemia, sometimes needing transplantation.",
      claims: ["PHP-OVD-010"],
    },
    {
      id: "risk",
      kind: "process",
      label: "Distress, intent and risk of repeated self-harm",
      from: [{ id: "ingest", verb: "raises the question of", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Many overdoses happen at a moment of great distress, and the person needs help with that as much as with the tablets.",
        student: "Biological (mental illness, substance use), psychological (hopelessness, impulsivity) and social (relationship conflict, debt, isolation, abuse) factors interact. Risk prediction scales do not reliably predict repetition, so assessment focuses on needs and a safety plan.",
      },
      claims: ["PHP-OVD-010", "PHP-OVD-020"],
    },
  ],
  mindMap: [
    { label: "Sedatives and opioids", items: ["Opioids (including codeine, methadone)", "Benzodiazepines", "Alcohol", "Gabapentinoids", "Z-drugs"] },
    { label: "Organ-specific toxins", items: ["Paracetamol (liver)", "Salicylate (metabolic)", "Iron (gut, metabolic)", "Lithium (kidney, brain)", "NSAIDs (kidney, gut)"] },
    { label: "Cardiotoxic", items: ["Tricyclic antidepressants", "Beta-blockers", "Calcium-channel blockers", "Digoxin", "Some antipsychotics (QT)"] },
    { label: "Stimulants", items: ["Cocaine", "Amphetamines", "MDMA", "Serotonin toxicity from mixed antidepressants"] },
    { label: "Red flags", items: ["Reduced GCS", "Respiratory depression", "Broad QRS or arrhythmia", "Seizure", "Acidosis", "Modified-release or uncertain-time ingestion", "Ongoing suicidal intent"] },
    { label: "Key tests", items: ["Capillary glucose", "Paracetamol and salicylate levels", "ECG", "Blood gas", "LFTs and INR", "U&E", "Creatine kinase if prolonged immobility"] },
  ],
  presentation: {
    symptoms: [
      { text: "What was taken, how much, when, all at once or over hours, and with alcohol or other drugs", node: "ingest", presents: ["substance-misuse"] },
      { text: "Often no symptoms early, or nausea and right upper quadrant pain later (paracetamol)", node: "para", presents: ["nausea", "vomiting"] },
      { text: "Tinnitus, vomiting and breathlessness (salicylate)", node: "sal", presents: ["tinnitus"] },
      { text: "Why: intent, planning, a note, hopelessness, ongoing thoughts of suicide, support and safeguarding concerns", node: "risk", presents: ["self-harm-presentation", "suicidal-thoughts"], claims: ["PHP-OVD-020"] },
    ],
    signs: [
      { text: "Reduced consciousness, slow breathing and pinpoint pupils", node: "toxid", presents: ["decreased-loss-of-consciousness"] },
      { text: "Tachycardia, dilated pupils, dry flushed skin, agitation or confusion", node: "toxid", presents: ["agitation", "confusion-acute-and-chronic"] },
      { text: "Rapid deep breathing, sweating, fever", node: "sal" },
      { text: "Jaundice, confusion or bleeding days later (liver failure)", node: "harm", presents: ["jaundice"] },
      { text: "Palpitations, hypotension or seizures", node: "harm", presents: ["palpitations", "fits-seizures"] },
    ],
    labs: [
      { text: "Paracetamol level above the treatment line on the nomogram, or detectable with an uncertain time", node: "bloods", claims: ["PHP-OVD-020"] },
      { text: "Raised ALT and INR; later raised creatinine, low glucose, acidosis", node: "bloods" },
      { text: "Broad QRS or long QT on ECG", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, GCS, capillary glucose and a 12-lead ECG",
        shows: {
          beginner: "Checks breathing, the heart and blood sugar straight away.",
          student: "Airway and ventilatory risk, hypoglycaemia (a reversible cause of reduced consciousness) and QRS or QT prolongation that changes treatment.",
        },
        node: "toxid",
        claims: ["PHP-OVD-020"],
      },
      { test: "Paracetamol and salicylate levels in every overdose, timed from ingestion where possible", shows: "Interpreted against TOXBASE guidance; a level taken before 4 hours after a single ingestion cannot be interpreted.", node: "bloods", claims: ["PHP-OVD-020"] },
      { test: "Urea and electrolytes, liver function, INR, venous or arterial blood gas with lactate, creatine kinase", shows: "Baseline organ function, acid-base status and anion gap, rhabdomyolysis.", node: "bloods", claims: ["PHP-OVD-020"] },
    ],
    confirmatory: [
      { test: "TOXBASE or a call to the National Poisons Information Service", shows: "Agent-specific features, observation period, thresholds for treatment and antidote doses.", node: "ingest", claims: ["PHP-OVD-020"] },
      { test: "Specific drug levels where they change treatment (for example lithium, iron, digoxin)", shows: "Severity and need for antidote or enhanced elimination.", node: "bloods", claims: ["PHP-OVD-020"] },
    ],
    definitive: [
      { test: "Repeat liver function, INR and renal function at the end of acetylcysteine treatment", shows: "Whether treatment can stop or must continue; trends toward acute liver failure.", node: "para", claims: ["PHP-OVD-020"] },
      { test: "Psychosocial assessment by a trained clinician or the liaison psychiatry team", shows: "Intent, mental state, risk factors, needs and a safety plan.", node: "risk", claims: ["PHP-OVD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE: protect the airway, support breathing, recovery position if no airway support is needed, treat hypoglycaemia, cardiac monitoring", claims: ["PHP-OVD-020"] },
      { action: "Opioid toxicity with respiratory depression: naloxone, titrated to breathing rather than full wakefulness; watch for re-sedation (check doses in the current UK reference)", claims: ["PHP-OVD-020"] },
    ],
    firstLine: [
      { action: "Paracetamol: acetylcysteine when the level is above the treatment line, or immediately if timing is uncertain or staggered or the patient presents late; follow TOXBASE", claims: ["PHP-OVD-020"] },
      { action: "Activated charcoal only if the drug binds to it, ingestion was recent, and the airway is safe; seek poisons advice", claims: ["PHP-OVD-020"] },
      { action: "Broad QRS or arrhythmia from sodium-channel blockers: sodium bicarbonate on specialist advice; avoid flumazenil in mixed or unknown overdoses", claims: ["PHP-OVD-020"] },
    ],
    definitive: [
      { action: "Severe salicylate poisoning: urinary alkalinisation, and haemodialysis for severe toxicity, on poisons and renal advice", claims: ["PHP-OVD-020"] },
      { action: "Before discharge: psychosocial assessment, a safety plan, involvement of family or carers with consent, follow-up with the GP or mental health team, and safeguarding referral if children or vulnerable adults are affected", claims: ["PHP-OVD-001", "PHP-OVD-020"] },
      { action: "If the person refuses treatment: assess capacity; act in best interests under the Mental Capacity Act if they lack it, and seek senior and psychiatric help", claims: ["PHP-OVD-020"] },
    ],
    escalation: [
      { action: "Falling GCS, airway compromise, arrhythmia, seizures or severe acidosis: critical care. Rising INR, encephalopathy or acidosis after paracetamol: discuss with a liver unit", claims: ["PHP-OVD-020"] },
    ],
  },
  reasoning: [
    { answer: "Absorption, liver metabolism with protective pathways, and renal excretion keep drug levels in the therapeutic range." },
    { answer: "Excess drug saturates metabolism and depletes protective stores, so toxic effects appear: brainstem depression, toxic metabolites, ion channel blockade or metabolic uncoupling." },
    { answer: "Respiratory depression, aspiration, arrhythmia, acidosis and delayed organ failure, especially of the liver." },
    { answer: "A history of ingestion (often unreliable), a toxidrome, or an unexplained reduced GCS, acidosis or ECG change." },
    { answer: "Common: paracetamol, opioids, benzodiazepines, alcohol, antidepressants. Dangerous: tricyclics, salicylates, calcium-channel and beta-blockers, iron, lithium, modified-release preparations. Mimics: hypoglycaemia, head injury, sepsis, stroke, post-ictal state." },
    { answer: "Reduced GCS, respiratory depression, broad QRS, seizures, acidosis, uncertain timing of paracetamol ingestion, and ongoing suicidal intent." },
    { answer: "Stabilise, test for the hidden killers, get poisons advice, give specific antidotes where they exist, then address why it happened." },
    { answer: "The time and pattern of ingestion, the drug's preparation, the levels and liver tests, and the person's mental state and capacity." },
  ],
  twist: {
    change: "The same woman is found 20 hours later, drowsy, with a respiratory rate of 7 per minute and pinpoint pupils; her paracetamol level is detectable.",
    consequence: "She now needs immediate airway support and naloxone for opioid toxicity, and acetylcysteine at once because she has presented late; the level cannot be plotted on the nomogram. Liver tests and INR decide how long treatment continues.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why paracetamol overdose damages the liver days after ingestion, and how the antidote works.",
      prompt: "What normally protects liver cells from paracetamol's reactive metabolite?",
      keyPoints: ["Main pathways (glucuronidation, sulfation) saturate", "More drug goes to cytochrome P450", "Toxic metabolite NAPQI forms", "Glutathione is depleted", "NAPQI damages hepatocytes; acetylcysteine replenishes glutathione"],
      model: "At normal doses paracetamol is mostly conjugated and excreted, and the small amount oxidised to NAPQI is detoxified by glutathione. In overdose the conjugation pathways saturate, more NAPQI is produced, glutathione is used up and NAPQI binds cell proteins, causing centrilobular necrosis that becomes evident over days. Acetylcysteine supplies the precursor to restore glutathione, so it works best given early.",
      rule: "Glutathione gone, liver gone: give acetylcysteine early.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old man is found unresponsive at home. Respiratory rate 6 per minute, oxygen saturation 86% on air, pupils pinpoint, GCS 6. Capillary glucose is normal.",
      prompt: "What is the most dangerous likely cause and the first treatment?",
      keyPoints: ["Reduced GCS", "Respiratory depression", "Pinpoint pupils", "Opioid toxidrome", "Support airway and breathing, then naloxone"],
      model: "Opioid toxicity. Open and support the airway, ventilate with a bag-valve-mask and oxygen, and give naloxone titrated to adequate breathing. Observe for re-sedation, because naloxone may wear off before the opioid, and test for co-ingested paracetamol.",
      answerLabel: "Opioid toxicity",
      rule: "Pinpoint pupils plus slow breathing: opioid until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman is confused and agitated after an overdose. Heart rate 128 per minute, pupils dilated, skin hot and dry, bladder palpable. The ECG shows a broad QRS.",
      lead: "Which drug is most likely?",
      options: [
        { text: "A tricyclic antidepressant", why: "Correct. Antimuscarinic features with sodium-channel blockade (broad QRS)." },
        { text: "An opioid", why: "Opioids cause pinpoint pupils and respiratory depression, not antimuscarinic signs.", errorType: "discrimination" },
        { text: "A benzodiazepine", why: "Causes sedation with near-normal observations and no QRS widening.", errorType: "discrimination" },
        { text: "Paracetamol", why: "Early paracetamol poisoning is usually asymptomatic.", errorType: "knowledge" },
        { text: "A selective serotonin reuptake inhibitor alone", why: "Usually less cardiotoxic; serotonin toxicity gives clonus, sweating and hyperreflexia rather than dry skin.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Hot, dry, dilated, confused and tachycardic with a broad QRS is the antimuscarinic and sodium-channel blocking pattern of tricyclic overdose.",
      rule: "Dry, dilated and a broad QRS: think tricyclic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old man says he took a mixture of tablets over the past day. He is alert with normal observations and denies taking paracetamol.",
      lead: "Which blood test is essential?",
      options: [
        { text: "Paracetamol and salicylate levels with liver function and INR", why: "Correct. Paracetamol is common, early toxicity is silent and the history is unreliable." },
        { text: "No bloods, as he denies paracetamol", why: "Histories in overdose are often incomplete; test everyone.", errorType: "application" },
        { text: "Urine drug screen only", why: "A urine screen does not measure paracetamol risk and rarely changes acute management.", errorType: "knowledge" },
        { text: "Serum lithium only", why: "Only if lithium is available to him; it does not exclude paracetamol.", errorType: "application" },
        { text: "Troponin", why: "Not a routine overdose test.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Every overdose needs paracetamol and salicylate levels; a staggered ingestion is managed according to TOXBASE, usually with acetylcysteine started straight away.",
      rule: "Every overdose: paracetamol level.",
    },
    q5: {
      kind: "management",
      stem: "A 27-year-old woman has completed acetylcysteine after an intentional overdose. Her liver tests and INR are normal. She wants to go home now.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Psychosocial assessment before discharge, with a safety plan and follow-up", why: "Correct. Every deliberate overdose needs a mental health assessment and plan." },
        { text: "Discharge, as she is medically fit", why: "Medical fitness does not address the risk of repetition or suicide.", errorType: "sequencing" },
        { text: "Detain under the Mental Health Act immediately", why: "Detention is not automatic; it follows assessment and depends on the findings.", errorType: "application" },
        { text: "Discharge with a large supply of antidepressants", why: "Medicines should be prescribed in limited quantities after an overdose.", errorType: "application" },
        { text: "Repeat the paracetamol level", why: "Treatment is complete and tests are normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Medical clearance is the start, not the end: assess mental state, intent, capacity and needs, and agree a safety plan and follow-up.",
      rule: "Medically fit is not discharge-ready.",
      safetyCritical: true,
    },
  },
  levels: {
    "More drug taken than the body can safely clear": { beginner: "Too much of a drug" },
    "Opioids, benzodiazepines and alcohol depress the brainstem": { beginner: "Some drugs slow the brain and breathing" },
    "Paracetamol's toxic metabolite exhausts liver glutathione": { beginner: "Paracetamol quietly harms the liver" },
    "Tricyclic-type drugs block cardiac sodium channels and muscarinic receptors": { beginner: "Some drugs upset the heart's wiring" },
    "Salicylate stimulates breathing and uncouples cell metabolism": { beginner: "Aspirin makes the blood acidic" },
    "Toxidrome: reduced consciousness, slow breathing, pinpoint pupils or antimuscarinic signs": { beginner: "The pattern of signs hints at the drug" },
    "Timed drug levels, liver tests, INR, blood gas and ECG": { beginner: "Blood tests and a heart tracing" },
    "Aspiration, respiratory arrest, arrhythmia or acute liver failure": { beginner: "Breathing, heart or liver can fail" },
    "Distress, intent and risk of repeated self-harm": { beginner: "The reason behind it matters" },
  },
  enquiry: {
    opening: "Two people take the same amount of paracetamol; one has severe liver injury and the other none.",
    questions: [
      {
        question: "Why does the same paracetamol overdose injure some livers much more than others?",
        status: "debated",
        answer: {
          beginner: "How quickly the liver makes the harmful by-product and how much protective store it has seem to vary between people.",
          student: "Proposed factors include glutathione stores (lower with malnutrition or chronic illness), enzyme induction by some drugs and alcohol, and the timing of treatment. Timing of acetylcysteine is the factor most clearly linked to outcome.",
          advanced: "The contribution of chronic alcohol use and enzyme-inducing drugs is contested, and UK practice has moved away from adjusting treatment thresholds for these risk factors. Genetic variation in conjugation and immune responses to injured hepatocytes are areas of active study.",
        },
        discriminate: "Measuring glutathione status, enzyme activity and the time to treatment in the same patients would separate susceptibility from delay.",
        limits: "Ingested amount and timing are self-reported and often uncertain, which blurs every comparison.",
        claims: ["PHP-OVD-010"],
      },
    ],
  },
  sources: [S.ng225, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHP-OVD-010", text: "Pharmacokinetics in overdose; opioid and sedative brainstem depression; paracetamol metabolism to NAPQI and glutathione depletion; sodium-channel and antimuscarinic toxicity of tricyclic-type drugs; salicylate respiratory stimulation and metabolic uncoupling; toxidromes; complications including aspiration, arrhythmia and acute liver failure; biopsychosocial factors in self-harm; variation in paracetamol hepatotoxicity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHP-OVD-001", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PHP-OVD-020", text: "ABCDE, glucose and ECG; paracetamol and salicylate levels in every overdose, with the level interpretable from 4 hours after a single timed ingestion; liver function, INR, renal function and blood gas; TOXBASE and National Poisons Information Service advice; naloxone titrated to breathing; acetylcysteine by nomogram or immediately for uncertain-time, staggered or late presentation; activated charcoal only when appropriate; sodium bicarbonate for sodium-channel blocker cardiotoxicity; avoiding flumazenil in mixed overdoses; urinary alkalinisation or haemodialysis for severe salicylate poisoning; psychosocial assessment, safety planning, capacity assessment and safeguarding before discharge; critical care and liver unit escalation. Doses deliberately omitted. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
