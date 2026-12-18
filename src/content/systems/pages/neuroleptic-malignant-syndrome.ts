import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neuroleptic malignant syndrome. Fast-pass teaching draft written from general UK teaching.
 * Not clinically reviewed; management not checked against guidance.
 */
export const neurolepticMalignantSyndrome: TopicPage = {
  slug: "neuroleptic-malignant-syndrome",
  vignette: {
    text:
      "A 32-year-old man on a psychiatric ward was started on an antipsychotic injection five days ago for an acute psychotic episode, and the dose was increased yesterday. Today he is confused, sweating heavily and stiff all over, with a temperature of 39.8 °C, a pulse of 124 and a labile blood pressure. His limbs resist passive movement evenly throughout the range.",
    question: "What links the new medicine to the fever and stiffness, and which blood test will be strikingly abnormal?",
    reveal:
      "Neuroleptic malignant syndrome: dopamine D2 blockade causes 'lead-pipe' rigidity, hyperthermia, autonomic instability and altered consciousness, developing over days. Creatine kinase is markedly raised from muscle breakdown. Stop the antipsychotic, cool, rehydrate, and escalate to high-dependency care; dantrolene or bromocriptine may be used with specialist advice.",
  },
  summary: {
    beginner:
      "Neuroleptic malignant syndrome is a rare but dangerous reaction to medicines that block dopamine, mostly antipsychotics. The muscles go very stiff, the temperature rises, the heart rate and blood pressure swing, and the person becomes confused. It needs emergency hospital care and stopping the medicine.",
    student:
      "Neuroleptic malignant syndrome (NMS): idiosyncratic reaction to dopamine antagonists (typical and atypical antipsychotics, also metoclopramide and prochlorperazine) or to abrupt withdrawal of dopaminergic drugs (levodopa) in Parkinson's disease. Develops over days, usually soon after starting or increasing a dose. Tetrad: hyperthermia, lead-pipe rigidity, autonomic instability, altered mental state. Creatine kinase (CK) markedly raised; leukocytosis; acute kidney injury (AKI) from rhabdomyolysis. Management: stop the causative drug (or restart dopaminergic therapy), supportive care with cooling and IV fluids, benzodiazepines for agitation, and dantrolene or bromocriptine in severe cases. Distinguish from serotonin syndrome (rapid onset, clonus and hyperreflexia).",
    advanced:
      "The leading model is acute central D2 blockade in the hypothalamus (thermoregulation), nigrostriatal pathway (rigidity) and spinal cord, with sympathoadrenal hyperactivity; it does not explain why only a minority of exposed patients are affected. Risk rises with high-potency agents, rapid escalation, parenteral and depot use, dehydration and previous NMS. Rechallenge after recovery is possible with caution, a delay and a low-potency agent.",
  },
  normal: {
    beginner: "Dopamine is a brain chemical that helps control movement, body temperature and alertness.",
    student:
      "Nigrostriatal dopamine permits smooth movement; hypothalamic dopamine helps set the thermoregulatory point and heat loss; dopaminergic pathways modulate sympathetic tone.",
    advanced: "Antipsychotic effect needs only partial striatal D2 occupancy; extrapyramidal effects increase as occupancy rises further.",
  },
  keyPoints: [
    "Antipsychotic or other dopamine blocker plus fever, lead-pipe rigidity, autonomic instability and confusion: NMS.",
    "Onset over days, often soon after starting or raising a dose.",
    "Creatine kinase is markedly raised; watch for rhabdomyolysis and AKI.",
    "Stop the drug, cool, rehydrate, escalate; dantrolene or bromocriptine with specialist advice.",
    "Also occurs on abrupt withdrawal of levodopa in Parkinson's disease.",
  ],
  mechanism: [
    {
      id: "drug",
      kind: "trigger",
      label: "Dopamine antagonist started or increased, or dopaminergic drug withdrawn",
      why: {
        beginner: "Starting or raising an antipsychotic, or suddenly stopping Parkinson's medicines, removes dopamine's effect.",
        student: "High-potency typicals (haloperidol) carry most risk but atypicals and antiemetics (metoclopramide) also cause it; risk factors include rapid escalation, parenteral or depot use, dehydration, agitation and previous NMS.",
      },
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "d2",
      kind: "process",
      label: "Abrupt central D2 receptor blockade",
      from: [{ id: "drug", verb: "causes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Dopamine signals are suddenly switched off in several brain areas at once.",
        student: "Blockade in the hypothalamus, basal ganglia and spinal cord; why only some exposed people are affected is not known.",
      },
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "rigidity",
      kind: "sign",
      label: "Generalised lead-pipe rigidity and bradykinesia",
      from: [{ id: "d2", verb: "in the basal ganglia produces", type: "causes" }],
      why: {
        beginner: "Muscles become stiff like a lead pipe, evenly throughout movement.",
        student: "Severe extrapyramidal rigidity, sometimes with tremor, dysphagia and mutism; reflexes are normal or reduced, unlike serotonin syndrome.",
      },
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "heat",
      kind: "process",
      label: "Heat production rises and heat loss fails",
      from: [
        { id: "rigidity", verb: "sustained contraction generates heat, and", type: "causes" },
        { id: "d2", verb: "hypothalamic blockade impairs heat loss, so", type: "worsens" },
      ],
      predict: "Why does paracetamol do little for this fever?",
      why: {
        beginner: "Stiff muscles make heat while the brain's thermostat cannot shed it.",
        student: "The fever is not prostaglandin-driven, so antipyretics help little; physical cooling is needed.",
      },
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "autonomic",
      kind: "symptom",
      label: "Hyperthermia, sweating, tachycardia, labile blood pressure, confusion",
      from: [{ id: "heat", verb: "with sympathetic overactivity causes", type: "causes" }],
      why: "Autonomic instability (tachycardia, labile blood pressure, diaphoresis, incontinence) and altered mental state from confusion to coma.",
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Markedly raised creatine kinase, leukocytosis",
      from: [{ id: "rigidity", verb: "muscle breakdown is shown by", type: "reveals" }],
      why: {
        beginner: "A muscle enzyme leaks into the blood in large amounts.",
        student: "CK is typically very high; also leukocytosis, raised transaminases, low iron, metabolic acidosis and myoglobinuria.",
      },
      claims: ["PHARM-NMS-010", "PHARM-NMS-020"],
    },
    {
      id: "rhabdo",
      kind: "complication",
      label: "Rhabdomyolysis and acute kidney injury",
      from: [{ id: "ck", verb: "leads to", type: "risk" }],
      why: "Myoglobin damages renal tubules; hyperkalaemia and acidosis follow.",
      claims: ["PHARM-NMS-010"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Aspiration, thromboembolism, DIC, death",
      from: [{ id: "autonomic", verb: "if untreated can progress to", type: "risk" }],
      why: "Immobility, dysphagia, hyperthermia and autonomic collapse; mortality is substantially lower with early recognition.",
      claims: ["PHARM-NMS-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Typical antipsychotics", "Atypical antipsychotics", "Metoclopramide", "Prochlorperazine", "Levodopa withdrawal"] },
    { label: "Tetrad", items: ["Hyperthermia", "Lead-pipe rigidity", "Autonomic instability", "Altered mental state"] },
    { label: "Tests", items: ["CK", "U&E", "WCC", "LFTs", "Myoglobinuria", "Blood gas"] },
    { label: "Treatment", items: ["Stop drug", "Cooling", "IV fluids", "Benzodiazepine", "Dantrolene", "Bromocriptine"] },
    { label: "Differentials", items: ["Serotonin syndrome", "Malignant hyperthermia", "Sepsis or encephalitis", "Anticholinergic toxicity", "Heat stroke"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever and heavy sweating after starting or increasing an antipsychotic", node: "autonomic", presents: ["fever"], claims: ["PHARM-NMS-010"] },
      { text: "Confusion, drowsiness or mutism", node: "autonomic", presents: ["confusion-acute-and-chronic"] },
      { text: "Stiffness and difficulty swallowing", node: "rigidity", presents: ["swallowing-problems"] },
    ],
    signs: [
      { text: "Lead-pipe rigidity with normal or reduced reflexes", node: "rigidity", claims: ["PHARM-NMS-010"] },
      { text: "Tachycardia and labile blood pressure", node: "autonomic", presents: ["high-blood-pressure"] },
      { text: "Hyperthermia", node: "heat" },
    ],
    labs: [
      { text: "Markedly raised CK and leukocytosis", node: "ck" },
      { text: "Rising creatinine, hyperkalaemia, myoglobinuria", node: "rhabdo", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from drug history and the tetrad; full set of observations",
        shows: {
          beginner: "The story of a new medicine plus stiffness and fever.",
          student: "Recent dopamine antagonist exposure with rigidity and hyperthermia; time course over days.",
        },
        node: "drug",
        claims: ["PHARM-NMS-020"],
      },
      { test: "CK, U&E, LFTs, FBC, CRP, blood gas, urinalysis for blood without red cells", shows: "Muscle breakdown, AKI, acidosis, myoglobinuria.", node: "ck", claims: ["PHARM-NMS-020"] },
    ],
    confirmatory: [
      { test: "Blood and urine cultures, chest radiograph", shows: "Look for sepsis as a cause or complication.", node: "autonomic", claims: ["PHARM-NMS-020"] },
    ],
    definitive: [
      { test: "CT head and lumbar puncture when the diagnosis is uncertain", shows: "Exclude encephalitis, meningitis or structural brain disease.", node: "d2", claims: ["PHARM-NMS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop the antipsychotic or other dopamine antagonist (or restart the withdrawn dopaminergic drug); ABCDE assessment", claims: ["PHARM-NMS-020"] },
      { action: "Active cooling and IV fluids; monitor urine output, electrolytes and CK", claims: ["PHARM-NMS-020"] },
    ],
    firstLine: [
      { action: "Benzodiazepine for agitation and rigidity; thromboprophylaxis; manage hyperkalaemia and AKI", claims: ["PHARM-NMS-020"] },
    ],
    definitive: [
      { action: "Moderate to severe cases: dantrolene (muscle relaxant) and/or bromocriptine (dopamine agonist) with specialist advice", claims: ["PHARM-NMS-020"] },
    ],
    escalation: [
      { action: "High-dependency or intensive care for severe hyperthermia, autonomic instability, airway risk or renal failure; renal replacement therapy if needed. After recovery, psychiatric review of the antipsychotic plan with a delayed, cautious rechallenge", claims: ["PHARM-NMS-020"] },
    ],
  },
  reasoning: [
    { answer: "Dopamine controls smooth movement, thermoregulation and autonomic tone." },
    { answer: "Sudden D2 blockade (or loss of dopaminergic drive) disrupts all three in susceptible people." },
    { answer: "Rigid muscles generate heat that cannot be lost; muscle breaks down and the kidneys suffer." },
    { answer: "Over days: rigidity, fever, sweating, swinging blood pressure and confusion after a dopamine blocker." },
    { answer: "Serotonin syndrome, malignant hyperthermia, sepsis, encephalitis, anticholinergic toxicity, heat stroke, lethal catatonia." },
    { answer: "Very high temperature, rising CK with AKI, reduced consciousness, aspiration risk." },
    { answer: "Remove the cause, cool and hydrate, protect the kidneys, and add specific drugs if severe." },
    { answer: "Severity, cause (blocker versus levodopa withdrawal) and the need for future antipsychotic treatment." },
  ],
  twist: {
    change: "Instead, the man started an SSRI and tramadol yesterday and within hours develops fever, agitation, dilated pupils, hyperreflexia and lower-limb clonus.",
    consequence: "Rapid onset with clonus and hyperreflexia points to serotonin syndrome, not NMS: stop the serotonergic drugs and give supportive care, with cyproheptadine considered on specialist advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a drug acting on dopamine receptors can cause a high fever.",
      prompt: "Think about heat production and heat loss.",
      keyPoints: ["D2 blockade in basal ganglia causes rigidity", "Sustained contraction produces heat", "Hypothalamic blockade impairs heat loss", "Not prostaglandin-mediated, so antipyretics are ineffective"],
      model: "Blocking D2 receptors in the basal ganglia causes intense rigidity, and continuously contracting muscle produces heat. Blockade in the hypothalamus impairs thermoregulation and heat loss. The fever is not driven by prostaglandins, so paracetamol is of little use and physical cooling is needed.",
      rule: "Stiff muscles make heat; a blocked thermostat keeps it.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with Parkinson's disease is admitted nil by mouth for surgery and her levodopa is not given. Two days later she is rigid, febrile and confused with a very high CK.",
      prompt: "What has happened?",
      keyPoints: ["Abrupt withdrawal of dopaminergic therapy", "NMS-like syndrome (parkinsonism-hyperpyrexia)", "Restart dopaminergic therapy by an alternative route", "Supportive care"],
      model: "Abrupt levodopa withdrawal has caused an NMS-like syndrome. Restart dopaminergic treatment urgently (via nasogastric tube or a transdermal agonist) and give supportive care.",
      answerLabel: "NMS-like syndrome from levodopa withdrawal",
      rule: "Parkinson's medicines are time-critical.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which feature best distinguishes neuroleptic malignant syndrome from serotonin syndrome?",
      lead: "Choose one.",
      options: [
        { text: "Lead-pipe rigidity developing over days with reduced reflexes", why: "Correct. Serotonin syndrome develops over hours with hyperreflexia and clonus." },
        { text: "Fever", why: "Present in both.", errorType: "discrimination" },
        { text: "Tachycardia", why: "Present in both.", errorType: "discrimination" },
        { text: "Confusion", why: "Present in both.", errorType: "discrimination" },
        { text: "Ocular and inducible clonus", why: "Typical of serotonin syndrome.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Rigidity and slow onset suggest NMS; clonus, hyperreflexia and rapid onset suggest serotonin syndrome.",
      rule: "Slow and stiff: NMS. Fast and jerky: serotonin.",
    },
    q4: {
      kind: "management",
      stem: "A patient with suspected NMS has been taken off haloperidol. Temperature remains very high and CK is rising.",
      lead: "Which drug is used as a specific treatment in severe cases?",
      options: [
        { text: "Dantrolene", why: "Correct. Reduces muscle calcium release, rigidity and heat production (bromocriptine is an alternative)." },
        { text: "Haloperidol at a lower dose", why: "Continuing the cause worsens NMS.", errorType: "mechanism" },
        { text: "Cyproheptadine", why: "Used in serotonin syndrome.", errorType: "discrimination" },
        { text: "Metoclopramide for nausea", why: "Another dopamine antagonist; can worsen NMS.", errorType: "mechanism" },
        { text: "Paracetamol alone", why: "Antipyretics are ineffective for this fever.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Stop the culprit, cool, hydrate; dantrolene or bromocriptine when severe.",
      rule: "NMS: stop, cool, dantrolene or bromocriptine.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A man on an antipsychotic is febrile, rigid and confused.",
      lead: "Which blood test most supports NMS?",
      options: [
        { text: "Markedly raised creatine kinase", why: "Correct. Reflects muscle breakdown from rigidity." },
        { text: "Raised prolactin", why: "Common on antipsychotics; not diagnostic.", errorType: "discrimination" },
        { text: "Low white cell count", why: "Leukocytosis is typical.", errorType: "knowledge" },
        { text: "Raised TSH", why: "Not relevant.", errorType: "application" },
        { text: "Raised serum lithium", why: "Only relevant if he takes lithium.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "CK is typically very high in NMS.",
      rule: "Rigid and febrile: check the CK.",
    },
  },
  levels: {
    "Dopamine antagonist started or increased, or dopaminergic drug withdrawn": { beginner: "A dopamine-blocking medicine is started" },
    "Abrupt central D2 receptor blockade": { beginner: "Dopamine signals switch off" },
    "Generalised lead-pipe rigidity and bradykinesia": { beginner: "Very stiff, slow muscles" },
    "Heat production rises and heat loss fails": { beginner: "The body overheats" },
    "Hyperthermia, sweating, tachycardia, labile blood pressure, confusion": { beginner: "Fever, sweating, racing heart, confusion" },
    "Markedly raised creatine kinase, leukocytosis": { beginner: "Muscle enzyme very high" },
    "Rhabdomyolysis and acute kidney injury": { beginner: "Muscle breakdown hurts the kidneys" },
    "Aspiration, thromboembolism, DIC, death": { beginner: "Life-threatening complications" },
  },
  enquiry: {
    opening: "Thousands take the same antipsychotic at the same dose, yet only a very few develop NMS.",
    questions: [
      {
        question: "Why does neuroleptic malignant syndrome strike only a small minority of people exposed to dopamine blockers?",
        status: "unknown",
        answer: {
          beginner: "Nobody fully knows. Being dehydrated, agitated, given a rapidly increased dose or an injection raise the risk, and some people may be more sensitive by nature.",
          student: "Situational risk factors (dehydration, agitation, rapid escalation, parenteral routes, high-potency agents) are recognised; previous NMS raises risk on re-exposure, suggesting individual susceptibility. No reliable predictive test exists.",
          advanced: "Candidate explanations include D2 receptor gene variants, sympathoadrenal dysregulation and a muscle-level vulnerability overlapping with malignant hyperthermia; evidence is from small case series and none is established.",
        },
        discriminate: "Would genotyping a large cohort before antipsychotic treatment find variants that predict NMS beyond clinical risk factors?",
        limits: "NMS is rare, so studies are small, retrospective and prone to diagnostic misclassification.",
        claims: ["PHARM-NMS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PHARM-NMS-010", text: "Dopamine antagonists and levodopa withdrawal as causes; risk factors; D2 blockade model and its limits; tetrad of hyperthermia, lead-pipe rigidity, autonomic instability and altered mental state; onset over days; raised CK, leukocytosis, rhabdomyolysis and AKI; complications; distinction from serotonin syndrome and other differentials; unknown basis of individual susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHARM-NMS-020", text: "Clinical diagnosis; CK, U&E, LFTs, FBC, blood gas, urinalysis; cultures and chest radiograph; CT and lumbar puncture when uncertain; stop the causative drug or restart dopaminergic therapy; cooling and IV fluids; benzodiazepines; thromboprophylaxis; dantrolene or bromocriptine in severe cases with specialist advice; HDU or ICU; delayed cautious rechallenge. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
