import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Wernicke encephalopathy and Korsakoff syndrome in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 * Thiamine preparations and doses follow local protocols and are not given here.
 */
export const wernickeEncephalopathyWernickeKorsakoffSyndrome: TopicPage = {
  slug: "wernicke-encephalopathy-wernicke-korsakoff-syndrome",
  vignette: {
    text:
      "A 54-year-old man who drinks heavily and has eaten little for weeks is admitted after being found wandering. He is disorientated in time and place and cannot give a clear history. He walks with his feet wide apart and staggers. His eyes do not move fully outwards on either side and there is nystagmus on looking sideways. His capillary glucose is 3.4 mmol/L and a glucose infusion is about to be put up.",
    question: "What should be given with, or before, the glucose, and why?",
    reveal:
      "Wernicke encephalopathy from thiamine deficiency. Thiamine is needed by the enzymes that burn glucose, so a glucose load in a deficient person uses up the last of it and can make the brain injury worse. He should be given high-dose intravenous thiamine at once, alongside correction of the low glucose, without waiting for tests. Untreated, he may be left with the permanent memory disorder of Korsakoff syndrome.",
  },
  summary: {
    beginner:
      "The brain needs vitamin B1 (thiamine) to turn sugar into energy. People who drink heavily or are badly malnourished can run out of it. Parts of the brain that control memory, eye movements and balance then start to fail, causing confusion, unsteady walking and eye problems. Giving thiamine into a vein quickly can reverse it. If it is missed, lasting memory loss can follow.",
    student:
      "Wernicke encephalopathy is an acute, reversible neurological emergency caused by thiamine (vitamin B1) deficiency: alcohol dependence is the commonest setting, but also malnutrition, hyperemesis, bariatric surgery, eating disorders, malignancy and prolonged vomiting. Classic triad: confusion, ataxia and ophthalmoplegia or nystagmus; only a minority show all three, so treat on suspicion. The diagnosis is clinical. Treat immediately with parenteral high-dose thiamine, given before or with any glucose, and correct magnesium. Korsakoff syndrome is the chronic sequel: profound anterograde amnesia with variable retrograde loss and confabulation, with other cognitive functions relatively preserved. Offer prophylactic thiamine to people at risk, especially during alcohol withdrawal.",
    advanced:
      "Thiamine pyrophosphate is the cofactor for pyruvate dehydrogenase, alpha-ketoglutarate dehydrogenase and transketolase. Deficiency impairs oxidative metabolism and leads to lactate accumulation, excitotoxicity and breakdown of the blood-brain barrier in regions with high thiamine turnover: mammillary bodies, medial thalamus, periaqueductal grey and the floor of the fourth ventricle. Post-mortem studies show the condition is much more often found than it was diagnosed in life. Korsakoff amnesia relates to damage in the mammillary bodies and the anterior and mediodorsal thalamus.",
  },
  normal: {
    beginner: "Thiamine comes from food and the body stores only a few weeks' worth. Cells use it as a helper for the enzymes that release energy from sugar.",
    student:
      "Thiamine is absorbed in the jejunum, activated to thiamine pyrophosphate and used as a cofactor in the link reaction, the citric acid cycle and the pentose phosphate pathway. Body stores last only a few weeks. Magnesium is needed for its activation.",
    advanced: "Alcohol reduces intake, impairs intestinal absorption and hepatic storage and activation, so oral replacement is unreliable in dependent drinkers.",
  },
  keyPoints: [
    "Confusion, ataxia or eye signs in anyone malnourished or alcohol dependent: treat as Wernicke encephalopathy.",
    "Do not wait for the full triad or for tests.",
    "Parenteral thiamine, because oral absorption is poor.",
    "Thiamine before or with glucose (but never delay treating hypoglycaemia).",
    "Untreated, it progresses to coma, death or Korsakoff syndrome.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Alcohol dependence, malnutrition or prolonged vomiting",
      why: {
        beginner: "Not eating enough, or not absorbing what is eaten, empties the small store of vitamin B1.",
        student: "Reduced intake, impaired absorption and storage, and increased demand. Non-alcohol causes include hyperemesis gravidarum, bariatric surgery, anorexia nervosa, cancer and refeeding.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "deficiency",
      kind: "process",
      label: "Thiamine stores are exhausted",
      from: [{ id: "cause", verb: "over weeks mean", type: "causes" }],
      why: {
        beginner: "The body holds only a few weeks' supply, so it runs out quickly.",
        student: "Thiamine pyrophosphate falls and its dependent enzymes slow. Low magnesium, common in alcohol dependence, further limits activation.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "energy",
      kind: "process",
      label: "Glucose metabolism fails in vulnerable brain regions",
      from: [{ id: "deficiency", verb: "disables thiamine-dependent enzymes, so", type: "causes" }],
      predict: "The enzymes that burn glucose need thiamine. What happens if a deficient person is given a large glucose load?",
      why: {
        beginner: "Without the vitamin, brain cells cannot get energy from sugar, and the busiest areas suffer first. Extra sugar raises demand for the vitamin and makes things worse.",
        student: "Pyruvate cannot enter the citric acid cycle; lactate rises and ATP falls in periventricular structures. A carbohydrate load increases thiamine demand and can precipitate or worsen the syndrome.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "confusion",
      kind: "symptom",
      label: "Confusion, apathy and drowsiness",
      from: [{ id: "energy", verb: "in the thalamus and mammillary bodies causes", type: "causes" }],
      why: {
        beginner: "The person becomes muddled, inattentive and sleepy.",
        student: "A global confusional state, the most common feature and the one most easily put down to intoxication or withdrawal.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "eyes",
      kind: "sign",
      label: "Nystagmus and ophthalmoplegia",
      from: [{ id: "energy", verb: "in the brainstem eye-movement nuclei causes", type: "causes" }],
      why: {
        beginner: "The centres that move the eyes are affected, so the eyes flicker or do not move fully.",
        student: "Horizontal nystagmus is commonest; bilateral sixth nerve palsies and gaze palsies also occur. Eye signs are often the first to improve with thiamine.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "ataxia",
      kind: "sign",
      label: "Broad-based ataxic gait",
      from: [{ id: "energy", verb: "in the cerebellar vermis and vestibular nuclei causes", type: "causes" }],
      why: {
        beginner: "The balance centres fail, so walking is wide-based and unsteady.",
        student: "Truncal and gait ataxia with relatively preserved limb coordination, reflecting midline cerebellar and vestibular involvement.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Clinical diagnosis; MRI may show symmetrical periventricular change",
      from: [{ id: "energy", verb: "is supported, but not excluded, by", type: "reveals" }],
      why: "No test should delay treatment. MRI can show symmetrical signal change in the medial thalami, mammillary bodies and around the aqueduct, but a normal scan does not exclude the diagnosis. Low magnesium and a raised lactate are common associated findings.",
      claims: ["NEU-WKS-010", "NEU-WKS-020"],
    },
    {
      id: "korsakoff",
      kind: "complication",
      label: "Korsakoff syndrome: lasting amnesia with confabulation",
      from: [{ id: "energy", verb: "if untreated or repeated causes permanent damage, giving", type: "risk" }],
      why: {
        beginner: "The memory circuits are permanently damaged. The person cannot lay down new memories and may fill the gaps with made-up accounts without meaning to.",
        student: "Severe anterograde amnesia, a variable retrograde gap, confabulation and poor insight, with attention and immediate recall relatively intact. Recovery is limited.",
      },
      claims: ["NEU-WKS-010"],
    },
    {
      id: "death",
      kind: "complication",
      label: "Coma, hypothermia, hypotension and death",
      from: [{ id: "energy", verb: "if it extends to the hypothalamus and brainstem leads to", type: "risk" }],
      why: "Involvement of hypothalamic and brainstem autonomic centres causes hypothermia, hypotension and coma in severe untreated disease.",
      claims: ["NEU-WKS-010"],
    },
  ],
  mindMap: [
    { label: "Causes of thiamine deficiency", items: ["Alcohol dependence", "Malnutrition and self-neglect", "Hyperemesis gravidarum", "Bariatric surgery", "Anorexia nervosa", "Cancer and chemotherapy", "Refeeding"] },
    { label: "Wernicke triad", items: ["Confusion", "Ataxia", "Ophthalmoplegia or nystagmus"] },
    { label: "Korsakoff features", items: ["Anterograde amnesia", "Retrograde amnesia", "Confabulation", "Lack of insight", "Apathy"] },
    { label: "Easily confused with", items: ["Alcohol intoxication", "Alcohol withdrawal and delirium tremens", "Hepatic encephalopathy", "Head injury or subdural", "Hypoglycaemia", "Sepsis"] },
    { label: "Treatment", items: ["Parenteral thiamine", "Magnesium", "Glucose with thiamine cover", "Withdrawal management", "Nutrition", "Alcohol services"] },
  ],
  presentation: {
    symptoms: [
      { text: "Confusion, disorientation, drowsiness", node: "confusion", presents: ["confusion-acute-and-chronic"] },
      { text: "Unsteadiness and falls", node: "ataxia", presents: ["unsteadiness", "falls"] },
      { text: "Double vision", node: "eyes", presents: ["diplopia"] },
      { text: "Inability to remember recent events, with invented answers", node: "korsakoff", presents: ["amnesia", "memory-loss"] },
      { text: "Background of heavy drinking, poor diet, weight loss or vomiting", node: "cause", presents: ["addiction", "self-neglect"] },
    ],
    signs: [
      { text: "Nystagmus, lateral rectus weakness or gaze palsy", node: "eyes" },
      { text: "Broad-based gait, unable to walk heel-to-toe", node: "ataxia", presents: ["abnormal-gait"] },
      { text: "Disorientation and inattention on cognitive testing", node: "confusion" },
      { text: "Hypothermia, hypotension or reduced consciousness in severe cases", node: "death", presents: ["decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "No diagnostic blood test in routine use", node: "tests" },
      { text: "Low magnesium, deranged liver tests, macrocytosis", node: "deficiency", presents: ["electrolyte-abnormalities"] },
      { text: "MRI: symmetrical change in medial thalami and mammillary bodies (may be normal)", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside assessment: orientation and attention, eye movements, gait, nutritional state, capillary glucose and temperature",
        shows: {
          beginner: "The diagnosis is made at the bedside from the story and examination; treatment starts straight away.",
          student: "Any one of confusion, ataxia or eye signs in a person at risk is enough to treat. Excludes hypoglycaemia.",
        },
        node: "confusion",
        claims: ["NEU-WKS-020"],
      },
      { test: "Urea and electrolytes, magnesium, phosphate, liver tests, full blood count, glucose, and a screen for infection", shows: "Electrolyte deficits to correct (magnesium especially), refeeding risk, and other causes of confusion.", node: "deficiency", claims: ["NEU-WKS-020"] },
    ],
    confirmatory: [
      { test: "Response to parenteral thiamine", shows: "Eye signs often improve within hours to days, which supports the diagnosis; ataxia and confusion recover more slowly and sometimes incompletely.", node: "eyes", claims: ["NEU-WKS-020"] },
      { test: "CT head where head injury or another intracranial cause is possible", shows: "Subdural haematoma and other structural causes that often coexist in this group.", node: "confusion", claims: ["NEU-WKS-020"] },
    ],
    definitive: [
      { test: "MRI brain in uncertain cases", shows: "Characteristic symmetrical lesions support the diagnosis; a normal scan does not rule it out.", node: "tests", claims: ["NEU-WKS-020"] },
      { test: "Formal cognitive assessment after the acute illness and a period of abstinence", shows: "Persisting amnesia consistent with Korsakoff syndrome, and care needs.", node: "korsakoff", claims: ["NEU-WKS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "High-dose parenteral thiamine immediately on suspicion, for at least 5 days unless the diagnosis is excluded, then oral, in a setting able to treat anaphylaxis (a rare reaction)", claims: ["NEU-WKS-001","NEU-WKS-020"] },
      { action: "Give thiamine before or with intravenous glucose; treat hypoglycaemia without delay", claims: ["NEU-WKS-020"] },
    ],
    firstLine: [
      { action: "Correct magnesium and other electrolytes; rehydrate; start feeding cautiously with monitoring for refeeding syndrome", claims: ["NEU-WKS-020"] },
      { action: "Manage alcohol withdrawal with a benzodiazepine regimen guided by a symptom score", claims: ["NEU-WKS-020"] },
    ],
    definitive: [
      { action: "Continue oral thiamine after the parenteral course for as long as the person is at risk; address diet and offer referral to alcohol services", claims: ["NEU-WKS-001"] },
      { action: "Prophylactic thiamine for harmful or dependent drinkers: oral if malnourished, with decompensated liver disease or in withdrawal; parenteral then oral if malnourished or with decompensated liver disease and attending the emergency department or admitted", claims: ["NEU-WKS-001"] },
    ],
    escalation: [
      { action: "Reduced consciousness, hypothermia or hypotension: higher-level care and a search for coexisting sepsis, head injury and hepatic encephalopathy", claims: ["NEU-WKS-020"] },
      { action: "Established Korsakoff syndrome: abstinence, nutrition, cognitive rehabilitation, capacity assessment and supported accommodation where needed", claims: ["NEU-WKS-020"] },
    ],
  },
  reasoning: [
    { answer: "Thiamine is the cofactor that lets neurones use glucose for energy; stores last only weeks." },
    { answer: "Poor intake and absorption, usually with alcohol dependence, exhaust thiamine." },
    { answer: "Energy failure injures periventricular grey matter: thalamus, mammillary bodies, brainstem nuclei and cerebellar vermis." },
    { answer: "Confusion, ataxia and eye-movement signs, in any combination, in someone malnourished." },
    { answer: "Intoxication, alcohol withdrawal, hepatic encephalopathy, hypoglycaemia, subdural haematoma, sepsis, posterior circulation stroke." },
    { answer: "Reduced consciousness, hypothermia, hypotension, and any glucose load given without thiamine." },
    { answer: "Treat on suspicion with parenteral thiamine, cover glucose, correct magnesium, then prevent recurrence through nutrition and alcohol treatment." },
    { answer: "Hypoglycaemia (treat both together), non-alcohol causes that are easily overlooked, failure to improve (seek another diagnosis), and persisting amnesia (plan long-term support)." },
  ],
  twist: {
    change: "The patient is a 28-year-old woman, 12 weeks pregnant, who has vomited many times a day for five weeks. She is confused, unsteady and has nystagmus. She does not drink alcohol.",
    consequence: "Wernicke encephalopathy from hyperemesis gravidarum. The cause is different but the emergency treatment is the same: parenteral thiamine before or with any glucose-containing fluid. The diagnosis is often missed when there is no alcohol history.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why giving intravenous glucose alone to a thiamine-deficient patient can precipitate Wernicke encephalopathy.",
      prompt: "Which enzymes need thiamine, and what does glucose do to demand?",
      keyPoints: ["Thiamine pyrophosphate is a cofactor for pyruvate dehydrogenase and alpha-ketoglutarate dehydrogenase", "Glucose metabolism consumes thiamine", "A glucose load uses up the remaining store", "Energy failure and lactate in vulnerable regions"],
      model: "Glucose is oxidised through pyruvate dehydrogenase and the citric acid cycle, both of which need thiamine pyrophosphate. In a deficient person a glucose load increases flux through these steps and consumes what little thiamine remains. Pyruvate is diverted to lactate, ATP falls, and the periventricular regions with the highest demand are injured. Thiamine is therefore given before or with glucose.",
      rule: "Thiamine with the glucose.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man with a long history of heavy drinking is alert and chatty. He cannot recall what he had for breakfast or the doctor he met ten minutes ago, and says he spent the morning at work, although he has been in hospital for a week. His attention and language are normal.",
      prompt: "What is the syndrome, and what is the term for his false account?",
      keyPoints: ["Anterograde amnesia", "Preserved attention and immediate recall", "Confabulation", "Thiamine deficiency as the cause"],
      model: "Korsakoff syndrome: a severe inability to form new memories with other cognitive functions relatively preserved, following thiamine deficiency. His false account is confabulation, an unintentional filling of memory gaps, not lying.",
      answerLabel: "Korsakoff syndrome; confabulation",
      rule: "Cannot learn new things, fills the gaps: Korsakoff.",
    },
    q3: {
      kind: "management",
      stem: "A malnourished man with alcohol dependence is confused and ataxic with nystagmus. He is not hypoglycaemic.",
      lead: "What is the most appropriate immediate treatment?",
      options: [
        { text: "Intravenous high-dose thiamine", why: "Correct. Parenteral treatment on clinical suspicion." },
        { text: "Oral thiamine tablets", why: "Absorption is too poor and slow for established disease.", errorType: "application" },
        { text: "Intravenous glucose alone", why: "May worsen the encephalopathy.", errorType: "mechanism" },
        { text: "MRI brain before any treatment", why: "Imaging must not delay thiamine.", errorType: "sequencing" },
        { text: "Vitamin B12 injection", why: "Treats a different deficiency.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The condition is reversible early and devastating late; treatment is safe and is started before any confirmation.",
      rule: "Suspect it, treat it.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A man admitted two days ago after stopping heavy drinking is agitated and sweating, with a coarse tremor, a pulse of 120 and visual hallucinations of insects. His eye movements are full and he walks without ataxia.",
      lead: "Which diagnosis best fits?",
      options: [
        { text: "Delirium tremens", why: "Correct. Autonomic overactivity, tremor and hallucinations two to three days after stopping alcohol." },
        { text: "Wernicke encephalopathy", why: "Would be expected to show eye signs or ataxia, and is not a hyperadrenergic state. It can coexist, so he should still receive thiamine.", errorType: "discrimination" },
        { text: "Korsakoff syndrome", why: "A chronic amnesic state in an alert person, without autonomic signs.", errorType: "discrimination" },
        { text: "Hepatic encephalopathy", why: "Causes drowsiness and asterixis without this autonomic picture.", errorType: "reading" },
        { text: "Alcohol intoxication", why: "He has not drunk for two days.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Withdrawal and Wernicke encephalopathy occur in the same patients; treat withdrawal with benzodiazepines and give thiamine to all.",
      rule: "Tremor, sweating, hallucinations: withdrawal. Eyes and gait: Wernicke.",
    },
    q5: {
      kind: "management",
      stem: "A woman with anorexia nervosa is admitted for nutritional support. She has no confusion, ataxia or eye signs.",
      lead: "What should be given before feeding starts?",
      options: [
        { text: "Thiamine", why: "Correct. Refeeding raises carbohydrate metabolism and thiamine demand in a depleted person." },
        { text: "A glucose bolus", why: "Would increase thiamine demand without replacing it.", errorType: "mechanism" },
        { text: "Iron infusion", why: "Does not prevent neurological complications of refeeding.", errorType: "knowledge" },
        { text: "Nothing until symptoms appear", why: "Prevention is the aim; waiting risks irreversible injury.", errorType: "sequencing" },
        { text: "Folic acid only", why: "Useful but does not protect against Wernicke encephalopathy.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Thiamine is given before and during refeeding in anyone at risk, alongside monitoring of phosphate, potassium and magnesium.",
      rule: "Feed only with thiamine on board.",
    },
  },
  levels: {
    "Alcohol dependence, malnutrition or prolonged vomiting": { beginner: "Heavy drinking, poor diet or weeks of vomiting" },
    "Thiamine stores are exhausted": { beginner: "Vitamin B1 runs out" },
    "Glucose metabolism fails in vulnerable brain regions": { beginner: "Parts of the brain cannot make energy" },
    "Confusion, apathy and drowsiness": { beginner: "Muddled and sleepy" },
    "Nystagmus and ophthalmoplegia": { beginner: "Flickering eyes that do not move fully" },
    "Broad-based ataxic gait": { beginner: "Wide, unsteady walking" },
    "Clinical diagnosis; MRI may show symmetrical periventricular change": { beginner: "Diagnosed at the bedside; a scan may help" },
    "Korsakoff syndrome: lasting amnesia with confabulation": { beginner: "Permanent memory loss with made-up answers" },
    "Coma, hypothermia, hypotension and death": { beginner: "Coma and death if untreated" },
  },
  enquiry: {
    opening: "Every cell uses thiamine, yet deficiency damages a few small, symmetrical parts of the brain and spares most of the rest.",
    questions: [
      {
        question: "Why does thiamine deficiency pick out the mammillary bodies and medial thalamus?",
        status: "emerging",
        answer: {
          beginner: "These small areas near the fluid spaces of the brain seem to burn sugar especially fast and to depend heavily on vitamin B1, so they are the first to run out of energy. Exactly why they are so vulnerable is not fully worked out.",
          student: "The affected periventricular regions have high oxidative metabolism and thiamine turnover. Proposed consequences of deficiency there include focal lactic acidosis, glutamate excitotoxicity, oxidative stress and blood-brain barrier breakdown, producing the symmetrical lesions seen on MRI and at post-mortem.",
          advanced: "Selective vulnerability probably reflects several interacting factors, including regional enzyme dependence, vascular and barrier properties and inflammatory responses. Genetic differences in thiamine transport or transketolase have been suggested to explain why only some deficient people develop the syndrome, but this is not established.",
        },
        discriminate: "Regional measurements of metabolism and lactate in deficient brain, compared with the pattern of lesions, test whether metabolic rate alone accounts for the distribution.",
        limits: "Most mechanistic data come from animal models of thiamine deficiency; human evidence is from imaging and post-mortem studies.",
        claims: ["NEU-WKS-010"],
      },
    ],
  },
  sources: [S.cg100, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-WKS-010", text: "Thiamine absorption, storage and its role as a cofactor for pyruvate dehydrogenase, alpha-ketoglutarate dehydrogenase and transketolase; causes of deficiency; regional vulnerability of the mammillary bodies, medial thalamus, periaqueductal grey and cerebellar vermis; the clinical triad and its incompleteness; precipitation by glucose; and the features and anatomy of Korsakoff syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-WKS-001", text: "CG100: offer thiamine at the upper end of the BNF dose range. Oral prophylaxis for harmful or dependent drinkers who are malnourished or at risk, have decompensated liver disease, are in acute withdrawal or before planned withdrawal. Parenteral then oral if malnourished or with decompensated liver disease and attending the emergency department or admitted with acute illness or injury. Suspected Wernicke's encephalopathy: parenteral thiamine for at least 5 days unless excluded, then oral; keep a high level of suspicion, especially when intoxicated.", source: "nice-cg100", locator: "Recommendations 1.2.1.1 to 1.2.1.4", review: "unreviewed" },
    { id: "NEU-WKS-020", text: "Thiamine before glucose; electrolyte and magnesium correction; imaging; anaphylaxis precautions; Korsakoff care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
