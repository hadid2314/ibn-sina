import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Postpartum (puerperal) psychosis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 */
export const postpartumPsychosis: TopicPage = {
  slug: "postpartum-psychosis",
  vignette: {
    text:
      "Five days after the birth of her first child, a 31-year-old woman has barely slept for three nights and does not seem to need to. Her partner says she is talking fast, pacing and writing pages of notes, and at times seems bewildered and does not know what day it is. This morning she said the baby has been chosen for a special purpose and that the midwives are sending her signals. She has bipolar disorder and stopped her medicine before conceiving.",
    question: "Why can this not wait for a routine appointment, and where should she be cared for?",
    reveal:
      "Postpartum psychosis. The onset within days of birth, sleeplessness, elation, perplexity and delusions about the baby in a woman with bipolar disorder make this a psychiatric emergency: her state can change within hours and there is risk to her and the baby. She needs specialist assessment within 4 hours, exclusion of a physical cause, and admission, ideally to a mother and baby unit, with antipsychotic treatment.",
  },
  summary: {
    beginner:
      "Postpartum psychosis is a rare but serious mental illness that starts suddenly, usually within two weeks of giving birth. The mother may be very high or very low, confused, hardly sleeping, and may believe or hear things that are not real. It is an emergency because she can become unwell very quickly, but with hospital treatment most women recover fully.",
    student:
      "Postpartum psychosis affects about 1 to 2 in 1,000 births, with onset typically in the first two weeks. It usually has a mood component (mania, depression or a mixed state) with delusions, hallucinations, perplexity and rapid fluctuation. The strongest risk factors are bipolar disorder, a previous postpartum psychosis and a first-degree family history. It is a psychiatric emergency: assessment by specialist services within 4 hours, exclusion of organic causes (sepsis, eclampsia, thyroid disease, encephalitis, drugs), and admission to a mother and baby unit (MBU). Treatment is an antipsychotic, often with a mood stabiliser and short-term benzodiazepine; electroconvulsive therapy (ECT) is used for severe or unresponsive illness. The Mental Health Act may be needed. Recurrence after later births is common, so future pregnancies need a plan.",
    advanced:
      "Most cases behave as bipolar-spectrum episodes triggered by childbirth rather than as primary schizophrenia, yet about half occur in women with no psychiatric history, so risk prediction is poor. Hormone withdrawal, circadian and sleep disruption and immune changes are all proposed triggers, and none explains why the same woman may be well after one birth and psychotic after another. The delirium-like perplexity also means an organic cause, including autoimmune encephalitis, must be actively excluded.",
  },
  normal: {
    beginner: "After birth, hormones fall fast and sleep is broken. Most mothers stay in touch with reality throughout, even when tired and emotional.",
    student: "Delivery of the placenta causes a rapid fall in oestrogen and progesterone, and sleep is fragmented. Mood lability in the first week is common, but orientation, reality testing and the ability to care for the baby are preserved.",
    advanced: "Oestrogen modulates dopaminergic transmission, so its abrupt withdrawal has been proposed to alter dopamine receptor sensitivity; sleep loss is itself a recognised trigger of mania in bipolar disorder.",
  },
  keyPoints: [
    "Onset within days to two weeks of birth; about 1 to 2 per 1,000 births.",
    "Bipolar disorder or a previous postpartum psychosis are the strongest risk factors.",
    "Mania or depression with delusions, hallucinations, perplexity and rapid fluctuation.",
    "A psychiatric emergency: specialist assessment within 4 hours and usually admission to a mother and baby unit.",
    "Exclude physical causes of an acute confusional state after birth.",
    "Plan future pregnancies with perinatal mental health services.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: bipolar disorder, previous episode, family history",
      why: { beginner: "Women who have bipolar disorder, who have had this illness before, or whose mother or sister had it are at much higher risk.", student: "Bipolar disorder, previous postpartum psychosis and a first-degree relative with postpartum psychosis or bipolar disorder. Many affected women have none of these." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: childbirth, hormone withdrawal, sleep loss",
      why: { beginner: "The birth itself is the trigger, with its sudden hormone drop and nights without sleep. Stopping regular medicine adds to the risk.", student: "Abrupt fall in oestrogen and progesterone, sleep deprivation and circadian disruption; a first baby carries higher risk; stopping a mood stabiliser around pregnancy removes protection." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Dysregulated dopamine and mood circuits",
      from: [{ id: "predisposing", verb: "lowers the threshold for", type: "risk" }, { id: "precipitating", verb: "is thought to trigger", type: "causes" }],
      uncertain: true,
      why: { beginner: "In a vulnerable brain the changes after birth seem to upset the chemical systems that control mood and the sense of what is real. Exactly how is not known.", student: "Proposed: altered dopamine sensitivity after oestrogen withdrawal, a sleep-loss trigger of mania, and immune change after delivery. The causal chain is not established." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "mood",
      kind: "symptom",
      label: "Mania, depression or mixed mood with insomnia",
      from: [{ id: "neuro", verb: "produces", type: "causes" }],
      why: { beginner: "She may be speeded up, restless and not sleeping, or deeply low, and can swing between the two.", student: "Early signs are insomnia, restlessness and irritability, progressing to elation, overactivity and pressured speech, or to severe depression; mixed states are common." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "psychosis",
      kind: "symptom",
      label: "Delusions and hallucinations, often about the baby",
      from: [{ id: "neuro", verb: "produces", type: "causes" }],
      predict: "The delusions often concern the baby. Why does that matter for risk?",
      why: { beginner: "She may believe things that are not true, often about the baby, or hear voices.", student: "Delusions (grandiose, persecutory, or that the baby is special, changed or in danger) and hallucinations. Content involving the baby, or commands, increases risk." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Perplexity and rapid fluctuation on mental state examination",
      from: [{ id: "mood", verb: "and psychosis appear as", type: "reveals" }, { id: "psychosis", verb: "appears as", type: "reveals" }],
      why: { beginner: "She can seem bewildered and may look well one hour and very unwell the next.", student: "Perplexity, disorientation and a picture that changes from hour to hour; lucid intervals can falsely reassure. Insight is usually lost." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Normal infection screen, bloods and thyroid function",
      from: [{ id: "mse", verb: "prompts a search for physical causes, giving", type: "reveals" }],
      why: { beginner: "Tests are done to make sure an infection or other physical illness is not the cause. In postpartum psychosis they come back normal.", student: "A delirium-like state after birth has a differential of sepsis, eclampsia, thyroid disease, electrolyte disturbance, encephalitis, cerebral venous thrombosis and drugs; normal results support a primary psychiatric cause." },
      claims: ["PSY-PPP-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Risk to mother and baby: suicide, neglect, rarely infanticide",
      from: [{ id: "psychosis", verb: "with loss of insight creates", type: "risk" }, { id: "mood", verb: "adds to", type: "risk" }],
      why: { beginner: "Because she has lost touch with reality, she may act on false beliefs or be unable to care for herself or the baby.", student: "Suicide, self-neglect, inability to care for the infant and, rarely, harm to the infant driven by delusional beliefs. This is why admission is usual." },
      claims: ["PSY-PPP-010"],
    },
    {
      id: "recurrence",
      kind: "complication",
      label: "Recurrence after later births and later bipolar episodes",
      from: [{ id: "predisposing", verb: "persists, giving a high chance of", type: "risk" }],
      why: { beginner: "After recovery the illness can return after another baby, or at other times as bipolar disorder.", student: "The risk after a subsequent birth is high, and many women have later non-puerperal mood episodes. A depressive phase commonly follows the acute illness." },
      claims: ["PSY-PPP-010"],
    },
  ],
  mindMap: [
    { label: "Predisposing", items: ["Bipolar disorder", "Previous postpartum psychosis", "Family history", "First baby"] },
    { label: "Precipitating", items: ["Childbirth", "Sleep deprivation", "Stopping a mood stabiliser"] },
    { label: "Features", items: ["Insomnia", "Elation or depression", "Delusions", "Hallucinations", "Perplexity", "Fluctuation"] },
    { label: "Exclude", items: ["Sepsis", "Eclampsia", "Thyroid disease", "Encephalitis", "Cerebral venous thrombosis", "Drugs and withdrawal"] },
    { label: "Treatment", items: ["Mother and baby unit", "Antipsychotic", "Mood stabiliser", "Short-term benzodiazepine", "Electroconvulsive therapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden change in the first two weeks after birth", node: "precipitating", presents: ["mental-health-problems-in-pregnancy-or-postpartum", "puerperium"] },
      { text: "Severe insomnia, restlessness, elation or irritability", node: "mood", presents: ["altered-mood", "sleep-problems", "agitation"] },
      { text: "False beliefs, often about the baby", node: "psychosis", presents: ["delusions"] },
      { text: "Hearing voices or seeing things", node: "psychosis", presents: ["hallucinations"] },
      { text: "Bewilderment and disorientation", node: "mse", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Mental state: pressured speech, labile mood, perplexity, delusions, loss of insight", node: "mse", presents: ["pressure-of-speech", "behaviour-personality-change"] },
      { text: "Picture changes from hour to hour", node: "mse" },
      { text: "Normal temperature, blood pressure and neurological examination", node: "screen" },
    ],
    labs: [
      { text: "Full blood count, CRP, urea and electrolytes, glucose and thyroid function normal", node: "screen" },
      { text: "Urine negative for infection and protein", node: "screen" },
    ],
  },
  investigations: {
    initial: [
      { test: "Urgent mental state and risk assessment, with a collateral history from the partner or family", shows: { beginner: "Shows how unwell she is and whether she and the baby are safe.", student: "Establishes psychotic and mood features, fluctuation, insight, thoughts about the baby and immediate risk. Do not leave her alone with the baby while this is done." }, node: "risk", claims: ["PSY-PPP-020"] },
      { test: "Observations, physical and neurological examination", shows: "Fever, hypertension, seizures or focal signs point to an organic cause.", node: "screen", claims: ["PSY-PPP-020"] },
    ],
    confirmatory: [
      { test: "Bloods (full blood count, CRP, urea and electrolytes, liver and thyroid function, glucose), urinalysis and culture", shows: "Exclude sepsis, pre-eclampsia, metabolic and thyroid causes.", node: "screen", claims: ["PSY-PPP-020"] },
    ],
    definitive: [
      { test: "Brain imaging, lumbar puncture or EEG when there are neurological signs, seizures or an atypical course", shows: "Exclude encephalitis, cerebral venous thrombosis and other structural causes. The diagnosis itself is clinical.", node: "screen", claims: ["PSY-PPP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat as an emergency: referral for assessment by perinatal mental health or crisis services within 4 hours; do not leave the mother unsupervised with the baby", claims: ["PSY-PPP-001", "PSY-PPP-020"] },
      { action: "Admit, ideally to a mother and baby unit; use the Mental Health Act if she lacks insight and refuses necessary admission", claims: ["PSY-PPP-001", "PSY-PPP-020"] },
    ],
    firstLine: [
      { action: "Antipsychotic medicine, with a short-term benzodiazepine for agitation and sleep", detail: "The choice takes breastfeeding into account and is made by the specialist team.", claims: ["PSY-PPP-020"] },
      { action: "Support the relationship with the baby, involve the partner and family, and safeguard the infant", claims: ["PSY-PPP-020"] },
    ],
    definitive: [
      { action: "Add or restart a mood stabiliser such as lithium where indicated; lithium is generally not combined with breastfeeding, and valproate is avoided in women who could become pregnant", claims: ["PSY-PPP-001", "PSY-PPP-020"] },
      { action: "After recovery: follow-up for the depressive phase, relapse prevention, contraception advice and a written plan for future pregnancies", claims: ["PSY-PPP-020"] },
    ],
    escalation: [
      { action: "Severe, life-threatening or unresponsive illness (not eating or drinking, catatonia, high suicide risk): electroconvulsive therapy", claims: ["PSY-PPP-020"] },
    ],
  },
  reasoning: [
    { answer: "After birth hormones fall and sleep is disrupted, but contact with reality is normally preserved." },
    { answer: "In a vulnerable woman childbirth triggers an acute mood episode with psychosis." },
    { answer: "Loss of insight, false beliefs about the baby and rapid fluctuation put mother and infant at risk." },
    { answer: "Within days of birth: sleeplessness, elation or depression, delusions, hallucinations and perplexity that come and go." },
    { answer: "Baby blues, postnatal depression, delirium from sepsis or eclampsia, thyroid disease, encephalitis, substance use or withdrawal." },
    { answer: "Any psychotic symptom after birth is an emergency; fever, seizures, hypertension or focal signs mean an organic cause until excluded." },
    { answer: "Keep both safe, exclude physical illness, admit to a mother and baby unit and treat with an antipsychotic and mood stabiliser." },
    { answer: "Breastfeeding wishes shape the choice of medicine; refusal with high risk brings in the Mental Health Act; severe illness brings in electroconvulsive therapy." },
  ],
  twist: {
    change: "The same woman has a temperature of 38.9 degrees, a fast pulse and offensive lochia.",
    consequence: "Acute confusion with fever after birth is sepsis until proven otherwise: she needs urgent medical assessment and treatment first, with psychiatric input alongside.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman with bipolar disorder is at high risk of psychosis in the days after childbirth.",
      prompt: "Name the predisposing and precipitating factors and state what is uncertain.",
      keyPoints: ["Bipolar disorder lowers the threshold", "Hormone withdrawal after delivery", "Sleep deprivation triggers mania", "Stopping a mood stabiliser removes protection", "Exact mechanism not established"],
      model: "Bipolar disorder gives an underlying vulnerability of mood-regulating and dopaminergic systems. Childbirth adds abrupt oestrogen withdrawal and severe sleep loss, both proposed triggers of mania, and protection is reduced if a mood stabiliser was stopped. The result is an acute mood episode with psychotic features, though the precise pathway is unproven.",
      rule: "Bipolar vulnerability plus childbirth.",
    },
    q2: {
      kind: "recognition",
      stem: "A midwife visits a woman on day 6. She is suspicious, has not slept for two nights, and says the baby is not hers. An hour later she seems calm and chats normally.",
      prompt: "What is the diagnosis and does the calm spell change the urgency?",
      keyPoints: ["Onset in the first two weeks", "Delusion about the baby", "Fluctuation with lucid intervals", "Still needs assessment within 4 hours"],
      model: "Postpartum psychosis. Lucid intervals are typical and do not lower the urgency; she needs specialist assessment within 4 hours and should not be left alone with the baby.",
      answerLabel: "Postpartum psychosis",
      rule: "Lucid intervals do not reassure.",
    },
    q3: {
      kind: "management",
      stem: "A woman 8 days after birth has grandiose delusions about her baby, pressured speech and no insight. Physical examination and observations are normal. She is breastfeeding.",
      lead: "What is the most appropriate setting for her care?",
      options: [
        { text: "Admission to a mother and baby unit", why: "Correct. Specialist inpatient care that keeps mother and baby together safely." },
        { text: "Routine GP review in one week", why: "This is an emergency; a week is unsafe.", errorType: "threshold" },
        { text: "Health visitor support at home only", why: "Appropriate for the baby blues, not for psychosis.", errorType: "discrimination" },
        { text: "Referral for talking therapy", why: "Psychological therapy is not the first treatment in acute psychosis.", errorType: "sequencing" },
        { text: "Admission to a postnatal ward for rest", why: "Does not provide psychiatric treatment or the right observation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Postpartum psychosis usually needs admission, and a mother and baby unit is preferred so that they are not separated.",
      rule: "Psychosis after birth: mother and baby unit.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A woman 4 days after an emergency caesarean section becomes acutely confused and agitated and says the staff are poisoning her.",
      lead: "What should be done first?",
      options: [
        { text: "Observations, examination and blood and urine tests for a physical cause", why: "Correct. Sepsis, eclampsia and metabolic causes must be excluded in acute confusion after birth." },
        { text: "Start an antidepressant", why: "Does not treat psychosis and may worsen mania.", errorType: "mechanism" },
        { text: "Reassure that this is the baby blues", why: "The blues do not cause confusion or delusions.", errorType: "discrimination" },
        { text: "Arrange outpatient psychiatry in two weeks", why: "Far too slow for an emergency.", errorType: "threshold" },
        { text: "Discharge home with family", why: "Unsafe while she is acutely unwell and unassessed.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A delirium-like presentation after birth needs an organic cause excluded at the same time as urgent psychiatric assessment.",
      rule: "Confused after birth: exclude the physical first.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most strongly separates postpartum psychosis from postnatal depression?",
      lead: "Choose one.",
      options: [
        { text: "Abrupt onset in the first two weeks with delusions and perplexity", why: "Correct. Early, sudden and psychotic." },
        { text: "Tearfulness", why: "Occurs in the blues, depression and psychosis.", errorType: "discrimination" },
        { text: "Difficulty sleeping", why: "Common to all new mothers, though it is severe in psychosis.", errorType: "discrimination" },
        { text: "Worry about the baby's health", why: "Typical of anxiety and depression too.", errorType: "reading" },
        { text: "Feeling tired", why: "Non-specific.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Postnatal depression is usually gradual and later, without loss of contact with reality.",
      rule: "Sudden, early, psychotic.",
    },
  },
  levels: {
    "Predisposing: bipolar disorder, previous episode, family history": { beginner: "A higher starting risk" },
    "Precipitating: childbirth, hormone withdrawal, sleep loss": { beginner: "Birth, hormone drop and no sleep" },
    "Dysregulated dopamine and mood circuits": { beginner: "Brain chemistry is upset" },
    "Mania, depression or mixed mood with insomnia": { beginner: "Very high or very low, not sleeping" },
    "Delusions and hallucinations, often about the baby": { beginner: "False beliefs and voices" },
    "Perplexity and rapid fluctuation on mental state examination": { beginner: "Bewildered, changing by the hour" },
    "Normal infection screen, bloods and thyroid function": { beginner: "Tests find no physical cause" },
    "Risk to mother and baby: suicide, neglect, rarely infanticide": { beginner: "Mother and baby may be unsafe" },
    "Recurrence after later births and later bipolar episodes": { beginner: "It can come back" },
  },
  enquiry: {
    opening: "About half of women who develop postpartum psychosis have never had a mental illness before.",
    questions: [
      {
        question: "Why does childbirth trigger psychosis in a small number of women, and often only after some of their births?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. The drop in hormones, the lack of sleep and changes in the immune system after birth are all suspects, acting on a brain that is already prone to mood illness.",
          student: "The close link with bipolar disorder and with family history points to an inherited vulnerability that childbirth unmasks. Hormone withdrawal, sleep loss and immune change are the main candidate triggers, but none has been shown to be necessary or sufficient.",
          advanced: "The specificity to childbirth rather than to pregnancy, the excess after first births and the variable recurrence within one woman are not explained by hormones alone. Work on circadian disruption and on postpartum immune activation is ongoing and unsettled.",
        },
        discriminate: "Would protecting sleep in the first week after birth reduce episodes in high-risk women, independent of medicine?",
        limits: "The illness is rare and acute, so studies are small and mostly retrospective.",
        claims: ["PSY-PPP-010"],
      },
    ],
  },
  sources: [S.cg192, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PPP-010", text: "Incidence and timing of postpartum psychosis, its link with bipolar disorder and family history, proposed hormonal, sleep and immune triggers and their uncertainty, the clinical features including perplexity and fluctuation, risks to mother and infant, and recurrence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PPP-001", text: "NICE CG192: at booking and in the early postnatal period, and at later contacts in the first year, consider asking the 2 depression identification questions and the GAD-2; if positive, at risk or of concern, consider the EPDS or PHQ-9 as part of a full assessment or refer to the GP (or to mental health services if severe illness is suspected); refer all women with suspected or past severe mental illness to secondary (preferably perinatal) mental health services; refer suspected postpartum psychosis for assessment within 4 hours; for persistent subthreshold or mild to moderate depression consider facilitated self-help; for moderate or severe depression consider a high-intensity psychological intervention such as CBT and/or a TCA, SSRI or SNRI, weighing breastfeeding and medicine risks with specialist advice; no valproate or carbamazepine for mental health problems in women planning pregnancy, pregnant or breastfeeding; inpatient care within 12 months of childbirth should normally be in a specialist mother and baby unit.", source: "nice-cg192", locator: "Recommendations 1.4.2-1.4.36, 1.5.4-1.5.12, 1.8.1-1.8.8, 1.10.1", review: "unreviewed" },
    { id: "PSY-PPP-020", text: "Emergency assessment within 4 hours, exclusion of organic causes with examination, bloods, urine and selective imaging, admission to a mother and baby unit, use of the Mental Health Act, antipsychotic and mood stabiliser treatment with attention to breastfeeding, avoidance of valproate, electroconvulsive therapy for severe illness and planning for future pregnancies. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
