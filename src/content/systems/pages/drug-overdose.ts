import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Drug overdose: clinical assessment, safety, antidote and treatment principles, and psychosocial care.
 * Written clinically with no method detail or quantities. Fast-pass teaching draft; not clinically reviewed.
 */
export const drugOverdose: TopicPage = {
  slug: "drug-overdose",
  vignette: {
    text:
      "A 19-year-old student is brought to the emergency department by a friend who found her drowsy in her room with empty medicine packets beside her. She is rousable to voice, her breathing is slow and her pupils are small. The friend says she had been very low since a relationship ended.",
    question: "What do you do in the first few minutes, and what must happen before she leaves hospital?",
    reveal:
      "This is an intentional overdose with features of opioid toxicity. Start with an ABCDE assessment, support the airway and breathing, check glucose and give naloxone titrated to restore adequate breathing. Take a paracetamol level in every overdose, as co-ingestion is common and early paracetamol toxicity has no symptoms. Use TOXBASE for agent-specific advice. Once she is medically fit, she needs a psychosocial assessment of risk and a safety plan.",
  },
  summary: {
    beginner:
      "An overdose is taking more of a medicine or drug than the body can safely handle, either by accident or on purpose. Treatment keeps the person breathing and their heart working, uses an antidote if there is one, and, when it was deliberate, makes sure they get help with what led to it.",
    student:
      "Overdose is a common emergency presentation, often intentional and often involving more than one substance, especially paracetamol, opioids, antidepressants, benzodiazepines and alcohol. Management: ABCDE resuscitation; history from patient and others (what, when, how, with what); examine for toxidromes; ECG, glucose, U&E, LFTs, venous gas, and paracetamol and salicylate levels; consult TOXBASE or the National Poisons Information Service (NPIS). Gastric decontamination with activated charcoal only in selected early presentations with a protected airway. Specific antidotes: naloxone (opioids), acetylcysteine (paracetamol, guided by timed level and treatment line), sodium bicarbonate (tricyclic cardiotoxicity), glucagon or high-dose insulin (beta-blocker or calcium-channel blocker, specialist advice). After intentional overdose: psychosocial assessment, capacity, safeguarding and follow-up.",
    advanced:
      "Supportive care, not antidotes, saves most lives: the commonest killers are airway loss, aspiration and respiratory depression. Reported histories of what was taken are unreliable, so management follows the clinical picture and measured levels. Toxicokinetics change in overdose (saturated metabolism, delayed absorption from modified-release preparations or bezoars), so a single early level can mislead.",
  },
  normal: {
    beginner: "The liver and kidneys clear medicines at a steady rate, keeping levels in a safe range.",
    student:
      "Therapeutic doses keep drug concentrations inside the therapeutic window. Hepatic pathways (conjugation, cytochrome P450) and renal excretion clear the drug; protective stores such as hepatic glutathione detoxify reactive metabolites.",
    advanced: "Many clearance pathways are saturable, so in excess the kinetics shift from first-order towards zero-order and half-life lengthens.",
  },
  keyPoints: [
    "ABCDE first; airway and breathing kill most patients with overdose.",
    "Check capillary glucose in anyone with reduced consciousness.",
    "Paracetamol (and salicylate) level in every overdose: early paracetamol poisoning is silent.",
    "Use TOXBASE or NPIS for agent-specific management.",
    "Every intentional overdose needs a psychosocial assessment once medically fit.",
  ],
  mechanism: [
    {
      id: "ingestion",
      kind: "trigger",
      label: "Excess intake of one or more substances",
      why: {
        beginner: "This may be an accident, a recreational drug, or a deliberate act at a time of great distress.",
        student: "Intentional (self-harm), accidental (children, dosing errors, older people) or recreational; co-ingestion and alcohol are common.",
      },
      claims: ["PHARM-OD-010"],
    },
    {
      id: "distress",
      kind: "process",
      label: "Biopsychosocial context of intentional overdose",
      from: [{ id: "ingestion", verb: "when deliberate often reflects", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "People who overdose on purpose are often overwhelmed, depressed or in crisis.",
        student: "Associated with depression, personality difficulties, substance misuse, relationship loss, abuse and social stress; impulsivity is common. Not every act carries suicidal intent.",
      },
      claims: ["PHARM-OD-010"],
    },
    {
      id: "saturation",
      kind: "process",
      label: "Clearance pathways overwhelmed",
      from: [{ id: "ingestion", verb: "exceeds capacity, so", type: "causes" }],
      predict: "Why might a patient who looks well at four hours after a paracetamol overdose still be at risk of liver failure?",
      why: {
        beginner: "The body's cleaning systems are swamped and toxic products build up.",
        student: "Saturation of normal metabolism diverts drug to toxic pathways (for example paracetamol to NAPQI once glutathione is depleted); prolonged absorption extends exposure.",
      },
      claims: ["PHARM-OD-010"],
    },
    {
      id: "toxidrome",
      kind: "sign",
      label: "Toxidrome: pattern of signs by drug class",
      from: [{ id: "saturation", verb: "produces", type: "causes" }],
      why: {
        beginner: "Different drugs cause recognisable groups of signs.",
        student: "Opioid: pinpoint pupils, respiratory depression, coma. Anticholinergic: dilated pupils, dry hot skin, tachycardia, retention, delirium. Sympathomimetic: dilated pupils, sweating, hypertension, agitation. Sedative-hypnotic: drowsiness with relatively normal vital signs. Serotonergic: clonus, hyperthermia.",
      },
      claims: ["PHARM-OD-010"],
    },
    {
      id: "conscious",
      kind: "symptom",
      label: "Drowsiness, vomiting, agitation or no symptoms",
      from: [{ id: "toxidrome", verb: "is experienced as", type: "causes" }],
      why: "Symptoms range from none (early paracetamol) to coma; lack of symptoms does not mean a safe ingestion.",
      claims: ["PHARM-OD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "ECG changes, acid-base disturbance, drug levels",
      from: [{ id: "saturation", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "Heart tracing, blood gas and blood levels show which drug and how serious.",
        student: "QRS widening (tricyclics, sodium-channel blockers), QT prolongation, metabolic acidosis with raised anion gap (salicylate, toxic alcohols), hypoglycaemia, timed paracetamol level, rising ALT and INR.",
      },
      claims: ["PHARM-OD-010", "PHARM-OD-020"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Respiratory failure, arrhythmia, liver or kidney failure",
      from: [{ id: "tests", verb: "untreated progresses to", type: "risk" }],
      why: "Aspiration, hypoxic brain injury, seizures, arrhythmias, acute liver failure, rhabdomyolysis and acute kidney injury.",
      claims: ["PHARM-OD-010"],
    },
    {
      id: "repeat",
      kind: "complication",
      label: "Repeat self-harm and suicide risk",
      from: [{ id: "distress", verb: "without assessment and support raises", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Someone who has overdosed once is at higher risk of doing so again.",
        student: "Self-harm is a strong predictor of later suicide; psychosocial assessment and follow-up aim to reduce repetition.",
      },
      claims: ["PHARM-OD-010"],
    },
  ],
  mindMap: [
    { label: "First steps", items: ["ABCDE", "Glucose", "ECG", "Paracetamol and salicylate levels", "TOXBASE or NPIS"] },
    { label: "Toxidromes", items: ["Opioid", "Anticholinergic", "Sympathomimetic", "Sedative-hypnotic", "Serotonergic", "Cholinergic"] },
    { label: "Antidotes", items: ["Naloxone", "Acetylcysteine", "Sodium bicarbonate", "Glucagon", "Digoxin-specific antibody fragments", "Flumazenil (rarely)"] },
    { label: "Decontamination", items: ["Activated charcoal in selected early cases", "Whole bowel irrigation (specialist)"] },
    { label: "After medical care", items: ["Psychosocial assessment", "Capacity", "Safeguarding", "Safety plan", "Follow-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "Reported or suspected ingestion, often of more than one substance", node: "ingestion", presents: ["overdose", "poisoning"], claims: ["PHARM-OD-010"] },
      { text: "Drowsiness or coma", node: "conscious", presents: ["decreased-loss-of-consciousness"] },
      { text: "Nausea and vomiting, abdominal pain", node: "conscious", presents: ["vomiting"] },
      { text: "Low mood, hopelessness or suicidal thoughts", node: "distress", presents: ["self-harm-presentation", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Pinpoint pupils with slow breathing", node: "toxidrome" },
      { text: "Dilated pupils, tachycardia, dry skin, agitation", node: "toxidrome", presents: ["agitation"] },
      { text: "Seizures", node: "organ", presents: ["fits-seizures"] },
      { text: "Arrhythmia or hypotension", node: "organ", presents: ["palpitations", "low-blood-pressure"] },
    ],
    labs: [
      { text: "Broad QRS or long QT on ECG", node: "tests" },
      { text: "Metabolic acidosis, hypoglycaemia, hypokalaemia", node: "tests", presents: ["electrolyte-abnormalities"] },
      { text: "Timed paracetamol level above the treatment line; rising ALT and INR", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, observations, GCS and capillary glucose",
        shows: {
          beginner: "How sick the person is right now.",
          student: "Identifies airway risk, respiratory depression, shock and hypoglycaemia needing immediate treatment.",
        },
        node: "conscious",
        claims: ["PHARM-OD-020"],
      },
      { test: "12-lead ECG", shows: "QRS widening, QT prolongation, arrhythmia.", node: "tests", claims: ["PHARM-OD-020"] },
      { test: "Venous blood gas with lactate, U&E, LFTs, INR, CK", shows: "Acidosis, renal and hepatic injury, rhabdomyolysis.", node: "tests", claims: ["PHARM-OD-020"] },
    ],
    confirmatory: [
      { test: "Paracetamol and salicylate levels in every overdose, timed from ingestion", shows: "Guides acetylcysteine; detects silent co-ingestion.", node: "tests", claims: ["PHARM-OD-020"] },
      { test: "Specific levels where they change management (for example lithium, digoxin, iron, theophylline)", shows: "Severity and need for specific treatment.", node: "saturation", claims: ["PHARM-OD-020"] },
    ],
    definitive: [
      { test: "TOXBASE or NPIS consultation", shows: "Agent-specific risk assessment, monitoring period and treatment.", node: "saturation", claims: ["PHARM-OD-020"] },
      { test: "Psychosocial assessment once medically fit", shows: "Intent, risk, mental disorder, protective factors and needs.", node: "distress", claims: ["PHARM-OD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE: secure the airway, oxygen, support breathing, IV access and fluids; recovery position if no airway protection; treat seizures and hypoglycaemia", claims: ["PHARM-OD-020"] },
      { action: "Opioid toxicity with respiratory depression: naloxone titrated to adequate breathing, watching for re-sedation as it wears off", claims: ["PHARM-OD-020"] },
    ],
    firstLine: [
      { action: "Consult TOXBASE; consider activated charcoal only for a recent ingestion of an adsorbable substance in a patient who can protect the airway", claims: ["PHARM-OD-020"] },
      { action: "Specific antidote where indicated: acetylcysteine for paracetamol (per timed level and treatment line, or immediately if timing is unknown or staggered); sodium bicarbonate for tricyclic cardiotoxicity", claims: ["PHARM-OD-020"] },
    ],
    definitive: [
      { action: "Observe and monitor for the agent's risk period, including modified-release preparations; correct electrolytes and acidosis", claims: ["PHARM-OD-020"] },
      { action: "After intentional overdose: psychosocial assessment, capacity assessment if treatment is refused, safeguarding, safety plan, follow-up with GP or mental health team", claims: ["PHARM-OD-001", "PHARM-OD-020"] },
    ],
    escalation: [
      { action: "Critical care for airway protection, ventilation or cardiovascular support; specialist advice for enhanced elimination (for example haemodialysis in severe salicylate or lithium poisoning); liver unit referral for acute liver failure", claims: ["PHARM-OD-020"] },
    ],
  },
  reasoning: [
    { answer: "Drugs are cleared by saturable liver and kidney pathways that keep levels in a safe range." },
    { answer: "An excess overwhelms clearance and protective stores, or a drug acts on many receptors at once." },
    { answer: "Respiratory depression, arrhythmia, seizures and delayed organ failure, depending on the agent." },
    { answer: "History of ingestion, a recognisable toxidrome, or sometimes no symptoms at all." },
    { answer: "Head injury, hypoglycaemia, sepsis, stroke, alcohol intoxication, post-ictal state." },
    { answer: "Reduced GCS with airway risk, slow breathing, broad QRS, seizures, hyperthermia, unknown paracetamol timing." },
    { answer: "Support life first, test for silent toxins, give antidotes where they exist, then address why it happened." },
    { answer: "The agent and its toxicokinetics, the timing, co-ingestion, capacity to refuse treatment, and ongoing risk." },
  ],
  twist: {
    change: "The same young woman is fully alert with normal observations, but she cannot say when she took the tablets over the past day.",
    consequence: "A staggered or unknown-time paracetamol ingestion cannot be interpreted on the treatment nomogram, so acetylcysteine is started without waiting for the level, and bloods including LFTs and INR guide when to stop.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why paracetamol overdose can cause liver failure even though the patient feels well at first.",
      prompt: "Think about the toxic metabolite and how the liver normally deals with it.",
      keyPoints: ["Normal pathways (conjugation) saturate", "More drug goes to cytochrome P450 to make NAPQI", "Glutathione is depleted", "NAPQI binds hepatocyte proteins, causing necrosis over days", "Acetylcysteine replenishes glutathione"],
      model: "In overdose the usual conjugation pathways saturate, so more paracetamol is oxidised to the reactive metabolite NAPQI. Hepatic glutathione detoxifies it until stores run out; then NAPQI damages hepatocytes. Necrosis develops over one to three days, so early symptoms are absent. Acetylcysteine replenishes glutathione and is most effective given early.",
      rule: "Paracetamol: silent first, liver later.",
    },
    q2: {
      kind: "recognition",
      stem: "A man is found unresponsive with a respiratory rate of 6 per minute and pinpoint pupils.",
      prompt: "Which toxidrome, and what is the immediate drug treatment alongside airway support?",
      keyPoints: ["Opioid toxidrome", "Support airway and ventilate", "Naloxone titrated to breathing", "Observe for re-sedation"],
      model: "Opioid toxidrome. Open and support the airway and ventilate, give naloxone titrated to adequate breathing, and observe because naloxone may wear off before the opioid.",
      answerLabel: "Opioid toxicity: naloxone",
      rule: "Small pupils, slow breaths: naloxone.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman presents after an overdose of an antidepressant. She denies taking anything else.",
      lead: "Which blood test should still be sent?",
      options: [
        { text: "Paracetamol level", why: "Correct. Co-ingestion is common, histories are unreliable and early paracetamol poisoning has no symptoms." },
        { text: "Thyroid function", why: "Not relevant to acute toxicity.", errorType: "application" },
        { text: "Serum amylase", why: "Does not guide overdose management here.", errorType: "knowledge" },
        { text: "Blood cultures", why: "No sign of infection.", errorType: "reading" },
        { text: "No bloods; observe only", why: "Misses silent paracetamol poisoning.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Measure paracetamol (and usually salicylate) in every overdose.",
      rule: "Every overdose: paracetamol level.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "After a tricyclic antidepressant overdose a patient has a broad QRS complex and is hypotensive.",
      lead: "Which treatment is specifically indicated?",
      options: [
        { text: "Intravenous sodium bicarbonate", why: "Correct. Alkalinisation and sodium load reduce sodium-channel blockade and narrow the QRS." },
        { text: "Flumazenil", why: "Can precipitate seizures, particularly with tricyclics.", errorType: "knowledge" },
        { text: "Physostigmine as first line", why: "Not first line; risk of bradyarrhythmia with tricyclics.", errorType: "sequencing" },
        { text: "Acetylcysteine", why: "Antidote for paracetamol, not tricyclics.", errorType: "discrimination" },
        { text: "Class Ia antiarrhythmic", why: "Worsens sodium-channel blockade.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Broad QRS in tricyclic poisoning: sodium bicarbonate with specialist advice.",
      rule: "Tricyclic plus broad QRS: bicarbonate.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man is medically fit after an intentional overdose and asks to go home.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Psychosocial assessment of needs and risk before discharge", why: "Correct. Everyone after self-harm should have a psychosocial assessment and a safety plan." },
        { text: "Discharge, as he is medically fit", why: "Misses ongoing risk and needs.", errorType: "sequencing" },
        { text: "Use a risk scale score alone to decide discharge", why: "Risk tools should not be used alone to predict repetition or to decide who gets care.", errorType: "application" },
        { text: "Detain under the Mental Health Act automatically", why: "Detention depends on assessment, not on the act alone.", errorType: "threshold" },
        { text: "Arrange outpatient follow-up without speaking to him", why: "Assessment needs engagement with the patient.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Psychosocial assessment, safety planning and follow-up after any self-harm.",
      rule: "Medically fit is not the end: assess and plan.",
    },
  },
  levels: {
    "Excess intake of one or more substances": { beginner: "Too much of a drug is taken" },
    "Biopsychosocial context of intentional overdose": { beginner: "Distress behind a deliberate overdose" },
    "Clearance pathways overwhelmed": { beginner: "The body cannot clear it fast enough" },
    "Toxidrome: pattern of signs by drug class": { beginner: "Each drug causes its own pattern" },
    "Drowsiness, vomiting, agitation or no symptoms": { beginner: "Sleepy, sick, agitated or seemingly fine" },
    "ECG changes, acid-base disturbance, drug levels": { beginner: "Tests show the damage" },
    "Respiratory failure, arrhythmia, liver or kidney failure": { beginner: "Organs start to fail" },
    "Repeat self-harm and suicide risk": { beginner: "Risk of it happening again" },
  },
  enquiry: {
    opening: "Most people who survive an overdose never repeat it, yet a past episode is one of the strongest signs of later suicide.",
    questions: [
      {
        question: "Why do risk scales perform so poorly at predicting who will repeat self-harm?",
        status: "established",
        answer: {
          beginner: "Many people have the same risk factors and most never harm themselves again, so a score cannot pick out the few who will.",
          student: "Repetition and suicide are relatively rare events among many people with similar risk factors, so even good scales have low positive predictive value. Current teaching favours a needs-based psychosocial assessment and safety planning over scoring.",
          advanced: "Low base rates limit positive predictive value whatever the sensitivity; risk is also dynamic, changing over hours with intoxication, events and support. Whether specific brief interventions reduce repetition is still being studied.",
        },
        discriminate: "Does a needs-based assessment with follow-up reduce repetition compared with risk stratification in a controlled comparison?",
        limits: "Outcome studies are often small and follow-up is incomplete.",
        claims: ["PHARM-OD-010"],
      },
    ],
  },
  sources: [S.ng225, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHARM-OD-010", text: "Patterns of intentional, accidental and recreational overdose; biopsychosocial context of self-harm; saturable toxicokinetics; paracetamol metabolism to NAPQI and glutathione depletion; toxidromes; ECG and acid-base effects; complications; repetition and suicide risk; limits of risk scales. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHARM-OD-001", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PHARM-OD-020", text: "ABCDE resuscitation and glucose; ECG, venous gas, U&E, LFTs, INR, CK; paracetamol and salicylate levels in every overdose; specific levels when they change management; TOXBASE and NPIS; selective activated charcoal with a protected airway; naloxone titrated to breathing; acetylcysteine per timed level or immediately when timing is unknown or staggered; sodium bicarbonate for tricyclic cardiotoxicity; observation for the risk period; critical care and enhanced elimination; psychosocial assessment, capacity, safeguarding, safety planning and follow-up; risk tools not used alone. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
