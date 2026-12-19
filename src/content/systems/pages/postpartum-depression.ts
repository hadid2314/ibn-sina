import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Postpartum (postnatal) depression. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 * Postpartum psychosis has its own page.
 */
export const postpartumDepression: TopicPage = {
  slug: "postpartum-depression",
  vignette: {
    text:
      "A 29-year-old woman attends with her 7-week-old first baby. For the past month she has felt flat and tearful most of the day, no longer enjoys things and lies awake even when the baby sleeps. She says she is a useless mother and that the baby would be better off with someone else. She had a period of low mood at university. The baby is feeding and growing well.",
    question: "Why is this more than the tearfulness many mothers have in the first week, and what must you ask about today?",
    reveal:
      "Postnatal depression. The low mood and loss of enjoyment have lasted for weeks rather than days, began after the first fortnight and come with guilt and ideas of being an inadequate mother. Ask directly about thoughts of self-harm, suicide and harm to the baby, and about support at home. Treatment is talking therapy, an antidepressant compatible with breastfeeding if needed, and involvement of the health visitor and perinatal mental health team according to severity.",
  },
  summary: {
    beginner:
      "Many mothers are weepy for a few days after giving birth, and that passes by itself. Postnatal depression is different: a low mood that lasts for weeks, takes away enjoyment and makes a mother feel guilty or unable to cope. It is common and treatable with support, talking therapy and sometimes medicine. Health workers always ask about thoughts of self-harm so that the mother and baby are kept safe.",
    student:
      "Postnatal depression (PND) is a depressive episode arising in the postnatal year, most often in the first few months, affecting roughly 1 in 10 mothers. Core features are those of depression (low mood, anhedonia, low energy) with prominent guilt, anxiety about the baby and a sense of failing as a mother. Distinguish it from the baby blues (tearfulness and lability around days 3 to 5, settling within about two weeks) and from postpartum psychosis (an emergency). Screen with the two depression identification questions and the Edinburgh Postnatal Depression Scale (EPDS); assess risk to mother and baby. Treat with guided self-help or cognitive behavioural therapy (CBT), adding a selective serotonin reuptake inhibitor (SSRI) such as sertraline for moderate to severe illness; refer severe illness to perinatal mental health services, with a mother and baby unit if admission is needed.",
    advanced:
      "The model of abrupt hormone withdrawal acting on a vulnerable brain explains only part of the picture: hormone levels after birth do not differ reliably between women who do and do not become depressed, many episodes begin in pregnancy, and fathers and adoptive parents also develop depression after a baby arrives. Sensitivity to normal hormonal change, sleep disruption, inflammation and psychosocial load probably interact. A first severe episode after childbirth should prompt screening for bipolar disorder before an antidepressant is started alone.",
  },
  normal: {
    beginner: "After a birth, hormone levels fall quickly, sleep is broken and life changes overnight. Most mothers adjust over a few weeks with support, and a few weepy days in the first week are normal.",
    student:
      "Oestrogen and progesterone fall sharply after delivery of the placenta. Transient emotional lability in the first week (the baby blues) affects more than half of mothers and resolves without treatment. Bonding, sleep and mood normally stabilise over the following weeks.",
    advanced: "The hypothalamic-pituitary-adrenal axis, suppressed by placental hormones in late pregnancy, takes weeks to recover; thyroid function may also be disturbed by postpartum thyroiditis, which can mimic or worsen mood change.",
  },
  keyPoints: [
    "Baby blues: days 3 to 5, settles within about two weeks, needs reassurance only.",
    "Postnatal depression: depressive symptoms lasting two weeks or more in the postnatal year.",
    "Always ask about thoughts of self-harm, suicide and harm to the baby.",
    "Screen with the depression identification questions and the Edinburgh Postnatal Depression Scale.",
    "Confusion, delusions or hallucinations after birth mean postpartum psychosis: psychiatric assessment within 4 hours.",
    "Suicide is a leading cause of maternal death in the year after pregnancy.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: past or antenatal depression, family history, adversity",
      why: { beginner: "Some mothers start with a higher chance of depression, because of earlier episodes, depression in the family or a hard start in life.", student: "The strongest predictors are previous depression, depression or anxiety in pregnancy, family history, poor social support, relationship difficulty and domestic abuse." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: birth, hormone fall, sleep loss, new demands",
      why: { beginner: "The birth brings a sudden drop in hormones, broken nights and a new role all at once.", student: "Abrupt oestrogen and progesterone withdrawal, sleep deprivation, a traumatic or complicated birth, a baby who is unwell or hard to feed, and loss of previous roles." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Altered stress and mood regulation in a sensitive brain",
      from: [{ id: "predisposing", verb: "makes the brain more sensitive to", type: "risk" }, { id: "precipitating", verb: "is thought to disturb", type: "causes" }],
      uncertain: true,
      predict: "Hormones fall in every mother after birth. Why do only some become depressed?",
      why: { beginner: "Every mother has the hormone drop. In some, the brain systems that steady mood seem more sensitive to it. This is not fully understood.", student: "Proposed mechanisms include differential sensitivity to normal steroid withdrawal (including neuroactive metabolites acting at GABA-A receptors), altered stress-axis recovery and monoamine changes. None is established as the single cause." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "thoughts",
      kind: "process",
      label: "Negative thoughts: guilt, failure as a mother",
      from: [{ id: "neuro", verb: "together with circumstances produces", type: "causes" }],
      why: { beginner: "She starts to believe she is a bad mother, and reads every difficulty as proof.", student: "Depressive cognitions centre on the baby and the maternal role: guilt, inadequacy, worry that the baby is unwell and intrusive thoughts of harm that she finds distressing." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "mood",
      kind: "symptom",
      label: "Persistent low mood, anhedonia, poor sleep, anxiety",
      from: [{ id: "neuro", verb: "is felt as", type: "causes" }, { id: "thoughts", verb: "deepen", type: "worsens" }],
      why: { beginner: "A flat, sad mood most days for weeks, with no enjoyment, tiredness beyond normal new-parent tiredness and constant worry.", student: "Low mood, anhedonia and fatigue for at least two weeks, with insomnia beyond that caused by the baby, appetite change, poor concentration and marked anxiety." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "perpetuating",
      kind: "process",
      label: "Perpetuating: isolation, exhaustion, shame, not seeking help",
      from: [{ id: "mood", verb: "leads to withdrawal and", type: "causes" }],
      why: { beginner: "She hides how she feels, sees fewer people and gets more tired, which keeps the low mood going.", student: "Withdrawal, sleep loss, stigma and fear that the baby will be removed delay help-seeking and maintain the episode; these are targets for treatment." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "scale",
      kind: "lab",
      label: "Raised Edinburgh Postnatal Depression Scale score",
      from: [{ id: "mood", verb: "is measured by", type: "reveals" }],
      why: { beginner: "A short questionnaire about the past week helps to pick up depression and how severe it is.", student: "The EPDS is a 10-item self-report scale for the past seven days, including an item on self-harm. A raised score supports, but does not make, the diagnosis; any positive self-harm item needs a risk assessment." },
      claims: ["PSY-PND-001", "PSY-PND-020"],
    },
    {
      id: "bonding",
      kind: "complication",
      label: "Impaired bonding and effects on infant development",
      from: [{ id: "perpetuating", verb: "if untreated can lead to", type: "risk" }],
      why: { beginner: "A mother who is very low may find it hard to respond to her baby, which can affect the baby over time.", student: "Reduced sensitivity and responsiveness can affect attachment and later emotional and cognitive development; treatment of the mother reduces this risk." },
      claims: ["PSY-PND-010"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Self-harm and suicide; rarely harm to the baby",
      from: [{ id: "thoughts", verb: "when severe carry a risk of", type: "risk" }],
      why: { beginner: "A few mothers feel so hopeless that they think of ending their lives. Asking about this is safe and essential.", student: "Suicide is a leading cause of maternal death in the postnatal year. Red flags are a recent significant change in mental state, new thoughts or acts of violent self-harm, and new persistent ideas of incompetence as a mother or estrangement from the baby." },
      claims: ["PSY-PND-010"],
    },
  ],
  mindMap: [
    { label: "Predisposing", items: ["Previous depression", "Antenatal depression or anxiety", "Family history", "Poor social support", "Domestic abuse"] },
    { label: "Precipitating", items: ["Hormone withdrawal", "Sleep deprivation", "Traumatic birth", "Unwell baby", "Feeding difficulty"] },
    { label: "Perpetuating", items: ["Isolation", "Exhaustion", "Stigma", "Fear of losing the baby"] },
    { label: "Tell apart", items: ["Baby blues", "Postpartum psychosis", "Postpartum thyroiditis", "Anaemia", "Bipolar disorder"] },
    { label: "Treatment", items: ["Guided self-help", "Cognitive behavioural therapy", "Interpersonal therapy", "Sertraline", "Perinatal mental health team", "Mother and baby unit"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low mood and loss of enjoyment for two weeks or more", node: "mood", presents: ["altered-mood", "mental-health-problems-in-pregnancy-or-postpartum"] },
      { text: "Insomnia even when the baby sleeps, exhaustion", node: "mood", presents: ["sleep-problems", "fatigue"] },
      { text: "Excessive worry about the baby, irritability", node: "mood", presents: ["feeling-anxious"] },
      { text: "Guilt and ideas of being a bad mother", node: "thoughts" },
      { text: "Thoughts of self-harm or suicide", node: "risk", presents: ["suicidal-thoughts"] },
    ],
    signs: [
      { text: "Mental state: flat or tearful affect, slowed or agitated, depressive thought content, no psychotic features", node: "mood" },
      { text: "Reduced warmth or responsiveness when handling the baby", node: "bonding" },
      { text: "Self-neglect or missed appointments", node: "perpetuating", presents: ["self-neglect"] },
    ],
    labs: [
      { text: "Raised Edinburgh Postnatal Depression Scale score", node: "scale" },
      { text: "Thyroid function and full blood count usually normal (checked to exclude thyroiditis and anaemia)", node: "mood" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Depression identification questions at every postnatal contact",
        shows: {
          beginner: "Two short questions about feeling down and losing interest over the past month pick out mothers who need a fuller assessment.",
          student: "Low mood or hopelessness, and little interest or pleasure, during the past month. A positive answer to either prompts fuller assessment; two anxiety questions are asked alongside.",
        },
        node: "mood",
        claims: ["PSY-PND-001"],
      },
      { test: "Risk assessment: self-harm, suicide, harm to the baby, safeguarding and support at home", shows: "Determines urgency and setting of care. Ask directly; asking does not increase risk.", node: "risk", claims: ["PSY-PND-020"] },
    ],
    confirmatory: [
      { test: "Edinburgh Postnatal Depression Scale or PHQ-9, with a clinical interview and mental state examination", shows: "Severity and a baseline for monitoring. The diagnosis is clinical.", node: "scale", claims: ["PSY-PND-001"] },
    ],
    definitive: [
      { test: "Thyroid function and full blood count", shows: "Exclude postpartum thyroiditis and anaemia as causes of fatigue and low mood.", node: "mood", claims: ["PSY-PND-020"] },
      { test: "Screen for previous hypomania or mania", shows: "A bipolar illness changes the choice of medicine and the risk of psychosis.", node: "predisposing", claims: ["PSY-PND-001", "PSY-PND-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If there is suicidal intent, psychotic features, severe self-neglect or risk to the baby: same-day referral to perinatal mental health or crisis services", claims: ["PSY-PND-001", "PSY-PND-020"] },
      { action: "Agree a safety plan, involve the partner or family with consent, and tell the health visitor and GP", claims: ["PSY-PND-020"] },
    ],
    firstLine: [
      { action: "Persistent subthreshold symptoms or mild to moderate depression: consider facilitated self-help, with practical support for sleep and feeding", claims: ["PSY-PND-001", "PSY-PND-020"] },
      { action: "Moderate or severe: a high-intensity psychological intervention such as CBT, an antidepressant (TCA, SSRI or SNRI; sertraline is often chosen when breastfeeding) once the risks are understood, or both", detail: "Discuss the benefits and the small amounts that pass into breast milk; breastfeeding can usually continue.", claims: ["PSY-PND-001", "PSY-PND-020"] },
    ],
    definitive: [
      { action: "Continue treatment to remission and beyond, review regularly, and plan for future pregnancies because recurrence is common", claims: ["PSY-PND-001", "PSY-PND-020"] },
    ],
    escalation: [
      { action: "Severe or treatment-resistant illness: specialist perinatal mental health team; if admission is needed, a mother and baby unit so that they stay together; the Mental Health Act may be used when she will not accept necessary admission and the risk is high", claims: ["PSY-PND-001", "PSY-PND-020"] },
    ],
  },
  reasoning: [
    { answer: "After birth hormones fall and sleep is disrupted; brief tearfulness in the first week is normal and settles." },
    { answer: "In a vulnerable mother the changes of birth and its stresses tip mood regulation into a depressive episode." },
    { answer: "Low mood, guilt and withdrawal feed each other, affecting bonding and, when severe, creating a risk of suicide." },
    { answer: "Weeks of low mood, anhedonia, anxiety and guilt about mothering in the first postnatal months." },
    { answer: "Baby blues, postpartum psychosis, bipolar depression, postpartum thyroiditis, anaemia, normal exhaustion." },
    { answer: "Suicidal ideas, psychotic features, thoughts of harming the baby, estrangement from the baby or severe self-neglect need same-day specialist assessment." },
    { answer: "Match treatment to severity: support and talking therapy, add an SSRI compatible with breastfeeding, involve perinatal services for severe illness." },
    { answer: "Any history of mania, psychotic symptoms or high risk moves care to specialist services and away from an antidepressant alone." },
  ],
  twist: {
    change: "The same symptoms of tearfulness and feeling overwhelmed appear on day 4 after birth and she feels back to normal by day 10.",
    consequence: "This is the baby blues, not depression: it needs explanation, reassurance and support, with advice to return if the low mood lasts beyond two weeks.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Use the predisposing, precipitating and perpetuating framework to explain why a mother develops depression after childbirth.",
      prompt: "Give at least one factor of each type and say how they interact.",
      keyPoints: ["Predisposing: previous or antenatal depression, family history, poor support", "Precipitating: hormone withdrawal, sleep loss, difficult birth", "Perpetuating: isolation, exhaustion, shame", "The biological link is not fully established"],
      model: "A mother with a vulnerability such as previous depression meets the abrupt hormonal change, sleep loss and demands of a new baby. Mood regulation is disturbed, producing low mood and guilty thoughts about mothering. Withdrawal, exhaustion and reluctance to seek help then maintain the episode. The precise neurobiology is uncertain.",
      rule: "Vulnerability plus birth plus maintaining factors.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman is tearful, irritable and anxious on day 4 after an uncomplicated birth. She is sleeping between feeds, enjoys her baby and has no ideas of self-harm.",
      prompt: "What is this, and what do you do?",
      keyPoints: ["Onset around days 3 to 5", "Emotional lability without persistent anhedonia", "Resolves within about two weeks", "Reassure and review if it persists"],
      model: "The baby blues: a common, self-limiting lability in the first week. Reassure, support and advise review if symptoms last more than two weeks or worsen.",
      answerLabel: "Baby blues",
      rule: "Days, not weeks: blues.",
    },
    q3: {
      kind: "investigation",
      stem: "At a routine postnatal check a mother answers yes to feeling down and having little interest over the past month.",
      lead: "Which tool is most appropriate to assess her further?",
      options: [
        { text: "Edinburgh Postnatal Depression Scale", why: "Correct. A 10-item self-report scale designed for the perinatal period." },
        { text: "Mini-Mental State Examination", why: "A cognitive screen, not a mood scale.", errorType: "knowledge" },
        { text: "AUDIT questionnaire", why: "Screens for harmful alcohol use.", errorType: "knowledge" },
        { text: "Serum oestrogen level", why: "Hormone levels do not diagnose depression.", errorType: "mechanism" },
        { text: "CT of the head", why: "Not indicated without neurological features.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A positive identification question leads to fuller assessment with a validated scale and clinical interview.",
      rule: "Positive screen, then EPDS and interview.",
    },
    q4: {
      kind: "management",
      stem: "A breastfeeding mother at 10 weeks has moderate postnatal depression, no psychotic features and no suicidal intent. She would like to start a medicine alongside therapy and to keep breastfeeding.",
      lead: "Which is the most suitable choice?",
      options: [
        { text: "Sertraline", why: "Correct. An SSRI widely used in breastfeeding because little passes into milk." },
        { text: "Lithium", why: "Not a treatment for unipolar postnatal depression at this stage and generally avoided in breastfeeding.", errorType: "application" },
        { text: "Diazepam nightly", why: "Does not treat depression and can sedate the infant.", errorType: "knowledge" },
        { text: "St John's wort", why: "Unlicensed herbal product with interactions; not advised.", errorType: "knowledge" },
        { text: "Advise her to stop breastfeeding before any treatment", why: "Breastfeeding can usually continue with a suitable SSRI.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "An SSRI compatible with breastfeeding is offered for moderate to severe depression, with psychological therapy.",
      rule: "Breastfeeding and an SSRI can go together.",
    },
    q5: {
      kind: "discrimination",
      stem: "Six days after birth a woman with no psychiatric history becomes sleepless, perplexed and suspicious, and says the baby has been swapped. Her mood changes from hour to hour.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Postpartum psychosis", why: "Correct. Early onset, perplexity, delusions and fluctuating mood: a psychiatric emergency." },
        { text: "Baby blues", why: "The blues do not cause delusions or perplexity.", errorType: "discrimination" },
        { text: "Postnatal depression", why: "Usually a later, gradual onset without psychotic features.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Worry without loss of contact with reality.", errorType: "discrimination" },
        { text: "Normal adjustment to parenthood", why: "Delusional beliefs are never normal adjustment.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Delusions, confusion and rapid change in the first two weeks indicate postpartum psychosis and need assessment within 4 hours.",
      rule: "Psychotic features after birth: emergency.",
      safetyCritical: true,
    },
  },
  levels: {
    "Predisposing: past or antenatal depression, family history, adversity": { beginner: "A higher starting risk" },
    "Precipitating: birth, hormone fall, sleep loss, new demands": { beginner: "Birth, hormone drop and broken sleep" },
    "Altered stress and mood regulation in a sensitive brain": { beginner: "Mood control is unsettled" },
    "Negative thoughts: guilt, failure as a mother": { beginner: "Feeling like a bad mother" },
    "Persistent low mood, anhedonia, poor sleep, anxiety": { beginner: "Weeks of sadness and no enjoyment" },
    "Perpetuating: isolation, exhaustion, shame, not seeking help": { beginner: "Hiding it and getting more tired" },
    "Raised Edinburgh Postnatal Depression Scale score": { beginner: "A questionnaire shows depression" },
    "Impaired bonding and effects on infant development": { beginner: "Harder to bond with the baby" },
    "Self-harm and suicide; rarely harm to the baby": { beginner: "Thoughts of self-harm" },
  },
  enquiry: {
    opening: "Every mother has the same steep fall in hormones after birth, yet most do not become depressed.",
    questions: [
      {
        question: "If hormone withdrawal causes postnatal depression, why do hormone levels not tell us who will become unwell?",
        status: "debated",
        answer: {
          beginner: "It seems to be less about how far the hormones fall and more about how sensitive a mother's brain is to the fall, added to tiredness, stress and support at home.",
          student: "Absolute hormone levels after birth do not reliably separate women who become depressed from those who do not. The leading idea is a differential sensitivity to normal change, interacting with sleep loss and psychosocial stress.",
          advanced: "Interest in neuroactive steroids that modulate GABA-A receptors has led to new treatments aimed at this pathway, which supports but does not prove a hormonal sensitivity model. Depression in fathers and adoptive parents shows that non-hormonal factors are sufficient in some people.",
        },
        discriminate: "Would women with previous postnatal depression show mood change under an experimentally simulated hormone withdrawal when women without that history do not?",
        limits: "Studies are small, definitions of onset vary and many episodes begin before birth, so a single mechanism is unlikely.",
        claims: ["PSY-PND-010"],
      },
    ],
  },
  sources: [S.cg192, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PND-010", text: "Risk factors for postnatal depression, the baby blues and its timing, proposed hormonal and stress-axis mechanisms and their uncertainty, the clinical features, effects on bonding and infant development, maternal suicide as a leading cause of death in the postnatal year and the red-flag features. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PND-001", text: "NICE CG192: at booking and in the early postnatal period, and at later contacts in the first year, consider asking the 2 depression identification questions and the GAD-2; if positive, at risk or of concern, consider the EPDS or PHQ-9 as part of a full assessment or refer to the GP (or to mental health services if severe illness is suspected); refer all women with suspected or past severe mental illness to secondary (preferably perinatal) mental health services; refer suspected postpartum psychosis for assessment within 4 hours; for persistent subthreshold or mild to moderate depression consider facilitated self-help; for moderate or severe depression consider a high-intensity psychological intervention such as CBT and/or a TCA, SSRI or SNRI, weighing breastfeeding and medicine risks with specialist advice; no valproate or carbamazepine for mental health problems in women planning pregnancy, pregnant or breastfeeding; inpatient care within 12 months of childbirth should normally be in a specialist mother and baby unit.", source: "nice-cg192", locator: "Recommendations 1.4.2-1.4.36, 1.5.4-1.5.12, 1.8.1-1.8.8, 1.10.1", review: "unreviewed" },
    { id: "PSY-PND-020", text: "Risk assessment specifics (self-harm, harm to the baby, safeguarding), thyroid function and blood count, interpersonal therapy, practical support, safety planning, continuing treatment to remission and Mental Health Act use. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
