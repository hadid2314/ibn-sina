import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperthermia (heat exhaustion, heat stroke, drug-induced) and accidental hypothermia. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Neuroleptic malignant syndrome and serotonin syndrome have their own pages.
 */
export const hyperthermiaAndHypothermia: TopicPage = {
  slug: "hyperthermia-and-hypothermia",
  vignette: {
    text:
      "On a hot, humid day a 19-year-old runner collapses near the end of a half marathon. He is confused and agitated, his skin is hot, his pulse is 140 per minute and his blood pressure 90/50 mmHg. A rectal temperature reads 41.2 °C. Later the same week, an 84-year-old man is found on his kitchen floor on a winter morning after a fall; he is drowsy, cold to touch, with a pulse of 40 per minute, and an ordinary thermometer will not register.",
    question: "Why does a body that normally holds its core temperature within a narrow range fail in both directions, and why are both men confused?",
    reveal:
      "The runner has exertional heat stroke: heat production outstripped heat loss, core temperature rose above 40 °C and the brain began to fail. He needs immediate whole-body cooling, ideally cold water immersion. The older man has accidental hypothermia after a long lie: heat loss outstripped production, and cooling slows the brain, heart and metabolism. He needs a low-reading thermometer, gentle handling, cardiac monitoring and rewarming matched to severity.",
  },
  summary: {
    beginner:
      "The body keeps its core temperature close to 37 °C. If it gets too hot (hyperthermia), as in heat stroke, or too cold (hypothermia), for example after lying on a cold floor or falling into cold water, the brain, heart and other organs stop working properly. Too hot needs fast cooling; too cold needs careful warming. Both can kill.",
    student:
      "Hypothermia is a core temperature below 35 °C: mild 32 to 35 °C (shivering, confusion), moderate 28 to 32 °C (shivering stops, drowsiness, bradycardia, atrial fibrillation), severe below 28 °C (coma, risk of ventricular fibrillation and asystole). Risks: older age, alcohol and drugs, immersion, immobility after falls, hypothyroidism, hypoglycaemia, sepsis. ECG: bradycardia, J (Osborn) waves, prolonged intervals. Treatment: low-reading core thermometer, gentle handling, remove wet clothes, passive then active external and, in severe cases, active internal or extracorporeal rewarming. Hyperthermia: heat exhaustion (core temperature usually below 40 °C, normal mental state, fatigue, headache, nausea) versus heat stroke (usually above 40 °C with central nervous system dysfunction), a medical emergency treated by immediate cooling. Drug-induced hyperthermia includes malignant hyperthermia (volatile anaesthetics, suxamethonium; treated with dantrolene), neuroleptic malignant syndrome, serotonin syndrome and sympathomimetic toxicity (MDMA, cocaine, amfetamines).",
    advanced:
      "Fever is a regulated rise in the hypothalamic set point; hyperthermia is a failure of heat balance with an unchanged set point, so antipyretics do not work. Heat stroke triggers a systemic inflammatory response from gut barrier leak (endotoxaemia) and direct cellular heat injury, leading to rhabdomyolysis, AKI, liver failure and DIC that can progress after cooling. In hypothermia, the cold heart is irritable and refractory to defibrillation and drugs; prolonged resuscitation with extracorporeal rewarming can give good neurological outcomes because cold protects the brain.",
  },
  normal: {
    beginner: "A thermostat in the brain keeps the core near 37 °C by sweating, shivering and changing skin blood flow.",
    student:
      "The hypothalamus integrates core and skin temperature. Heat is lost by radiation, conduction, convection and evaporation of sweat; it is gained by metabolism, shivering, non-shivering thermogenesis and behaviour (clothing, shelter).",
    advanced: "Evaporation is the only route for losing heat when air temperature exceeds skin temperature, and humidity limits it; wind and water greatly increase heat loss by convection and conduction.",
  },
  keyPoints: [
    "Hypothermia: core below 35 °C; mild 32 to 35, moderate 28 to 32, severe below 28 °C. Use a low-reading thermometer.",
    "Handle hypothermic patients gently; the cold heart readily fibrillates.",
    "Heat stroke: core temperature usually above 40 °C with confusion, seizures or coma. Cool first, investigate second.",
    "Cold water immersion is the fastest way to cool exertional heat stroke; paracetamol does not help.",
    "Malignant hyperthermia under anaesthesia: stop the trigger and give dantrolene.",
  ],
  mechanism: [
    {
      id: "imbalance",
      kind: "trigger",
      label: "Heat gain exceeds loss, or heat loss exceeds production",
      why: {
        beginner: "Hard exercise in hot weather or certain drugs make too much heat; cold water, cold floors and wind take heat away too fast.",
        student: "Hyperthermia: exertion, high humidity, heatwaves in older people, anticholinergics, sympathomimetics, malignant hyperthermia. Hypothermia: immersion, exposure, long lie after a fall, alcohol, hypothyroidism, sepsis.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "hot",
      kind: "process",
      label: "Core temperature rises: cellular heat injury",
      from: [{ id: "imbalance", verb: "when heat gain wins causes", type: "causes" }],
      predict: "A runner with heat stroke is given paracetamol and has no fall in temperature. Why?",
      why: {
        beginner: "Above about 40 °C proteins in cells start to break down and the brain stops working properly.",
        student: "The hypothalamic set point is normal, so antipyretics do not act; heat denatures proteins, opens the gut barrier and triggers systemic inflammation.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "hotcomp",
      kind: "compensation",
      label: "Sweating and skin vasodilatation",
      from: [{ id: "hot", verb: "triggers", type: "compensates" }],
      why: {
        beginner: "The body sweats and sends blood to the skin to lose heat, which can drain fluid and lower blood pressure.",
        student: "Fluid and salt loss and skin vasodilatation cause heat exhaustion; sweating may persist in exertional heat stroke and stop in classic heat stroke.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "cold",
      kind: "process",
      label: "Core temperature falls: metabolism and conduction slow",
      from: [{ id: "imbalance", verb: "when heat loss wins causes", type: "causes" }],
      why: {
        beginner: "Cold slows everything down: thinking, breathing and the heartbeat.",
        student: "Shivering protects until around 32 °C and then fails; enzyme activity, cerebral metabolism and myocardial conduction slow; cold diuresis causes volume depletion.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "cns",
      kind: "sign",
      label: "Confusion, agitation or coma",
      from: [
        { id: "hot", verb: "affects the brain, causing", type: "causes" },
        { id: "cold", verb: "depresses the brain, causing", type: "causes" },
      ],
      why: {
        beginner: "Both too hot and too cold muddle thinking and can lead to unconsciousness.",
        student: "CNS dysfunction defines heat stroke. In hypothermia, confusion and apathy progress to coma; paradoxical undressing can occur.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG J waves and bradycardia; CK and creatinine rise",
      from: [
        { id: "cold", verb: "shows on the ECG as", type: "reveals" },
        { id: "hot", verb: "shows in bloods as", type: "reveals" },
      ],
      why: "Hypothermia: bradycardia, J (Osborn) waves, prolonged PR, QRS and QT, atrial fibrillation. Heat stroke: raised creatine kinase, AKI, deranged liver tests and coagulation.",
      claims: ["GM-THRM-020"],
    },
    {
      id: "hotcx",
      kind: "complication",
      label: "Rhabdomyolysis, AKI, liver failure, DIC",
      from: [{ id: "hot", verb: "if prolonged leads to", type: "risk" }],
      why: {
        beginner: "Muscles break down, kidneys and liver fail, and blood stops clotting properly.",
        student: "Damage is proportional to how high and how long the temperature stays raised; multi-organ dysfunction can progress for days.",
      },
      claims: ["GM-THRM-010"],
    },
    {
      id: "coldcx",
      kind: "complication",
      label: "Ventricular fibrillation, asystole, afterdrop",
      from: [{ id: "cold", verb: "below about 28 °C risks", type: "risk" }],
      why: {
        beginner: "A very cold heart can stop or quiver, especially if the patient is moved roughly.",
        student: "The cold myocardium is irritable and refractory to defibrillation and drugs; rewarming can cause hypotension and electrolyte shifts.",
      },
      claims: ["GM-THRM-010"],
    },
  ],
  mindMap: [
    { label: "Hyperthermia causes", items: ["Exertional heat stroke", "Classic heat stroke in heatwaves", "Malignant hyperthermia", "Neuroleptic malignant syndrome", "Serotonin syndrome", "MDMA, cocaine, amfetamines", "Anticholinergics", "Thyroid storm"] },
    { label: "Hypothermia causes", items: ["Immersion", "Exposure", "Long lie after a fall", "Alcohol and drugs", "Hypothyroidism", "Hypoglycaemia", "Sepsis"] },
    { label: "Hypothermia grades", items: ["Mild 32 to 35 °C", "Moderate 28 to 32 °C", "Severe below 28 °C"] },
    { label: "Cooling", items: ["Cold water immersion", "Evaporative cooling with fans", "Ice packs to groin and axillae", "Cold IV fluids", "Dantrolene for malignant hyperthermia"] },
    { label: "Rewarming", items: ["Remove wet clothes", "Blankets and warm environment", "Forced warm air", "Warmed IV fluids", "Extracorporeal rewarming"] },
  ],
  presentation: {
    symptoms: [
      { text: "Collapse during exertion in the heat, or in an older person during a heatwave", node: "hot", presents: ["blackouts-and-faints"], claims: ["GM-THRM-010"] },
      { text: "Headache, nausea, fatigue, muscle cramps (heat exhaustion)", node: "hotcomp", presents: ["headache", "nausea", "muscle-pain-myalgia"] },
      { text: "Found cold after a fall or exposure", node: "cold", presents: ["falls", "immobility"] },
      { text: "Confusion or reduced consciousness", node: "cns", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness", "agitation"] },
    ],
    signs: [
      { text: "Hot skin, core temperature usually above 40 °C, tachycardia, hypotension", node: "hot", presents: ["fever", "low-blood-pressure"] },
      { text: "Cold skin, shivering (mild) or no shivering (moderate to severe), bradycardia, slow breathing", node: "cold" },
      { text: "Seizures in heat stroke", node: "cns", presents: ["fits-seizures"] },
      { text: "Cardiac arrest", node: "coldcx", presents: ["cardiorespiratory-arrest"] },
    ],
    labs: [
      { text: "J waves, bradycardia, atrial fibrillation on ECG", node: "ecg" },
      { text: "Raised CK, creatinine, transaminases; prolonged clotting", node: "hotcx", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Core temperature (rectal, oesophageal or bladder; low-reading thermometer in hypothermia)",
        shows: {
          beginner: "A proper deep body temperature; ordinary ear or mouth readings can be badly wrong.",
          student: "Grades hypothermia and confirms heat stroke. Do not delay cooling in suspected heat stroke to get a reading.",
        },
        node: "imbalance",
        claims: ["GM-THRM-001", "GM-THRM-020"],
      },
      { test: "ECG and cardiac monitoring; capillary glucose", shows: "Arrhythmias and J waves; hypoglycaemia as a cause or effect.", node: "ecg", claims: ["GM-THRM-020"] },
    ],
    confirmatory: [
      { test: "Blood gas, U&E, CK, liver function, coagulation, FBC, lactate", shows: "Rhabdomyolysis, AKI, liver injury, DIC, acidosis, potassium shifts.", node: "hotcx", claims: ["GM-THRM-020"] },
    ],
    definitive: [
      { test: "Tests for the cause: thyroid function, toxicology, blood cultures, CT head if injury or no improvement", shows: "Hypothyroidism, drugs, sepsis or head injury behind the temperature disturbance.", node: "imbalance", claims: ["GM-THRM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Heat stroke: ABCDE and immediate whole-body cooling, ideally cold water immersion for exertional heat stroke, otherwise evaporative cooling with fans and water spray plus ice packs; stop when core temperature falls to around 39 °C to avoid overshoot", claims: ["GM-THRM-001", "GM-THRM-020"] },
      { action: "Hypothermia: ABCDE, handle gently and keep horizontal, remove wet clothing, insulate, cardiac monitoring, check glucose", claims: ["GM-THRM-020"] },
    ],
    firstLine: [
      { action: "Hypothermia: rewarm according to severity: passive external (blankets, warm room) for mild; active external (forced warm air) and warmed IV fluids for moderate", claims: ["GM-THRM-020"] },
      { action: "Hyperthermia: IV fluids for volume depletion, benzodiazepines for agitation or seizures, avoid antipyretics in heat stroke; stop causative drugs; dantrolene for malignant hyperthermia", claims: ["GM-THRM-020"] },
    ],
    definitive: [
      { action: "Treat complications and the cause: rhabdomyolysis and AKI with fluids and monitoring, correct electrolytes and coagulopathy; treat sepsis, hypothyroidism or intoxication; investigate falls and social circumstances in older people", claims: ["GM-THRM-020"] },
    ],
    escalation: [
      { action: "Severe hypothermia or arrest: critical care; extracorporeal rewarming in cardiac arrest or instability; refer early to an extracorporeal rewarming centre if heart rate is under 45, systolic pressure under 90 mmHg, ventricular arrhythmia or core temperature under 30 °C; in cardiac arrest no further shocks after three until above 30 °C, adrenaline withheld below 30 °C and given every 6 to 10 minutes at 30 to 35 °C; continue resuscitation until rewarmed. Heat stroke with organ failure: critical care support", claims: ["GM-THRM-001", "GM-THRM-020"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus balances heat gain and loss to hold the core near 37 °C." },
    { answer: "Heat gain or loss overwhelms the compensatory mechanisms, or drugs and illness disable them." },
    { answer: "Heat injures cells and triggers inflammation; cold slows metabolism and makes the heart irritable." },
    { answer: "Collapse in heat with hot skin and confusion; or a cold, drowsy, bradycardic patient after exposure." },
    { answer: "Fever from sepsis, meningitis or encephalitis, thyroid storm, drug toxidromes; for hypothermia, also hypoglycaemia, stroke and myxoedema." },
    { answer: "Confusion or seizures with high temperature; moderate or severe hypothermia; arrhythmia or arrest." },
    { answer: "Restore the core temperature at the right speed (fast cooling for heat stroke, matched rewarming for hypothermia) while supporting organs." },
    { answer: "A drug cause (dantrolene, stopping the agent), cardiac arrest, older age, and coexisting sepsis or trauma alter the plan." },
  ],
  twist: {
    change: "Twenty minutes into general anaesthesia with a volatile agent, a 25-year-old develops rising end-tidal CO2, tachycardia, muscle rigidity and a rapidly climbing temperature.",
    consequence: "This is malignant hyperthermia, an inherited defect in muscle calcium release (often RYR1) triggered by volatile agents and suxamethonium. Stop the trigger, hyperventilate with 100% oxygen, give dantrolene, cool actively, and refer the patient and family for testing.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why paracetamol lowers fever in infection but not the temperature in heat stroke.",
      prompt: "Compare the hypothalamic set point in each.",
      keyPoints: ["Fever: pyrogens raise the set point via prostaglandin E2", "Paracetamol lowers prostaglandin production and the set point", "Heat stroke: set point normal, heat balance has failed", "Only physical cooling helps"],
      model: "In fever, pyrogens raise the hypothalamic set point through prostaglandin E2, so lowering prostaglandin production lowers temperature. In heat stroke the set point is normal and the body simply cannot shed heat, so antipyretics do nothing and physical cooling is required.",
      rule: "Fever is set; hyperthermia is overwhelmed.",
    },
    q2: {
      kind: "recognition",
      stem: "An 88-year-old woman is found at home after lying on the floor overnight. She is drowsy, not shivering, pulse 38 per minute. The ECG shows a positive deflection at the end of each QRS complex.",
      prompt: "What is the diagnosis and its likely grade?",
      keyPoints: ["Long lie and cold", "Shivering has stopped", "Bradycardia and J waves", "Moderate hypothermia (28 to 32 °C) likely", "Confirm with low-reading core thermometer"],
      model: "Accidental hypothermia, probably moderate since shivering has stopped and she is drowsy; confirm with a low-reading core thermometer and rewarm actively with gentle handling.",
      answerLabel: "Moderate hypothermia",
      rule: "No shivering and drowsy: at least moderate.",
    },
    q3: {
      kind: "management",
      stem: "A soldier collapses during a march in hot weather, confused with a rectal temperature of 41 °C.",
      lead: "What is the most important immediate treatment?",
      options: [
        { text: "Immediate whole-body cooling, ideally cold water immersion", why: "Correct. Speed of cooling determines outcome." },
        { text: "IV paracetamol", why: "Antipyretics do not work in hyperthermia.", errorType: "mechanism" },
        { text: "CT head before treatment", why: "Delays cooling; cool first.", errorType: "sequencing" },
        { text: "Oral fluids and rest in the shade", why: "Adequate for mild heat exhaustion, not heat stroke with CNS dysfunction.", errorType: "threshold" },
        { text: "IV antibiotics only", why: "Sepsis is a differential but cooling cannot wait.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Cool first and fast; treat complications once the core temperature is coming down.",
      rule: "Heat stroke: cool first, then investigate.",
    },
    q4: {
      kind: "investigation",
      stem: "A man found outdoors in winter is unresponsive. A tympanic thermometer reads 'LO'.",
      lead: "Which is the most appropriate next measurement?",
      options: [
        { text: "Core temperature with a low-reading rectal or oesophageal probe", why: "Correct. Grades hypothermia and guides rewarming and resuscitation." },
        { text: "Repeat tympanic thermometer in 30 minutes", why: "Delays grading; standard thermometers have a limited range.", errorType: "sequencing" },
        { text: "Oral thermometer", why: "Unreliable and unsafe in reduced consciousness.", errorType: "application" },
        { text: "Axillary temperature", why: "Inaccurate measure of core temperature.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "May find a cause later; does not measure temperature.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A low-reading core thermometer is needed to grade hypothermia.",
      rule: "Cold patient: measure the core.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man is febrile at 40 °C, confused and rigid with high CK two weeks after starting haloperidol. His pupils are normal and reflexes are reduced.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Neuroleptic malignant syndrome", why: "Correct. Antipsychotic, slow onset, lead-pipe rigidity, reduced reflexes." },
        { text: "Serotonin syndrome", why: "Rapid onset with clonus, hyperreflexia and dilated pupils after serotonergic drugs.", errorType: "discrimination" },
        { text: "Malignant hyperthermia", why: "Occurs during or soon after anaesthesia with a trigger agent.", errorType: "discrimination" },
        { text: "Exertional heat stroke", why: "No exertion in heat.", errorType: "reading" },
        { text: "Anticholinergic toxicity", why: "Dry skin, urinary retention and dilated pupils; rigidity is not typical.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Drug timing, rigidity type, reflexes and pupils separate the drug-induced hyperthermias.",
      rule: "Antipsychotic plus rigidity: NMS.",
    },
  },
  levels: {
    "Heat gain exceeds loss, or heat loss exceeds production": { beginner: "Too much heat made, or too much lost" },
    "Core temperature rises: cellular heat injury": { beginner: "The body overheats and cells are damaged" },
    "Sweating and skin vasodilatation": { beginner: "Sweating and flushed skin" },
    "Core temperature falls: metabolism and conduction slow": { beginner: "The body gets too cold and slows down" },
    "Confusion, agitation or coma": { beginner: "Confused or unconscious" },
    "ECG J waves and bradycardia; CK and creatinine rise": { beginner: "Heart tracing and blood tests change" },
    "Rhabdomyolysis, AKI, liver failure, DIC": { beginner: "Muscles, kidneys, liver and clotting fail" },
    "Ventricular fibrillation, asystole, afterdrop": { beginner: "The heart can stop" },
  },
  enquiry: {
    opening: "People have been revived without brain damage after hours of cardiac arrest in severe hypothermia, something impossible at normal temperature.",
    questions: [
      {
        question: "Why does deep cold protect the brain during cardiac arrest?",
        status: "established",
        answer: {
          beginner: "Cold slows the brain's energy use so much that it can survive much longer without blood flow.",
          student: "Cerebral metabolic rate falls substantially for each degree of cooling, so oxygen stores last far longer; this is why the saying 'not dead until warm and dead' guides resuscitation in hypothermic arrest.",
          advanced: "Beyond reduced metabolism, cooling reduces excitotoxic glutamate release, free radical generation and apoptosis. Outcome is best when cooling happened before the arrest (as in immersion in icy water) rather than after it.",
        },
        discriminate: "Do patients who cooled before arrest (asphyxia-free) have better outcomes than those who arrested first and cooled later?",
        limits: "Evidence comes from case series and registries; potassium, asphyxia and trauma strongly modify outcome.",
        claims: ["GM-THRM-010"],
      },
    ],
  },
  sources: [S.rcukSpecial2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-THRM-010", text: "Hypothalamic thermoregulation and routes of heat loss; fever versus hyperthermia; causes of heat illness and hypothermia; heat exhaustion versus heat stroke (core usually above 40 °C with CNS dysfunction); cellular heat injury, gut barrier leak and systemic inflammation; rhabdomyolysis, AKI, liver failure and DIC; hypothermia grades (mild 32 to 35, moderate 28 to 32, severe below 28 °C), loss of shivering, bradycardia, J waves, myocardial irritability; drug-induced hyperthermias including malignant hyperthermia (RYR1); cerebral protection by cold. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-THRM-001", text: "Hyperthermia: measure core temperature, move to a cool place; heat syncope and exhaustion need simple external cooling and fluids; heat stroke needs the fastest active cooling, such as ice and cold-water immersion. Accidental hypothermia: check vital signs for up to 1 minute; diagnose with a low-reading core thermometer, or use Swiss staging (I conscious and shivering, 35 to 32 °C; II impaired consciousness, 32 to 28 °C; III unconscious with vital signs, 28 to 24 °C; IV no vital signs, below 24 °C). Transfer to an extracorporeal rewarming centre if heart rate under 45, systolic under 90 mmHg, ventricular arrhythmia, core under 30 °C or cardiac arrest. In arrest: delay or intermittent CPR below 28 °C if continuous CPR is not feasible; no more than three shocks until above 30 °C; adrenaline withheld below 30 °C and spaced to 6 to 10 minutes at 30 to 35 °C; one amiodarone 300 mg dose until above 30 °C.", source: "rcuk-special-circumstances-2025", locator: "Hyperthermia; accidental hypothermia", review: "unreviewed" },
    { id: "GM-THRM-020", text: "Core temperature with low-reading thermometer; ECG, glucose, blood gas, U&E, CK, liver tests, coagulation; tests for the cause; immediate whole-body cooling in heat stroke with cold water immersion for exertional cases, stopping near 39 °C; no antipyretics; benzodiazepines for agitation; dantrolene for malignant hyperthermia; gentle handling, passive and active external rewarming and warmed fluids in hypothermia; extracorporeal rewarming in arrest; withholding adrenaline below 30 °C and limiting shocks; critical care escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
