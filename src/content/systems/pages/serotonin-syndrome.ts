import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Serotonin syndrome (serotonin toxicity). Fast-pass teaching draft written from general UK teaching.
 * Not clinically reviewed; management not checked against guidance.
 */
export const serotoninSyndrome: TopicPage = {
  slug: "serotonin-syndrome",
  vignette: {
    text:
      "A 45-year-old woman taking sertraline for depression was prescribed tramadol for back pain this morning. By the evening she is restless and anxious, sweating, with diarrhoea and a racing heart. Her pupils are dilated, her reflexes are brisk, and tapping her ankle sets off repeated rhythmic jerking of the foot. Her eyes flick from side to side.",
    question: "Why did the new painkiller tip her over, and which sign on examination is the most useful clue?",
    reveal:
      "Serotonin syndrome: tramadol adds serotonergic activity to an SSRI, overstimulating 5-HT receptors. It develops within hours with neuromuscular excitation (clonus, hyperreflexia, tremor), autonomic overactivity and agitation. Inducible or ocular clonus is the key sign. Stop the serotonergic drugs and give supportive care with benzodiazepines; severe cases need intensive care.",
  },
  summary: {
    beginner:
      "Serotonin syndrome happens when too much of the brain chemical serotonin builds up, usually because two medicines that raise it are taken together. People become agitated, sweaty and shaky, with jerking muscles and a fast heart. Mild cases settle within a day of stopping the medicines; severe cases are an emergency.",
    student:
      "Serotonin toxicity: a predictable, dose-related (Type A) excess of central and peripheral serotonergic activity, typically from combining serotonergic drugs (SSRIs, SNRIs, MAOIs, tricyclics, tramadol, fentanyl, linezolid, triptans, lithium, St John's wort, MDMA) or overdose. Onset within hours. Triad: neuromuscular excitation (clonus, hyperreflexia, tremor, rigidity in severe cases, legs more than arms), autonomic instability (hyperthermia, sweating, tachycardia, mydriasis, diarrhoea) and altered mental state (agitation, confusion). Diagnosis is clinical (Hunter criteria). Management: stop the drugs, supportive care, benzodiazepines; cyproheptadine (a 5-HT2A antagonist) on specialist advice; severe hyperthermia needs ICU with sedation, paralysis and ventilation.",
    advanced:
      "Toxicity is a spectrum rather than an idiosyncratic syndrome, which is why some prefer 'serotonin toxicity'. Severe hyperthermia and rigidity are linked mainly to 5-HT2A stimulation. Long-acting MAO inhibition and drugs with long half-lives (fluoxetine) can sustain risk for weeks after stopping, which matters when switching antidepressants.",
  },
  normal: {
    beginner: "Serotonin is a chemical messenger that affects mood, muscle tone, body temperature and the gut.",
    student:
      "Serotonin (5-HT) is released at synapses and cleared by reuptake (SERT) and monoamine oxidase. It modulates mood, spinal motor neurons, thermoregulation and gut motility.",
    advanced: "Multiple 5-HT receptor subtypes mediate different effects; 5-HT1A and 5-HT2A activation dominate the toxic picture.",
  },
  keyPoints: [
    "Two or more serotonergic drugs plus agitation, sweating and clonus within hours: serotonin syndrome.",
    "Clonus (inducible, ocular) and hyperreflexia, worse in the legs, are the key signs.",
    "Differs from NMS: rapid onset, clonus and hyperreflexia rather than lead-pipe rigidity.",
    "Stop serotonergic drugs; benzodiazepines; cyproheptadine on specialist advice.",
    "Severe hyperthermia is life-threatening: ICU, sedation, paralysis and ventilation.",
  ],
  mechanism: [
    {
      id: "drugs",
      kind: "trigger",
      label: "Combination, dose increase or overdose of serotonergic drugs",
      why: {
        beginner: "Two medicines that both raise serotonin, or too much of one, push levels too high.",
        student: "Mechanisms: more release (MDMA, amphetamines), less reuptake (SSRIs, SNRIs, tricyclics, tramadol), less breakdown (MAOIs, linezolid), direct agonism (triptans) or enhanced response (lithium).",
      },
      claims: ["PHARM-SS-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "Excess synaptic serotonin",
      from: [{ id: "drugs", verb: "by blocking clearance or boosting release causes", type: "causes" }],
      predict: "Why is combining an MAOI with an SSRI particularly dangerous?",
      why: {
        beginner: "Serotonin builds up between nerve cells.",
        student: "Blocking both reuptake and breakdown removes both routes of clearance, so concentrations rise steeply.",
      },
      claims: ["PHARM-SS-010"],
    },
    {
      id: "receptors",
      kind: "process",
      label: "Overstimulation of 5-HT1A and 5-HT2A receptors",
      from: [{ id: "excess", verb: "leads to", type: "causes" }],
      why: "Central and peripheral receptors are overstimulated; 5-HT2A activity is linked to severe toxicity and hyperthermia.",
      uncertain: true,
      claims: ["PHARM-SS-010"],
    },
    {
      id: "neuromuscular",
      kind: "sign",
      label: "Clonus, hyperreflexia, tremor, myoclonus",
      from: [{ id: "receptors", verb: "at spinal motor neurons causes", type: "causes" }],
      why: {
        beginner: "Muscles twitch and jerk and the reflexes are very brisk, especially in the legs.",
        student: "Inducible, spontaneous or ocular clonus and hyperreflexia, more marked in the lower limbs; rigidity appears in severe cases.",
      },
      claims: ["PHARM-SS-010"],
    },
    {
      id: "autonomic",
      kind: "symptom",
      label: "Agitation, sweating, tachycardia, mydriasis, diarrhoea",
      from: [{ id: "receptors", verb: "centrally and in the gut causes", type: "causes" }],
      why: "Autonomic overactivity and mental status change: anxiety, agitation, confusion, flushing, shivering, increased bowel sounds.",
      claims: ["PHARM-SS-010"],
    },
    {
      id: "hyperthermia",
      kind: "process",
      label: "Muscle hyperactivity drives hyperthermia",
      from: [{ id: "neuromuscular", verb: "generates heat, causing", type: "causes" }],
      why: {
        beginner: "Constant muscle activity heats the body.",
        student: "The fever is from muscle activity, not a hypothalamic set-point change, so antipyretics do not help; cooling, sedation and paralysis do.",
      },
      claims: ["PHARM-SS-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "No diagnostic test: raised CK, acidosis in severe cases",
      from: [{ id: "hyperthermia", verb: "is reflected by", type: "reveals" }],
      why: "Serotonin levels are not useful. Bloods show complications: raised CK, metabolic acidosis, rising creatinine, raised transaminases, DIC.",
      claims: ["PHARM-SS-010", "PHARM-SS-020"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Rhabdomyolysis, seizures, renal failure, DIC",
      from: [{ id: "hyperthermia", verb: "if uncontrolled leads to", type: "risk" }],
      why: "Severe toxicity with high temperature can be fatal.",
      claims: ["PHARM-SS-010"],
    },
  ],
  mindMap: [
    { label: "Culprit drugs", items: ["SSRIs and SNRIs", "MAOIs", "Tricyclics", "Tramadol and fentanyl", "Linezolid", "Triptans", "Lithium", "St John's wort", "MDMA"] },
    { label: "Triad", items: ["Neuromuscular excitation", "Autonomic instability", "Altered mental state"] },
    { label: "Key signs", items: ["Inducible clonus", "Ocular clonus", "Hyperreflexia", "Mydriasis", "Diaphoresis"] },
    { label: "Treatment", items: ["Stop drugs", "Benzodiazepines", "Cyproheptadine", "Cooling", "ICU, paralysis, ventilation"] },
    { label: "Differentials", items: ["NMS", "Anticholinergic toxicity", "Malignant hyperthermia", "Sepsis", "Withdrawal states"] },
  ],
  presentation: {
    symptoms: [
      { text: "Agitation, anxiety and restlessness within hours of a new serotonergic drug or dose rise", node: "autonomic", presents: ["agitation", "feeling-anxious"], claims: ["PHARM-SS-010"] },
      { text: "Diarrhoea and sweating", node: "autonomic", presents: ["diarrhoea"] },
      { text: "Confusion", node: "autonomic", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Inducible or ocular clonus, hyperreflexia, tremor (legs more than arms)", node: "neuromuscular", presents: ["involuntary-movements", "tremor"], claims: ["PHARM-SS-010"] },
      { text: "Tachycardia, dilated pupils, flushing", node: "autonomic", presents: ["palpitations"] },
      { text: "High temperature with rigidity in severe cases", node: "hyperthermia", presents: ["fever"] },
    ],
    labs: [
      { text: "Raised CK, metabolic acidosis, rising creatinine", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis: full drug history (including over-the-counter, herbal and recreational) and neurological examination for clonus",
        shows: {
          beginner: "Which medicines were combined and whether the muscles jerk.",
          student: "Serotonergic exposure plus clonus or hyperreflexia with agitation, sweating or fever meets the Hunter criteria.",
        },
        node: "neuromuscular",
        claims: ["PHARM-SS-020"],
      },
      { test: "Temperature, ECG, U&E, CK, blood gas, glucose", shows: "Severity and complications.", node: "labs", claims: ["PHARM-SS-020"] },
    ],
    confirmatory: [
      { test: "Paracetamol and salicylate levels if overdose is possible", shows: "Co-ingestion.", node: "drugs", claims: ["PHARM-SS-020"] },
    ],
    definitive: [
      { test: "Exclude mimics when uncertain: cultures, CT head, lumbar puncture", shows: "Sepsis, meningitis or encephalitis.", node: "autonomic", claims: ["PHARM-SS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop all serotonergic drugs; ABCDE; IV fluids; seek TOXBASE or poisons advice", claims: ["PHARM-SS-020"] },
    ],
    firstLine: [
      { action: "Benzodiazepines for agitation, tremor and muscle activity; avoid physical restraint, which worsens heat production", claims: ["PHARM-SS-020"] },
    ],
    definitive: [
      { action: "Moderate cases: cyproheptadine (5-HT2A antagonist, oral or via nasogastric tube) on specialist advice; active cooling", claims: ["PHARM-SS-020"] },
    ],
    escalation: [
      { action: "Severe hyperthermia or rigidity: ICU for sedation, neuromuscular paralysis (non-depolarising agent) and ventilation; antipyretics are not effective", claims: ["PHARM-SS-020"] },
      { action: "On recovery: review the prescribing that caused it, allow washout before switching antidepressants, and document the interaction", claims: ["PHARM-SS-020"] },
    ],
  },
  reasoning: [
    { answer: "Serotonin is cleared by reuptake and monoamine oxidase and modulates mood, muscle tone, temperature and gut." },
    { answer: "Combined or excess serotonergic drugs overwhelm clearance and overstimulate 5-HT receptors." },
    { answer: "Neuromuscular excitation, autonomic overactivity and agitation; muscle activity drives dangerous hyperthermia." },
    { answer: "Within hours: agitation, sweating, diarrhoea, tachycardia, mydriasis, clonus and hyperreflexia." },
    { answer: "Neuroleptic malignant syndrome, anticholinergic toxicity, malignant hyperthermia, sepsis, encephalitis, alcohol or benzodiazepine withdrawal." },
    { answer: "Rising temperature, rigidity, seizures, reduced consciousness." },
    { answer: "Remove the cause, reduce muscle activity with sedation, block 5-HT2A if needed, and cool." },
    { answer: "Severity: mild cases settle with stopping and observation; severe ones need paralysis and ventilation." },
  ],
  twist: {
    change: "The same patient instead has hot, dry, flushed skin, absent bowel sounds, urinary retention and normal reflexes after a tricyclic overdose.",
    consequence: "Dry skin and reduced bowel sounds point to anticholinergic toxicity rather than serotonin syndrome, which causes sweating, diarrhoea and clonus; ECG for QRS widening becomes the priority.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an SSRI combined with an MAOI can cause severe serotonin toxicity.",
      prompt: "What are the two main ways serotonin is cleared?",
      keyPoints: ["SSRI blocks reuptake", "MAOI blocks breakdown", "Both clearance routes lost", "Synaptic serotonin rises steeply", "5-HT2A overstimulation drives severe toxicity"],
      model: "Serotonin is cleared by reuptake into the neuron and by monoamine oxidase. An SSRI blocks reuptake and an MAOI blocks breakdown, so both routes fail and synaptic serotonin rises steeply, overstimulating 5-HT receptors and causing severe toxicity with hyperthermia.",
      rule: "Block both exits, serotonin floods.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on citalopram takes ecstasy at a festival. He is agitated, sweating and hot, with jerking legs and brisk reflexes.",
      prompt: "What is the diagnosis and the first two steps?",
      keyPoints: ["Serotonin syndrome", "MDMA releases serotonin on top of SSRI", "Stop serotonergic drugs", "Benzodiazepines and cooling"],
      model: "Serotonin syndrome from MDMA plus an SSRI. Stop serotonergic agents, give benzodiazepines and cool; escalate if temperature or rigidity rises.",
      answerLabel: "Serotonin syndrome",
      rule: "Clonus plus serotonergic drug: serotonin syndrome.",
    },
    q3: {
      kind: "discrimination",
      stem: "A patient on several medicines has fever, agitation and tachycardia.",
      lead: "Which finding most favours serotonin syndrome over neuroleptic malignant syndrome?",
      options: [
        { text: "Inducible clonus and hyperreflexia with onset over hours", why: "Correct. NMS has lead-pipe rigidity, reduced reflexes and onset over days." },
        { text: "Lead-pipe rigidity developing over several days", why: "Typical of NMS.", errorType: "discrimination" },
        { text: "Raised creatine kinase", why: "Can occur in both.", errorType: "discrimination" },
        { text: "Fever", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Recent start of haloperidol", why: "Points to NMS.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Rapid onset and clonus: serotonin syndrome.",
      rule: "Fast and jerky: serotonin.",
    },
    q4: {
      kind: "management",
      stem: "A woman with moderate serotonin syndrome remains agitated with clonus despite stopping her medicines and receiving a benzodiazepine.",
      lead: "Which drug may be considered on specialist advice?",
      options: [
        { text: "Cyproheptadine", why: "Correct. A 5-HT2A antagonist used in moderate toxicity." },
        { text: "Bromocriptine", why: "A dopamine agonist with serotonergic activity; used in NMS, may worsen serotonin syndrome.", errorType: "discrimination" },
        { text: "Paracetamol for the fever", why: "Fever is from muscle activity; antipyretics are ineffective.", errorType: "mechanism" },
        { text: "Haloperidol for agitation", why: "Risks NMS and impairs heat loss.", errorType: "application" },
        { text: "Physical restraint", why: "Increases muscle activity and heat.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stop drugs, benzodiazepines, then cyproheptadine if needed.",
      rule: "Serotonin syndrome antidote: cyproheptadine.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man on phenelzine (an MAOI) needs antibiotic treatment.",
      lead: "Which antibiotic carries a recognised risk of serotonin syndrome in this setting?",
      options: [
        { text: "Linezolid", why: "Correct. Linezolid is a weak MAO inhibitor." },
        { text: "Amoxicillin", why: "Not serotonergic.", errorType: "knowledge" },
        { text: "Doxycycline", why: "Not serotonergic.", errorType: "knowledge" },
        { text: "Nitrofurantoin", why: "Not serotonergic.", errorType: "knowledge" },
        { text: "Trimethoprim", why: "Not serotonergic; its main interaction risks are hyperkalaemia and folate antagonism.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Linezolid and methylene blue inhibit MAO and can precipitate serotonin toxicity.",
      rule: "Linezolid is a hidden MAOI.",
    },
  },
  levels: {
    "Combination, dose increase or overdose of serotonergic drugs": { beginner: "Too many serotonin-raising medicines" },
    "Excess synaptic serotonin": { beginner: "Serotonin builds up" },
    "Overstimulation of 5-HT1A and 5-HT2A receptors": { beginner: "Serotonin receptors are overworked" },
    "Clonus, hyperreflexia, tremor, myoclonus": { beginner: "Jerking muscles and brisk reflexes" },
    "Agitation, sweating, tachycardia, mydriasis, diarrhoea": { beginner: "Restless, sweaty, fast heart" },
    "Muscle hyperactivity drives hyperthermia": { beginner: "Busy muscles overheat the body" },
    "No diagnostic test: raised CK, acidosis in severe cases": { beginner: "Bloods show complications only" },
    "Rhabdomyolysis, seizures, renal failure, DIC": { beginner: "Dangerous complications" },
  },
  enquiry: {
    opening: "Millions take an SSRI with an occasional triptan for migraine, yet serious serotonin toxicity from that pair seems rare.",
    questions: [
      {
        question: "How real is the risk of serotonin syndrome when an SSRI is combined with a triptan?",
        status: "debated",
        answer: {
          beginner: "Warnings exist, but serious problems from this pair appear uncommon. Doctors weigh the benefit for migraine against a small risk.",
          student: "Regulatory warnings were based on case reports, many of which did not meet strict criteria. Triptans act mainly at 5-HT1B and 1D receptors, not the 5-HT2A receptors linked to severe toxicity. Many clinicians continue the combination with counselling.",
          advanced: "Case-report pharmacovigilance cannot give incidence, and diagnostic criteria differ (Sternbach versus Hunter), inflating counts. Large cohort data suggest serious toxicity is rare, but the absolute risk is not well quantified.",
        },
        discriminate: "A large cohort comparing confirmed serotonin toxicity in SSRI users with and without triptans, applying strict criteria.",
        limits: "Mild cases are rarely reported and severe ones are rare, so both ends of the spectrum are poorly measured.",
        claims: ["PHARM-SS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PHARM-SS-010", text: "Serotonin synthesis, release, reuptake and breakdown; serotonergic drug classes and mechanisms; 5-HT1A and 5-HT2A receptor roles; triad of neuromuscular excitation, autonomic instability and altered mental state; clonus and hyperreflexia predominantly in the legs; hyperthermia from muscle activity; complications; distinction from NMS and anticholinergic toxicity; Hunter criteria; debate on SSRI-triptan risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHARM-SS-020", text: "Clinical diagnosis with full drug history and examination for clonus; temperature, ECG, U&E, CK, blood gas, glucose; paracetamol and salicylate levels if overdose possible; exclusion of mimics; stop serotonergic drugs; poisons advice; benzodiazepines and avoidance of restraint; cyproheptadine on specialist advice; cooling; ICU with sedation, paralysis and ventilation for severe hyperthermia; antipyretics ineffective; washout before switching antidepressants. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
