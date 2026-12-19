import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Frailty: loss of physiological reserve across many systems, so that a minor stressor causes a large and lasting fall
 * in function. Covers recognition, the frailty syndromes, the reversible contributors and comprehensive geriatric
 * assessment. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const frailty: TopicPage = {
  slug: "frailty",
  vignette: {
    text:
      "An 86-year-old woman who lives alone is brought in after her neighbour found her on the floor. Over the past year she has lost weight, walks more slowly with a stick and has stopped going to the shops. Two days ago she started a course of antibiotics for a urine infection. Today she is muddled, which is new. She takes nine regular medicines, including a diuretic, an antihypertensive and a sleeping tablet.",
    question: "What underlying state explains why a minor infection has caused this, and what should happen first?",
    reveal:
      "She is frail: her reserve across muscle, brain, circulation and social support has worn down so that a minor stressor (a urinary infection) has tipped her into a fall and delirium, two classic frailty syndromes. First assess and treat the acute problem: ABCDE, look for injury from the fall and for a long lie, check for sepsis, and treat the delirium's causes. Then a comprehensive geriatric assessment: review every medicine (the sleeping tablet and antihypertensive raise fall risk), assess function, cognition, mood, nutrition and home support, and plan with her what matters to her.",
  },
  summary: {
    beginner:
      "Frailty means the body has very little spare capacity left. A small illness, a new tablet or a short stay in bed can then cause a big drop: a fall, sudden confusion, or being unable to get up and about. It is common in older age but is not the same as being old, and it can sometimes be improved with exercise, good food and fewer unnecessary medicines.",
    student:
      "Frailty is a state of reduced physiological reserve across many systems, so a minor stressor causes a disproportionate and often lasting decline in function. It presents as the frailty syndromes: falls, delirium, immobility, incontinence and susceptibility to medication side effects, often with weight loss, fatigue and slow gait. Recognise it with a validated tool (for example the Clinical Frailty Scale (CFS) in hospital, or the electronic frailty index (eFI) from primary care records). The core response is a comprehensive geriatric assessment (CGA): a multidisciplinary review of medical, functional, psychological, social and environmental needs, with medicine review, strength and balance exercise, nutrition and advance care planning.",
    advanced:
      "Two models coexist: the phenotype model (unintentional weight loss, exhaustion, low activity, slow walking speed and weak grip) and the cumulative deficit model (frailty as the proportion of possible deficits present, which underlies the eFI). They identify overlapping but not identical people. Frailty overlaps with sarcopenia, multimorbidity and disability without being the same as any of them, and it is dynamic: people move between states, so a single score is a snapshot taken in a particular context, and a score measured during acute illness overestimates baseline frailty.",
  },
  normal: {
    beginner: "A healthy body has spare capacity in its muscles, heart, lungs, kidneys and brain, so it can cope with an illness and bounce back.",
    student:
      "Homeostatic reserve lets organ systems meet extra demand (infection, surgery, dehydration) and recover. With age, reserve falls gradually in each system; muscle mass and strength, renal clearance, baroreflex responsiveness and cognitive reserve all decline, but in most people enough remains to recover from minor illness.",
    advanced: "Recovery depends on interacting systems (muscle, immune, endocrine, neural); frailty emerges when several decline together, so the whole fails at a stressor that no single system's loss would predict.",
  },
  keyPoints: [
    "Frailty is low reserve: a small stressor causes a large, lasting fall in function.",
    "Frailty syndromes: falls, delirium, immobility, incontinence and medication side effects.",
    "A new frailty syndrome is a presentation of an acute illness until shown otherwise.",
    "Recognise frailty with a validated tool, scored on the person's usual state before the illness.",
    "Comprehensive geriatric assessment, medicine review, exercise and nutrition can improve outcomes.",
  ],
  mechanism: [
    {
      id: "reserve",
      kind: "trigger",
      label: "Physiological reserve across many systems falls",
      why: {
        beginner: "With age and long-term illness, the spare capacity in many parts of the body wears down at once.",
        student: "Cumulative cellular and molecular damage, chronic low-grade inflammation, hormonal change, inactivity and multimorbidity reduce reserve across muscle, brain, cardiovascular, renal and immune systems.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "muscle",
      kind: "process",
      label: "Muscle mass and strength decline (sarcopenia)",
      from: [{ id: "reserve", verb: "shows in", type: "causes" }],
      why: {
        beginner: "Muscles shrink and weaken, so walking, standing up and recovering balance get harder.",
        student: "Loss of type II fibres and motor units, reduced protein synthesis, low activity and poor intake reduce strength and power; gait slows and balance recovery fails.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Cognitive and sensory reserve shrink",
      from: [{ id: "reserve", verb: "shows in", type: "causes" }],
      why: {
        beginner: "The brain, eyes and ears have less spare capacity, so illness or new medicines tip the person into confusion more easily.",
        student: "Neurodegeneration, small vessel disease and sensory loss lower the threshold for delirium; anticholinergic and sedative medicines act on an already vulnerable brain.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Multimorbidity and polypharmacy add load",
      from: [{ id: "reserve", verb: "is worsened by", type: "causes" }],
      why: {
        beginner: "Several long-term illnesses and many tablets each take a little more of the reserve that is left.",
        student: "Reduced renal and hepatic clearance and altered body composition raise drug levels; antihypertensives, diuretics, sedatives and anticholinergics cause postural hypotension, falls, dehydration and confusion.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "social",
      kind: "process",
      label: "Poor nutrition, inactivity and isolation erode reserve further",
      from: [{ id: "reserve", verb: "is worsened by", type: "causes" }],
      why: {
        beginner: "Eating less, moving less and being alone all speed up the loss of strength and confidence.",
        student: "Low protein and energy intake, vitamin D deficiency, bereavement, depression and isolation feed a cycle of inactivity, muscle loss and withdrawal.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "stressor",
      kind: "process",
      label: "A minor stressor overwhelms what reserve is left",
      from: [
        { id: "muscle", verb: "leaves too little to absorb", type: "risk" },
        { id: "brain", verb: "leaves too little to absorb", type: "risk" },
        { id: "drugs", verb: "lowers the threshold for", type: "risk" },
      ],
      predict: "Why might a urinary infection cause a fall and confusion in a frail person but only mild symptoms in a fit one?",
      why: {
        beginner: "A small infection, a new tablet or a few days in bed is enough to push the body past what it can cope with.",
        student: "Infection, a new medicine, dehydration, constipation, surgery or bed rest add demand that the depleted systems cannot meet; decline is large and recovery slow or incomplete.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "syndromes",
      kind: "symptom",
      label: "Frailty syndromes: falls, delirium, immobility, incontinence",
      from: [{ id: "stressor", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Instead of the usual signs of illness, the person falls, becomes confused, stops walking or becomes incontinent.",
        student: "Non-specific presentations replace typical ones: fever, pain and localising signs may be absent. A sudden change in function is the alarm signal for acute illness.",
      },
      claims: ["GMP-GFR-010"],
    },
    {
      id: "score",
      kind: "lab",
      label: "Slow gait, weak grip and a high frailty score",
      from: [{ id: "muscle", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Simple checks, such as how fast the person walks and how well they manage day to day, show how frail they are.",
        student: "Gait speed, timed up and go, grip strength and the CFS (scored on function about two weeks before the illness) grade frailty; the eFI flags people in primary care from coded records.",
      },
      claims: ["GMP-GFR-020"],
    },
    {
      id: "decline",
      kind: "complication",
      label: "Lasting loss of independence, care home admission or death",
      from: [{ id: "syndromes", verb: "can lead to", type: "risk" }],
      why: "Hospital-acquired deconditioning, pressure damage, delirium and falls with fracture leave many frail people unable to regain their previous function; frailty predicts adverse outcomes after surgery and acute illness.",
      claims: ["GMP-GFR-010"],
    },
  ],
  mindMap: [
    { label: "Physical", items: ["Sarcopenia", "Osteoarthritis", "Heart failure", "COPD", "Chronic kidney disease", "Sensory loss"] },
    { label: "Mental", items: ["Dementia", "Depression", "Delirium", "Alcohol misuse"] },
    { label: "Medicines", items: ["Polypharmacy", "Sedatives", "Anticholinergics", "Antihypertensives and diuretics"] },
    { label: "Social", items: ["Isolation", "Bereavement", "Poor nutrition", "Carer strain"] },
    { label: "Red flags", items: ["New fall or confusion", "Sudden loss of mobility", "Rapid weight loss", "Long lie on the floor", "Signs of sepsis"] },
    { label: "Key tests", items: ["Clinical Frailty Scale", "Electronic frailty index", "Gait speed or timed up and go", "Medicine review", "Bloods and urine for acute illness"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slowing down over months: less walking, giving up outings, tiring easily", node: "muscle", presents: ["fatigue", "abnormal-gait"] },
      { text: "Unintentional weight loss and poor appetite", node: "social", presents: ["weight-loss", "appetite-change"] },
      { text: "A fall, often without a clear trip", node: "syndromes", presents: ["falls"] },
      { text: "New confusion or a sudden change in function", node: "syndromes", presents: ["confusion-acute-and-chronic"] },
      { text: "New incontinence or being unable to get out of bed", node: "syndromes", presents: ["urinary-symptoms", "immobility"] },
      { text: "Struggling with washing, dressing, shopping or cooking", node: "decline", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
    ],
    signs: [
      { text: "Slow gait, difficulty rising from a chair, weak grip", node: "score" },
      { text: "Muscle wasting, low body weight", node: "muscle" },
      { text: "Postural drop in blood pressure", node: "drugs", presents: ["low-blood-pressure"] },
      { text: "Inattention or fluctuating alertness (delirium)", node: "brain" },
    ],
    labs: [
      { text: "High Clinical Frailty Scale or electronic frailty index score", node: "score", claims: ["GMP-GFR-020"] },
      { text: "Bloods and urine showing the acute trigger (infection, dehydration, electrolyte change)", node: "stressor", claims: ["GMP-GFR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Assess frailty with a validated tool (Clinical Frailty Scale in hospital; electronic frailty index in primary care)",
        shows: {
          beginner: "A quick score of how well the person was managing before this illness.",
          student: "Score the baseline state, not the acutely unwell state; a high score prompts comprehensive geriatric assessment and informs shared decisions about treatment intensity.",
        },
        node: "score",
        claims: ["GMP-GFR-001", "GMP-GFR-020"],
      },
      { test: "Look for the acute stressor: observations, full blood count, urea and electrolytes, calcium, glucose, CRP, urinalysis, ECG", shows: "Infection, dehydration, acute kidney injury, hyponatraemia, hypercalcaemia, hypoglycaemia or arrhythmia behind the new syndrome.", node: "stressor", claims: ["GMP-GFR-020"] },
      { test: "Delirium screen and cognitive assessment (for example the 4AT)", shows: "Delirium needs its cause treated; underlying dementia is assessed once the acute illness settles.", node: "brain", claims: ["GMP-GFR-020"] },
    ],
    confirmatory: [
      { test: "Full medication review against explicit criteria (for example STOPP/START)", shows: "Medicines causing falls, confusion or dehydration, and medicines with no current benefit.", node: "drugs", claims: ["GMP-GFR-001", "GMP-GFR-020"] },
      { test: "Gait, balance and lying and standing blood pressure", shows: "Fall risk, orthostatic hypotension and need for walking aids.", node: "muscle", claims: ["GMP-GFR-001", "GMP-GFR-020"] },
    ],
    definitive: [
      { test: "Comprehensive geriatric assessment", shows: "A multidisciplinary picture of medical, functional, psychological, social and environmental needs, producing a shared, written plan.", node: "decline", claims: ["GMP-GFR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the acute trigger (ABCDE, sepsis screen, fluids, injury check after a fall); a new frailty syndrome is an acute illness until proven otherwise", claims: ["GMP-GFR-020"] },
      { action: "Prevent harm in hospital: early mobilisation, nutrition and hydration, pressure area care, avoid unnecessary catheters and sedatives, delirium prevention", claims: ["GMP-GFR-020"] },
    ],
    firstLine: [
      { action: "Deprescribe medicines that raise fall or delirium risk and those without current benefit, with the person and their carers", claims: ["GMP-GFR-020"] },
      { action: "Strength and balance exercise programme and physiotherapy; occupational therapy for home adaptations", claims: ["GMP-GFR-020"] },
      { action: "Nutrition support (adequate protein and energy), vitamin D where deficient, and treatment of sensory loss", claims: ["GMP-GFR-020"] },
    ],
    definitive: [
      { action: "Comprehensive geriatric assessment with a care and support plan, reviewed over time", claims: ["GMP-GFR-020"] },
      { action: "Advance care planning: talk about what matters, ceilings of treatment and preferred place of care while the person can take part", claims: ["GMP-GFR-020"] },
    ],
    escalation: [
      { action: "Refer to geriatric medicine, community frailty or falls services; involve social care, carers and palliative care as needs dictate", claims: ["GMP-GFR-020"] },
    ],
  },
  reasoning: [
    { answer: "Spare physiological capacity in muscle, brain, circulation, kidneys and immune system lets the body absorb illness and recover." },
    { answer: "Reserve falls across many systems together, worsened by multimorbidity, polypharmacy, poor nutrition, inactivity and isolation." },
    { answer: "A minor stressor causes a large, slow or incomplete fall in function, with risk of lasting dependency and death." },
    { answer: "Gradual slowing, weight loss and withdrawal, then an acute frailty syndrome: fall, delirium, immobility or incontinence." },
    { answer: "Most likely: an acute trigger (infection, medicine change, dehydration) on background frailty. Dangerous: sepsis, fracture, stroke, acute coronary syndrome or a long lie with rhabdomyolysis. Also consider cancer, depression, hypothyroidism and dementia as contributors." },
    { answer: "Sudden loss of mobility, new confusion, signs of sepsis, a long lie, head injury on anticoagulants, rapid weight loss." },
    { answer: "Treat the trigger, prevent hospital harm, then comprehensive geriatric assessment: deprescribe, build strength, feed, adapt the home and plan ahead together." },
    { answer: "The baseline frailty score and the person's wishes shape treatment intensity; delirium, dementia and carer breakdown change the support needed." },
  ],
  twist: {
    change: "The same woman's blood shows a creatine kinase several times the upper limit and rising creatinine; she says she was on the floor all night.",
    consequence: "A long lie has caused rhabdomyolysis and acute kidney injury. She needs intravenous fluids, monitoring of renal function and potassium, pressure area checks and assessment for hypothermia, alongside the infection and frailty plan.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a urinary infection can cause a fall and new confusion in a frail 86-year-old but only dysuria in a fit 40-year-old.",
      prompt: "Think about reserve in muscle, brain and circulation.",
      keyPoints: ["Reserve is low across several systems", "Infection adds metabolic and inflammatory load", "Vulnerable brain tips into delirium", "Weak muscles and postural hypotension cause a fall", "Medicines lower the threshold further"],
      model: "Frailty means little spare capacity in several systems at once. Infection adds inflammatory and metabolic demand, dehydration and sometimes hypotension; a brain with low cognitive reserve tips into delirium, while weak muscles, slowed balance responses and postural hypotension from medicines turn unsteadiness into a fall. A fit person has the reserve to absorb the same load.",
      rule: "Small push, big fall: think reserve.",
    },
    q2: {
      kind: "recognition",
      stem: "A frail 82-year-old man on an anticoagulant is found on the floor by his carer in the morning. He is drowsy and cannot remember falling.",
      prompt: "Which dangerous causes and consequences must be sought first?",
      keyPoints: ["Head injury with intracranial bleeding on an anticoagulant", "Long lie: rhabdomyolysis, hypothermia, pressure damage", "Hip fracture", "Underlying sepsis, stroke or arrhythmia"],
      model: "An intracranial haemorrhage after a head injury on an anticoagulant (urgent CT head), plus the consequences of a long lie (rhabdomyolysis, acute kidney injury, hypothermia, pressure damage), a hip fracture, and the cause of the fall itself such as sepsis, stroke or arrhythmia.",
      answerLabel: "Head injury on anticoagulant and long lie",
      rule: "Fall on anticoagulant plus drowsy: scan the head.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 84-year-old woman has become slower and weaker over two years and has lost weight. She manages washing and dressing but needs help with shopping and heavy housework, and is not bedbound or terminally ill.",
      lead: "Which description best fits her on the Clinical Frailty Scale?",
      options: [
        { text: "Mildly frail: needs help with instrumental activities such as shopping and housework", why: "Correct. Dependence on others for instrumental activities with preserved personal care fits mild frailty." },
        { text: "Managing well: symptoms well controlled, not regularly active", why: "She already depends on help for instrumental activities.", errorType: "threshold" },
        { text: "Severely frail: completely dependent for personal care", why: "She still washes and dresses herself.", errorType: "threshold" },
        { text: "Terminally ill", why: "The stem says she is not; that category is for life expectancy under about six months.", errorType: "reading" },
        { text: "Not frail because she has no single serious disease", why: "Frailty is about reserve and function, not one diagnosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The CFS grades function: help with instrumental activities is mild frailty; help with personal care is moderate to severe frailty.",
      rule: "Shopping help: mild; washing help: moderate.",
    },
    q4: {
      kind: "investigation",
      stem: "A frail 88-year-old man in a care home has become more confused and unsteady over two days. He has no fever and no localising symptoms.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Assess for acute illness: observations, bloods, urinalysis, ECG and a delirium screen", why: "Correct. New confusion and unsteadiness in frailty are an acute illness presentation until shown otherwise." },
        { text: "Attribute it to progression of dementia", why: "A change over two days points to delirium, not slow dementia.", errorType: "discrimination" },
        { text: "Start a sedative for agitation", why: "Sedatives worsen delirium and fall risk; find the cause first.", errorType: "application" },
        { text: "Arrange outpatient memory clinic review", why: "Delays treatment of an acute cause.", errorType: "sequencing" },
        { text: "Treat empirically for urinary infection on a positive urine dipstick alone", why: "Dipstick results are unreliable in older adults and can miss the real cause.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Atypical presentation is the rule in frailty: look for infection, dehydration, metabolic disturbance, medicines, constipation, retention and pain.",
      rule: "New change in frailty: hunt the trigger.",
    },
    q5: {
      kind: "management",
      stem: "A frail 79-year-old woman has had two falls in three months. She takes a benzodiazepine at night, an alpha-blocker, a diuretic and an anticholinergic for bladder symptoms. Lying and standing blood pressure shows a postural drop.",
      lead: "What is the single most useful next step?",
      options: [
        { text: "Structured medication review with deprescribing of fall-risk medicines", why: "Correct. Several of her medicines cause sedation, confusion or postural hypotension." },
        { text: "Add a further antihypertensive", why: "Would worsen postural hypotension.", errorType: "application" },
        { text: "Advise her to stay in bed to avoid falls", why: "Bed rest causes deconditioning and raises later fall risk.", errorType: "mechanism" },
        { text: "Admit for urgent CT head", why: "No head injury or neurological change is described.", errorType: "application" },
        { text: "Refer for hip protectors only", why: "May reduce injury but does not treat the cause of falls.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Medicines are among the commonest reversible contributors to falls in frailty; deprescribing comes alongside strength and balance work.",
      rule: "Falls plus many pills: review the pills.",
      safetyCritical: true,
    },
  },
  levels: {
    "Physiological reserve across many systems falls": { beginner: "Spare capacity wears down" },
    "Muscle mass and strength decline (sarcopenia)": { beginner: "Muscles shrink and weaken" },
    "Cognitive and sensory reserve shrink": { beginner: "The brain has less spare capacity" },
    "Multimorbidity and polypharmacy add load": { beginner: "Many illnesses and tablets" },
    "Poor nutrition, inactivity and isolation erode reserve further": { beginner: "Eating, moving and seeing people less" },
    "A minor stressor overwhelms what reserve is left": { beginner: "A small illness tips the balance" },
    "Frailty syndromes: falls, delirium, immobility, incontinence": { beginner: "Falls, confusion, stuck in bed" },
    "Slow gait, weak grip and a high frailty score": { beginner: "Slow walking and a high frailty score" },
    "Lasting loss of independence, care home admission or death": { beginner: "Not getting back to how things were" },
  },
  enquiry: {
    opening: "Two people of the same age with the same diseases can differ hugely in how well they bounce back from illness.",
    questions: [
      {
        question: "Can frailty be prevented or reversed?",
        status: "emerging",
        answer: {
          beginner: "Partly. Regular exercise that builds strength and balance, enough food and protein, and stopping unhelpful medicines can make some people less frail, especially early on.",
          student: "Multicomponent interventions combining resistance and balance exercise, nutrition and medication review can improve strength, function and frailty status in some people, particularly those who are pre-frail or mildly frail. Effects on hard outcomes such as care home admission and death are less certain.",
          advanced: "Trials vary in how they define frailty, which outcome they measure and how long they follow people, so pooled effects are hard to interpret. Adherence falls once supervised programmes end, and the most severely frail are often excluded, so it is unclear how far benefit extends to them.",
        },
        discriminate: "Do supervised multicomponent programmes reduce care home admission in moderately frail people over several years, compared with usual care?",
        limits: "Different frailty definitions and short follow-up limit comparison between studies.",
        claims: ["GMP-GFR-010"],
      },
    ],
  },
  sources: [S.ng56, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-GFR-010", text: "Frailty as loss of physiological reserve across systems; phenotype and cumulative deficit models; sarcopenia, cognitive reserve, multimorbidity, polypharmacy, nutrition and isolation as contributors; minor stressors and atypical presentation; frailty syndromes; deconditioning and adverse outcomes; evidence on multicomponent interventions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-GFR-001", text: "Multimorbidity is 2 or more long-term conditions, including symptom complexes such as frailty. Use a multimorbidity approach for anyone on 15 or more regular medicines and consider it at 10 to 14; consider tools such as the eFI to find people at risk of unplanned admission. Consider assessing frailty in people with multimorbidity, cautiously in acute illness and without physical performance tests then. Primary care: informal gait speed, self-rated health 6 or less out of 10, more than 5 seconds to walk 4 metres, or PRISMA-7 score 3 or more. Hospital outpatients: also Timed Up and Go over 12 seconds.", source: "nice-ng56", locator: "Recommendations 1.1.1 and 1.3.2 to 1.4.5", review: "unreviewed" },
    { id: "GMP-GFR-020", text: "Recognition with a validated tool (Clinical Frailty Scale scored on baseline function, electronic frailty index in primary care); gait speed, timed up and go and grip strength; search for the acute trigger with observations, bloods, urinalysis and ECG; delirium screen such as the 4AT; medication review with explicit criteria such as STOPP/START; lying and standing blood pressure; comprehensive geriatric assessment; hospital harm prevention; deprescribing; strength and balance exercise; nutrition and vitamin D; advance care planning; referral to geriatric, falls, social and palliative care services. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
