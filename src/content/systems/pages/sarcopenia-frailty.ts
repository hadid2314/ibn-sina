import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sarcopenia and frailty in older adults. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching, not checked against NICE or other UK guidance.
 */
export const sarcopeniaFrailty: TopicPage = {
  slug: "sarcopenia-frailty",
  vignette: {
    text:
      "An 86-year-old woman is brought to the emergency department after being found on the floor at home, unhurt but unable to get up. Over the past year she has walked more slowly, stopped going to the shops, lost weight without trying and struggles to open jars. She takes nine regular medicines. Two days after admission with a mild urinary infection she becomes acutely confused.",
    question: "Why did a minor infection lead to a fall and confusion, and what assessment does she need?",
    reveal:
      "Frailty with sarcopenia. Loss of muscle mass and strength, together with declining reserve in many organ systems, means a small stressor such as a urinary infection tips her into a 'frailty syndrome': a fall, immobility and delirium. She needs a Comprehensive Geriatric Assessment covering medicines, function, nutrition, cognition, mood, continence and social support, with strength and balance training, nutrition and a medicines review, and a shared plan for future care.",
  },
  summary: {
    beginner:
      "As people age some become frail: their body has less in reserve, so a small illness can cause a big drop, such as a fall or sudden confusion. A large part of this is losing muscle (sarcopenia). Exercise, good food and fewer unnecessary medicines help, and frailty can sometimes be improved.",
    student:
      "Frailty is a state of reduced physiological reserve across systems, so that minor stressors cause disproportionate decline. It is recognised by slow gait, weakness, exhaustion, low activity and weight loss (phenotype model) or by accumulated deficits, and graded with the Clinical Frailty Scale (CFS, 1 to 9; 5 or more is frail). It presents as frailty syndromes: falls, immobility, delirium, incontinence and susceptibility to medicine side effects. Sarcopenia is progressive loss of skeletal muscle strength, mass and function: low grip strength suggests it, low muscle mass confirms it, and poor physical performance (for example slow gait speed) marks severity. Management is Comprehensive Geriatric Assessment (CGA), progressive resistance and balance exercise, adequate protein and energy, medicines review with deprescribing, and advance care planning.",
    advanced:
      "Frailty and multimorbidity overlap but differ: one person can have many diagnoses and be fit. Frailty predicts outcomes of surgery, chemotherapy and admission better than age. Sarcopenia reflects reduced motor units, anabolic resistance to protein, inflammation, inactivity and hormonal change; strength falls faster than mass, which is why grip strength is the first test.",
  },
  normal: {
    beginner: "A healthy body has spare capacity, so it can cope with an infection or a bad night and bounce back.",
    student:
      "Each organ system has reserve above what daily life needs. Skeletal muscle is maintained by a balance of protein synthesis (stimulated by activity and dietary protein) and breakdown.",
    advanced: "Homeostatic reserve declines with age at different rates in different people; frailty is when combined reserve falls close to the threshold needed for independence.",
  },
  keyPoints: [
    "Frailty: reduced reserve, so minor stressors cause falls, immobility, delirium or incontinence.",
    "Clinical Frailty Scale: 5 or more indicates frailty; grade it as the person was two weeks before an acute illness.",
    "Sarcopenia: low grip strength suggests, low muscle mass confirms, slow gait speed shows severity.",
    "Comprehensive Geriatric Assessment is the core intervention.",
    "Resistance exercise, protein and deprescribing can improve function.",
  ],
  mechanism: [
    {
      id: "ageing",
      kind: "trigger",
      label: "Ageing, inactivity, chronic disease, poor nutrition",
      why: {
        beginner: "Getting older, moving less, long-term illness and eating too little.",
        student: "Also inflammation ('inflammageing'), hormonal decline, polypharmacy, depression, cognitive impairment, isolation and deprivation.",
      },
      claims: ["GM-FRA-010"],
    },
    {
      id: "muscle",
      kind: "process",
      label: "Loss of muscle strength and mass (sarcopenia)",
      from: [{ id: "ageing", verb: "causes", type: "causes" }],
      why: {
        beginner: "Muscles shrink and weaken, especially without regular use.",
        student: "Loss of motor units and type II fibres, anabolic resistance to protein, inflammation and inactivity reduce strength more than mass.",
      },
      claims: ["GM-FRA-010"],
    },
    {
      id: "reserve",
      kind: "process",
      label: "Reduced reserve across many systems",
      from: [
        { id: "ageing", verb: "erodes", type: "causes" },
        { id: "muscle", verb: "adds to", type: "worsens" },
      ],
      why: {
        beginner: "Brain, heart, kidneys and muscles all have less spare capacity.",
        student: "Small declines in many systems combine, so the person functions near the threshold for independence.",
      },
      claims: ["GM-FRA-010"],
    },
    {
      id: "slow",
      kind: "sign",
      label: "Slow gait, weak grip, exhaustion, weight loss, low activity",
      from: [{ id: "muscle", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Walking slowly, a weak grip, tiredness and doing less.",
        student: "The frailty phenotype: three or more of these features indicates frailty, one or two pre-frailty.",
      },
      claims: ["GM-FRA-001"],
    },
    {
      id: "measure",
      kind: "lab",
      label: "Clinical Frailty Scale, grip strength, gait speed",
      from: [{ id: "slow", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "Simple scores and tests of grip and walking speed show frailty and muscle weakness.",
        student: "CFS from history of function; grip dynamometry and chair stand test for strength; gait speed or timed up and go for performance; muscle mass by imaging such as DXA in specialist settings.",
      },
      claims: ["GM-FRA-020"],
    },
    {
      id: "stressor",
      kind: "process",
      label: "Minor stressor: infection, new drug, surgery",
      from: [{ id: "reserve", verb: "makes the person vulnerable to a", type: "risk" }],
      predict: "A fit 70-year-old and a frail 70-year-old both get a urinary infection. What happens to each?",
      why: {
        beginner: "A small illness or a new tablet pushes a frail person below what they can cope with.",
        student: "The fit person has a small dip and recovers; the frail person drops below the threshold for independence and may not return to baseline.",
      },
      claims: ["GM-FRA-010"],
    },
    {
      id: "syndromes",
      kind: "complication",
      label: "Frailty syndromes: falls, immobility, delirium, incontinence",
      from: [{ id: "stressor", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Falling, being unable to get up, sudden confusion or new wetting.",
        student: "Non-specific presentations of acute illness; also fluctuating disability and adverse drug effects.",
      },
      claims: ["GM-FRA-001"],
    },
    {
      id: "outcomes",
      kind: "complication",
      label: "Loss of independence, care home admission, death",
      from: [{ id: "syndromes", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Without help some people cannot go back to living as before.",
        student: "Higher risk of long admission, hospital-acquired deconditioning, institutional care and mortality; recovery is often incomplete.",
      },
      claims: ["GM-FRA-010"],
    },
  ],
  mindMap: [
    { label: "Recognise", items: ["Clinical Frailty Scale", "Gait speed", "Timed up and go", "Grip strength", "Frailty phenotype"] },
    { label: "Frailty syndromes", items: ["Falls", "Immobility", "Delirium", "Incontinence", "Medicine side effects"] },
    { label: "Sarcopenia", items: ["Low strength", "Low muscle mass", "Poor performance"] },
    { label: "CGA domains", items: ["Medical", "Functional", "Psychological", "Social", "Environmental", "Medicines"] },
    { label: "Interventions", items: ["Resistance and balance exercise", "Protein and energy", "Deprescribing", "Vitamin D if deficient", "Advance care planning"] },
  ],
  presentation: {
    symptoms: [
      { text: "Falls, or found on the floor unable to get up", node: "syndromes", presents: ["falls", "immobility"], claims: ["GM-FRA-001"] },
      { text: "Sudden confusion with a minor illness", node: "syndromes", presents: ["confusion-acute-and-chronic"] },
      { text: "Exhaustion, weakness and unintended weight loss", node: "slow", presents: ["fatigue", "weight-loss"] },
      { text: "Struggling with daily tasks such as shopping, washing or opening jars", node: "slow", presents: ["struggling-to-cope-with-activities-of-daily-living", "frailty"] },
      { text: "New urinary incontinence", node: "syndromes", presents: ["urinary-symptoms"] },
    ],
    signs: [
      { text: "Slow, unsteady gait", node: "slow", presents: ["abnormal-gait", "unsteadiness"], claims: ["GM-FRA-001"] },
      { text: "Weak grip and difficulty rising from a chair", node: "muscle" },
      { text: "Visible muscle wasting and low weight", node: "muscle" },
    ],
    labs: [
      { text: "Clinical Frailty Scale 5 or more", node: "measure", claims: ["GM-FRA-020"] },
      { text: "Low grip strength and slow gait speed", node: "measure", claims: ["GM-FRA-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical Frailty Scale based on function two weeks before the acute illness",
        shows: {
          beginner: "A score from 1 (very fit) to 9 (terminally ill) based on how the person usually manages.",
          student: "Score 5 or more identifies frailty and triggers CGA; it guides, but does not alone decide, escalation of treatment.",
        },
        node: "measure",
        claims: ["GM-FRA-020"],
      },
      { test: "Gait speed or timed up and go; grip strength; chair stand test", shows: "Objective function and strength; screens for sarcopenia and falls risk.", node: "measure", claims: ["GM-FRA-002", "GM-FRA-020"] },
    ],
    confirmatory: [
      { test: "Comprehensive Geriatric Assessment, including medicines review, cognition, mood, nutrition, continence and home situation", shows: "Finds reversible contributors and sets a shared plan.", node: "reserve", claims: ["GM-FRA-020"] },
      { test: "Bloods for contributors: FBC, U&E, bone profile, vitamin D, TFTs, B12, HbA1c", shows: "Anaemia, kidney function for drug dosing, deficiencies and endocrine causes of weakness.", node: "ageing", claims: ["GM-FRA-020"] },
    ],
    definitive: [
      { test: "Muscle mass measurement (for example DXA) where sarcopenia needs confirming", shows: "Low appendicular lean mass confirms sarcopenia in specialist or research settings.", node: "muscle", claims: ["GM-FRA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "In acute illness: treat the precipitant, prevent and manage delirium, mobilise early, avoid unnecessary bed rest, catheters and sedatives", claims: ["GM-FRA-020"] },
    ],
    firstLine: [
      { action: "Progressive resistance and balance exercise (for example a strength and balance falls programme with physiotherapy)", claims: ["GM-FRA-020"] },
      { action: "Adequate energy and protein intake, with dietitian input if undernourished; vitamin D if deficient", claims: ["GM-FRA-020"] },
    ],
    definitive: [
      { action: "Comprehensive Geriatric Assessment with an individualised plan; structured medicines review and deprescribing of drugs that cause falls or confusion", claims: ["GM-FRA-002", "GM-FRA-020"] },
      { action: "Occupational therapy, home adaptations, care package and carer support", claims: ["GM-FRA-020"] },
    ],
    escalation: [
      { action: "Advance care planning: discuss goals, ceilings of treatment and preferred place of care; use frailty status in decisions about surgery, intensive care and resuscitation alongside the person's wishes", claims: ["GM-FRA-020"] },
    ],
  },
  reasoning: [
    { answer: "Healthy organs and muscles have reserve that absorbs illness and stress." },
    { answer: "Ageing, inactivity, disease and poor nutrition erode reserve and muscle strength." },
    { answer: "A small stressor pushes the person below the threshold for independence: falls, immobility, delirium, incontinence." },
    { answer: "Slowness, weakness, exhaustion, weight loss, falls and sudden confusion with minor illness." },
    { answer: "Distinguish from a single treatable disease: hypothyroidism, anaemia, depression, Parkinson disease, polymyalgia rheumatica, cancer, myopathy (including from statins or steroids)." },
    { answer: "A fall with a long lie, head injury on anticoagulants, new delirium, or inability to stand: treat as acute illness and look for the cause." },
    { answer: "Treat the trigger, then build reserve with exercise and nutrition, remove harmful medicines and plan care with the person." },
    { answer: "Severe frailty (high CFS) shifts the balance towards comfort-focused care and away from invasive treatment, guided by the person's wishes." },
  ],
  twist: {
    change: "The same woman's weakness began over six weeks with shoulder and hip girdle pain and morning stiffness, and her CRP is high.",
    consequence: "A treatable cause such as polymyalgia rheumatica now looks likely; do not attribute new weakness to frailty without looking for a specific disease.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a urinary infection can cause a fall and delirium in a frail person but only mild symptoms in a fit person of the same age.",
      prompt: "Think about reserve and thresholds.",
      keyPoints: ["Reduced reserve in many systems", "Function near the threshold for independence", "Small stressor causes a large drop", "Presents as frailty syndromes", "Slower, incomplete recovery"],
      model: "Frailty reduces reserve in muscle, brain and other systems so that baseline function sits just above the threshold for independence. A small stressor such as infection pushes function below it, producing falls, immobility and delirium, and recovery is slow and may be incomplete. A fit person has enough reserve to absorb the same stressor.",
      rule: "Small stressor, big drop: frailty.",
    },
    q2: {
      kind: "recognition",
      stem: "A 79-year-old man has a weak grip, takes a long time to rise from a chair and walks slowly. Muscle mass on DXA is low.",
      prompt: "What does this combination show?",
      keyPoints: ["Low strength (grip, chair stand)", "Low muscle mass confirms", "Poor performance (gait speed)", "Severe sarcopenia"],
      model: "Severe sarcopenia: low strength suggests it, low muscle mass confirms it and poor physical performance shows it is severe.",
      answerLabel: "Severe sarcopenia",
      rule: "Strength, then mass, then performance.",
    },
    q3: {
      kind: "management",
      stem: "An 83-year-old woman with a CFS of 5 has had two falls. She takes amlodipine, doxazosin, zopiclone, amitriptyline and furosemide.",
      lead: "Which intervention is most likely to reduce further falls?",
      options: [
        { text: "Medicines review with deprescribing, plus a strength and balance programme", why: "Correct. Removes drug causes of falls and builds strength and balance." },
        { text: "Add a hypnotic for better sleep", why: "Sedatives increase falls.", errorType: "application" },
        { text: "Bed rest until stronger", why: "Bed rest causes rapid deconditioning.", errorType: "mechanism" },
        { text: "Hip protectors alone", why: "May reduce fracture but does not address causes.", errorType: "sequencing" },
        { text: "Admit to a care home", why: "Not indicated before assessment and intervention.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Several of her medicines cause postural hypotension or sedation; deprescribing and exercise are core falls interventions in frailty.",
      rule: "Falls in frailty: review the drugs and build the muscle.",
    },
    q4: {
      kind: "investigation",
      stem: "A frail 88-year-old is admitted with pneumonia. The team want to document her usual level of frailty.",
      lead: "How should the Clinical Frailty Scale be scored?",
      options: [
        { text: "On her function about two weeks before this illness", why: "Correct. Baseline function, not the acutely unwell state." },
        { text: "On her function today in bed", why: "Acute illness overestimates frailty.", errorType: "application" },
        { text: "On her age alone", why: "Frailty is not age.", errorType: "mechanism" },
        { text: "On the number of diagnoses she has", why: "That is multimorbidity, not frailty.", errorType: "discrimination" },
        { text: "Only after a DXA scan", why: "CFS is a clinical judgement of function.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Score the CFS on how the person was before the acute deterioration; ask relatives or carers if needed.",
      rule: "Score frailty at baseline, not at its worst.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 75-year-old has new proximal leg weakness over two months after starting high-dose prednisolone for giant cell arteritis.",
      lead: "What is the most likely cause of the weakness?",
      options: [
        { text: "Steroid-induced myopathy", why: "Correct. Painless proximal weakness after starting corticosteroids." },
        { text: "Age-related sarcopenia", why: "Develops over years, not two months, and has no clear trigger.", errorType: "discrimination" },
        { text: "Motor neurone disease", why: "Would show fasciculations, upper motor neurone signs or bulbar features.", errorType: "discrimination" },
        { text: "Polymyalgia rheumatica", why: "Painful stiffness rather than weakness, and steroids treat it.", errorType: "reading" },
        { text: "Vitamin B12 deficiency", why: "Causes neuropathy and posterior column signs, not proximal myopathy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "New weakness should prompt a search for a specific cause; drugs such as steroids and statins are common culprits.",
      rule: "Rapid new weakness is not just frailty.",
    },
  },
  levels: {
    "Ageing, inactivity, chronic disease, poor nutrition": { beginner: "Age, inactivity, illness, poor diet" },
    "Loss of muscle strength and mass (sarcopenia)": { beginner: "Muscles shrink and weaken" },
    "Reduced reserve across many systems": { beginner: "Less spare capacity" },
    "Slow gait, weak grip, exhaustion, weight loss, low activity": { beginner: "Slow, weak, tired, thin" },
    "Clinical Frailty Scale, grip strength, gait speed": { beginner: "Scores and simple tests" },
    "Minor stressor: infection, new drug, surgery": { beginner: "A small illness or new tablet" },
    "Frailty syndromes: falls, immobility, delirium, incontinence": { beginner: "Falls, confusion, not moving" },
    "Loss of independence, care home admission, death": { beginner: "Losing independence" },
  },
  enquiry: {
    opening: "Frailty is often treated as fixed, yet some frail people get stronger and move to a lower frailty score.",
    questions: [
      {
        question: "How much can frailty be reversed, and by what?",
        status: "debated",
        answer: {
          beginner: "Exercise and good food can help some people get stronger, especially early on.",
          student: "Resistance and multicomponent exercise improve strength, gait and function in frail and pre-frail people; protein supplementation adds most when combined with exercise. Transitions between frailty states occur in both directions.",
          advanced: "Effects on hard outcomes such as institutionalisation and mortality are less certain, trials vary in definitions and adherence, and severe frailty responds less. No drug is established for sarcopenia.",
        },
        discriminate: "Trials that measure the same frailty definition before and after intervention, with long follow-up of independence, would separate real reversal from measurement change.",
        limits: "Different frailty tools identify different people, making studies hard to compare.",
        claims: ["GM-FRA-010"],
      },
    ],
  },
  sources: [S.ng56, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-FRA-001", text: "Features of frailty (phenotype: slow gait, weakness, exhaustion, low activity, weight loss; three or more frail, one or two pre-frail) and frailty syndromes (falls, immobility, delirium, incontinence, susceptibility to medicine side effects). Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-FRA-010", text: "Concepts of physiological reserve and threshold, the cumulative deficit and phenotype models, mechanisms of sarcopenia (motor unit loss, anabolic resistance, inflammation, inactivity), consequences of frailty for outcomes, differential diagnoses of new weakness, and evidence on reversibility with exercise and nutrition. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-FRA-002", text: "Multimorbidity is 2 or more long-term conditions, including symptom complexes such as frailty. Use a multimorbidity approach for anyone on 15 or more regular medicines and consider it at 10 to 14; consider tools such as the eFI to find people at risk of unplanned admission. Consider assessing frailty in people with multimorbidity, cautiously in acute illness and without physical performance tests then. Primary care: informal gait speed, self-rated health 6 or less out of 10, more than 5 seconds to walk 4 metres, or PRISMA-7 score 3 or more. Hospital outpatients: also Timed Up and Go over 12 seconds.", source: "nice-ng56", locator: "Recommendations 1.1.1 and 1.3.2 to 1.4.5", review: "unreviewed" },
    { id: "GM-FRA-020", text: "Clinical Frailty Scale 1 to 9, 5 or more frail, scored on function about two weeks before acute illness; grip strength, chair stand, gait speed and timed up and go; sarcopenia defined by low strength, confirmed by low muscle mass and graded by performance; Comprehensive Geriatric Assessment; strength and balance exercise, protein and energy, vitamin D if deficient, medicines review and deprescribing; delirium prevention and early mobilisation in acute illness; advance care planning. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
