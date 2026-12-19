import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mental health problems in pregnancy or postpartum: how the perinatal period alters mood and how to separate the
 * normal 'baby blues' from perinatal depression and anxiety, relapse of existing illness, postpartum psychosis and
 * physical mimics, with risk to mother and baby. Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const mentalHealthProblemsInPregnancyOrPostpartum: TopicPage = {
  slug: "mental-health-problems-in-pregnancy-or-postpartum",
  vignette: {
    text:
      "A 29-year-old woman is brought to the GP by her partner eight days after the birth of her first baby. For two days she has barely slept, is talking quickly and jumping between topics, and says the baby has been sent to test her. Last night she was found awake at 3 am rearranging the house and praying loudly. She had a period of severe depression with a few weeks of very high mood when she was 21. Her temperature is normal and the birth was uncomplicated.",
    question: "What is the most likely diagnosis, and what should happen today?",
    reveal:
      "Postpartum (puerperal) psychosis: an abrupt onset in the first weeks after birth of sleeplessness, mania-like symptoms, confusion and delusional beliefs about the baby, in a woman with a probable history of bipolar disorder. It is a psychiatric emergency because the risks to mother and baby can rise quickly. She needs assessment within 4 hours by the specialist perinatal mental health or crisis team, with a physical check to exclude organic causes, and usually admission, ideally to a mother and baby unit. She should not be left alone with the baby until assessed.",
  },
  summary: {
    beginner:
      "Pregnancy and the months after birth bring huge changes in hormones, sleep, body and life, and many women feel emotional in the first few days after birth (the baby blues), which passes on its own. Some develop depression or anxiety that lasts and needs help. Women with past serious mental illness, especially bipolar disorder, can become very unwell, and a rare but dangerous illness called postpartum psychosis can start suddenly in the first weeks. Asking every woman about her mood, and acting quickly on warning signs, keeps mothers and babies safe.",
    student:
      "Perinatal mental illness covers conditions in pregnancy and the first year after birth. The baby blues (tearfulness and emotional lability, typically in the first week, resolving within about two weeks) is common and needs only support. Perinatal depression and anxiety disorders (including obsessive-compulsive disorder with intrusive thoughts of harm to the baby, and tokophobia) are common and treatable. Postpartum psychosis is rare, begins abruptly within the first few weeks, often presents with mania, psychosis and confusion, and is strongly associated with bipolar disorder; it is an emergency. Pre-existing illness may relapse, especially if medication is stopped abruptly on learning of pregnancy. Screen with standard mood questions at booking and postnatally, assess risk to mother and baby, exclude physical causes (thyroid disease, anaemia, infection, pre-eclampsia), and involve specialist perinatal mental health services early. Medication decisions in pregnancy and breastfeeding weigh risks of treatment against risks of untreated illness; valproate must be avoided in pregnancy.",
    advanced:
      "The sharp fall in oestrogen and progesterone after delivery, sleep deprivation and immune and thyroid changes are thought to trigger illness in biologically susceptible women, but no single hormone level predicts who becomes unwell. The very high relapse risk after birth in bipolar disorder supports a specific postpartum trigger. Suicide is a leading cause of maternal death in the year after pregnancy in the UK; deaths often follow violent methods and rapid deterioration, which is why new or escalating symptoms and a change in mental state warrant urgent action rather than routine referral.",
  },
  normal: {
    beginner: "During pregnancy hormones rise a lot, and after birth they drop suddenly, at the same time as sleep is broken and life changes completely.",
    student:
      "Oestrogen and progesterone rise throughout pregnancy and fall abruptly after delivery of the placenta. Sleep is fragmented, the thyroid and immune systems adjust, and the psychological and social transition to parenthood is demanding. Most women adapt, with brief emotional lability in the first week.",
    advanced:
      "Neurosteroids derived from progesterone act on GABA-A receptors; their rapid withdrawal after birth is one proposed route to mood change in susceptible women, and it underlies the rationale for some newer treatments for postnatal depression.",
  },
  keyPoints: [
    "Baby blues: first week, mild, resolves within about two weeks; support only.",
    "Postpartum psychosis: abrupt onset in the first weeks, mania, psychosis, confusion; emergency referral for assessment within 4 hours.",
    "Bipolar disorder carries a high risk of postpartum relapse; plan before and during pregnancy.",
    "Ask about thoughts of self-harm and of harm to the baby, and about safeguarding.",
    "Do not stop psychiatric medication abruptly in pregnancy without specialist advice; avoid valproate.",
  ],
  mechanism: [
    {
      id: "perinatal",
      kind: "trigger",
      label: "Hormonal, sleep and life changes of pregnancy and birth",
      why: {
        beginner: "Big shifts in hormones, sleep and daily life affect mood in every new mother.",
        student: "Rising then abruptly falling sex steroids, sleep loss, physical recovery, thyroid and immune changes, and the psychosocial demands of parenthood. Vulnerability depends on genetics, past illness and social support.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "blues",
      kind: "process",
      label: "Transient emotional lability (baby blues)",
      from: [{ id: "perinatal", verb: "commonly causes", type: "causes" }],
      why: {
        beginner: "Many mothers feel tearful and up and down in the first days after birth, and this passes.",
        student: "Tearfulness, irritability and anxiety peaking in the first week after birth and resolving within about two weeks. No impairment of functioning or risk; reassure and review if persisting.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "depress",
      kind: "process",
      label: "Perinatal depression and anxiety disorders",
      from: [{ id: "perinatal", verb: "can trigger", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "For some women low mood, worry or frightening thoughts last for weeks and get in the way of daily life.",
        student: "Risk factors include past depression, poor support, relationship difficulties, domestic abuse, adverse life events and a traumatic birth. Obsessive-compulsive disorder may cause distressing intrusive thoughts of harming the baby that the mother finds abhorrent and avoids.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "psychosis",
      kind: "process",
      label: "Abrupt psychotic or manic illness after birth (postpartum psychosis)",
      from: [{ id: "perinatal", verb: "can precipitate", type: "causes" }],
      uncertain: true,
      predict: "Why is a personal or family history of bipolar disorder so important to ask about at the booking appointment?",
      why: {
        beginner: "Rarely, a mother suddenly becomes very unwell in the first weeks, losing touch with reality.",
        student: "Onset usually within the first few weeks, often days. Strongly linked to bipolar disorder (personal or family history) and a previous episode. Features: insomnia, mania or mixed states, delusions often about the baby, hallucinations, confusion and rapid fluctuation.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "relapse",
      kind: "process",
      label: "Relapse of existing illness or a physical cause",
      from: [{ id: "perinatal", verb: "can unmask", type: "causes" }],
      why: {
        beginner: "Illness a woman already had can come back, especially if she stops her medicines, and some body illnesses can look like mental illness.",
        student: "Abrupt discontinuation of medication on discovering pregnancy, eating disorders, substance misuse and severe personality difficulties. Physical mimics: postpartum thyroiditis, anaemia, sepsis or delirium, pre-eclampsia and cerebral venous thrombosis.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "lowmood",
      kind: "symptom",
      label: "Persistent low mood, anhedonia or anxiety beyond two weeks",
      from: [{ id: "depress", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Feeling low, unable to enjoy anything or constantly worried for more than a couple of weeks.",
        student: "Low mood, loss of interest, guilt about not coping or bonding, poor sleep even when the baby sleeps, excessive worry, panic or intrusive thoughts. Screen with standard depression and anxiety questions.",
      },
      claims: ["PSP-PNM-010", "PSP-PNM-020"],
    },
    {
      id: "acute",
      kind: "sign",
      label: "Sleeplessness, disinhibition, delusions about the baby, confusion",
      from: [{ id: "psychosis", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Not sleeping at all, talking fast, strange beliefs about the baby, or being muddled.",
        student: "Rapidly changing mental state, perplexity, pressure of speech, grandiose or persecutory beliefs and hallucinations. Rapid onset, a significant change in mental state or new thoughts of violent self-harm are red flags.",
      },
      claims: ["PSP-PNM-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Thyroid, blood count and infection screen exclude mimics",
      from: [{ id: "relapse", verb: "is checked by", type: "reveals" }],
      why: {
        beginner: "Blood tests can show a physical cause such as a thyroid problem, low iron or infection.",
        student: "Thyroid function, full blood count, inflammatory markers and cultures if febrile, glucose, calcium, blood pressure and urinalysis for pre-eclampsia, and imaging if there are neurological signs.",
      },
      claims: ["PSP-PNM-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Maternal suicide, harm to the baby and impaired bonding",
      from: [
        { id: "psychosis", verb: "can rapidly lead to", type: "risk" },
        { id: "depress", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "Without help, a mother may harm herself, the baby may be at risk, and mother and baby may struggle to bond.",
        student: "Suicide is a leading cause of maternal death in the year after birth. Rarely, psychosis or severe depression leads to harm to the infant. Untreated illness affects attachment, feeding and child development. Safeguarding must be considered.",
      },
      claims: ["PSP-PNM-010"],
    },
  ],
  mindMap: [
    { label: "Mood and anxiety", items: ["Baby blues", "Perinatal depression", "Generalised anxiety and panic", "Perinatal obsessive-compulsive disorder", "Post-traumatic stress after birth", "Tokophobia"] },
    { label: "Severe mental illness", items: ["Postpartum psychosis", "Bipolar disorder relapse", "Schizophrenia relapse", "Severe depression with psychotic features"] },
    { label: "Other", items: ["Eating disorders", "Substance misuse", "Domestic abuse"] },
    { label: "Physical mimics", items: ["Postpartum thyroiditis", "Anaemia", "Sepsis and delirium", "Pre-eclampsia", "Cerebral venous thrombosis"] },
    { label: "Red flags", items: ["Recent significant change in mental state", "New thoughts of violent self-harm", "Persistent feelings of incompetence or estrangement from the baby", "Rapid onset after birth", "Bipolar history"] },
    { label: "Key tests", items: ["Mood screening questions", "Risk assessment (mother and baby)", "Thyroid function and full blood count", "Blood pressure and urinalysis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tearful and up and down in the first week after birth", node: "blues", presents: ["puerperium"] },
      { text: "Low mood, loss of interest, guilt, or constant worry beyond two weeks", node: "lowmood", presents: ["altered-mood", "feeling-anxious"] },
      { text: "Intrusive, unwanted thoughts of harming the baby that cause distress", node: "depress" },
      { text: "Not sleeping, racing thoughts, strange beliefs or hearing voices", node: "acute", presents: ["delusions", "hallucinations", "pressure-of-speech"] },
      { text: "Thoughts of self-harm or suicide, or that the baby would be better off without her", node: "harm", presents: ["suicidal-thoughts", "self-harm-presentation"] },
      { text: "Past bipolar disorder, psychosis or severe depression; medication recently stopped", node: "relapse" },
    ],
    signs: [
      { text: "Agitation, pressure of speech, perplexity or disorientation", node: "acute", presents: ["agitation", "confusion-acute-and-chronic"] },
      { text: "Flat affect, poor eye contact, detachment from the baby", node: "lowmood" },
      { text: "Fever, tachycardia, hypertension or goitre", node: "relapse", presents: ["fever"] },
      { text: "Signs of domestic abuse or neglect", node: "harm", presents: ["domestic-abuse"] },
    ],
    labs: [
      { text: "Abnormal thyroid function (postpartum thyroiditis)", node: "bloods", claims: ["PSP-PNM-020"] },
      { text: "Anaemia or raised inflammatory markers", node: "bloods", claims: ["PSP-PNM-020"] },
      { text: "Proteinuria with raised blood pressure", node: "bloods", claims: ["PSP-PNM-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Mood screening questions at booking and postnatal contacts, and a history of past and family mental illness",
        shows: {
          beginner: "Simple questions about mood pick up women who need help, and past history shows who is at high risk.",
          student: "Standard depression and anxiety screening questions with a validated scale if positive; a personal or family history of bipolar disorder or postpartum psychosis identifies high risk.",
        },
        node: "lowmood",
        claims: ["PSP-PNM-001"],
      },
      { test: "Mental state examination and risk assessment for the mother and the baby, including safeguarding and domestic abuse", shows: "Psychotic features, suicidal thoughts, thoughts of harm to the baby and the safety of the home.", node: "harm", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
      { test: "Physical examination with observations, blood pressure and urinalysis", shows: "Infection, pre-eclampsia or other physical causes.", node: "bloods", claims: ["PSP-PNM-020"] },
    ],
    confirmatory: [
      { test: "Thyroid function, full blood count, inflammatory markers, glucose and calcium", shows: "Thyroiditis, anaemia, infection or metabolic causes.", node: "bloods", claims: ["PSP-PNM-020"] },
      { test: "Neuroimaging if there are neurological signs, headache or seizures", shows: "Cerebral venous thrombosis or other structural causes.", node: "relapse", claims: ["PSP-PNM-020"] },
    ],
    definitive: [
      { test: "Assessment by the specialist perinatal mental health service", shows: "Diagnosis, risk formulation and a care plan for pregnancy, birth and the postnatal period.", node: "psychosis", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected postpartum psychosis or high risk: referral (assessment within 4 hours for suspected psychosis) to the perinatal mental health or crisis team; ensure mother and baby are not left alone; consider admission, ideally to a mother and baby unit", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
      { action: "Treat any physical cause (sepsis, pre-eclampsia, thyroid disease)", claims: ["PSP-PNM-020"] },
    ],
    firstLine: [
      { action: "Baby blues: reassurance, practical support and review if symptoms persist beyond two weeks", claims: ["PSP-PNM-020"] },
      { action: "Mild to moderate depression or anxiety: guided self-help or psychological therapy (talking therapies), with priority access in the perinatal period", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
    ],
    definitive: [
      { action: "Moderate to severe illness: consider medication, discussing the risks of treatment and of untreated illness in pregnancy and breastfeeding, with specialist advice", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
      { action: "Women with bipolar disorder or past postpartum psychosis: pre-conception and pregnancy planning with perinatal psychiatry, a written birth and postnatal plan, and close early postnatal monitoring; avoid valproate", claims: ["PSP-PNM-001", "PSP-PNM-020"] },
    ],
    escalation: [
      { action: "Severe illness or high risk: inpatient care (mother and baby unit), Mental Health Act assessment if needed; safeguarding referral if the baby or other children may be at risk; involve health visitor and midwife", claims: ["PSP-PNM-020"] },
    ],
  },
  reasoning: [
    { answer: "Pregnancy and birth bring large hormonal shifts, sleep loss and psychosocial change, to which most women adapt with brief emotional lability." },
    { answer: "In susceptible women these changes trigger depression and anxiety, relapse of existing illness, or abrupt postpartum psychosis; physical illness can also mimic them." },
    { answer: "Suffering, impaired bonding and child development, and in severe illness suicide or, rarely, harm to the baby." },
    { answer: "Low mood or worry beyond two weeks; or abrupt sleeplessness, mania, delusions and confusion in the first weeks after birth." },
    { answer: "Most common: baby blues, depression and anxiety. Most dangerous: postpartum psychosis, severe depression with suicidal thoughts, and physical mimics such as sepsis, pre-eclampsia and cerebral venous thrombosis. Also obsessive-compulsive disorder, post-traumatic stress, relapse of bipolar disorder or schizophrenia, thyroiditis and substance misuse." },
    { answer: "Rapid onset or a significant change in mental state, new thoughts of violent self-harm, estrangement from the baby, psychotic features, and a bipolar history." },
    { answer: "Screen everyone, assess risk to mother and baby, exclude physical causes, then match care to severity: support, psychological therapy, medication with specialist advice, or urgent admission." },
    { answer: "Psychosis or high risk prompts urgent specialist care (within 4 hours for suspected psychosis); pregnancy and breastfeeding shape medication choice; safeguarding concerns add a referral." },
  ],
  twist: {
    change: "Instead, the same woman is seen at six weeks: she is sleeping when the baby sleeps, but says she has terrible thoughts of dropping the baby, which horrify her, so she avoids carrying him on the stairs and checks him constantly.",
    consequence: "Ego-dystonic intrusive thoughts with avoidance and checking suggest perinatal obsessive-compulsive disorder rather than psychosis. These thoughts are not associated with an intention to act. Assess risk sensitively, reassure, and refer for psychological therapy; avoid unnecessary alarm while still asking about safeguarding.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why women with bipolar disorder are at particular risk of becoming severely unwell in the days after giving birth.",
      prompt: "Which changes happen abruptly after delivery?",
      keyPoints: ["Abrupt fall in oestrogen and progesterone", "Severe sleep disruption", "Biological susceptibility in bipolar disorder", "Medication often stopped in pregnancy", "High risk of postpartum psychosis or relapse"],
      model: "Delivery is followed by an abrupt fall in sex steroids and severe sleep disruption, alongside immune and thyroid changes. In women with bipolar disorder, who are biologically susceptible to mood destabilisation, these are thought to trigger mania or psychosis; stopping mood stabilisers in pregnancy adds risk. The exact mechanism is not established.",
      rule: "Bipolar plus birth: plan ahead.",
    },
    q2: {
      kind: "recognition",
      stem: "Five days after birth, a 32-year-old woman becomes perplexed and restless, stops sleeping and tells the midwife that the baby is not hers and has been swapped. She is afebrile.",
      prompt: "What is the most likely diagnosis and how urgent is it?",
      keyPoints: ["Onset within days of birth", "Delusions about the baby", "Perplexity and sleeplessness", "Rapid change in mental state", "Postpartum psychosis: emergency"],
      model: "Postpartum psychosis. It needs assessment within 4 hours by perinatal or crisis mental health services, a physical check for organic causes, and usually admission to a mother and baby unit, with the baby kept safe meanwhile.",
      answerLabel: "Postpartum psychosis",
      rule: "Days after birth, sudden psychosis: assessment within 4 hours.",
    },
    q3: {
      kind: "discrimination",
      stem: "Four days after birth, a 26-year-old woman feels tearful and overwhelmed at times but enjoys her baby, sleeps when she can, and is caring for him well. She has no history of mental illness.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Baby blues", why: "Correct. Mild, transient lability in the first week with preserved functioning and enjoyment." },
        { text: "Postnatal depression", why: "Requires persistent symptoms, usually beyond two weeks, with anhedonia or impaired functioning.", errorType: "threshold" },
        { text: "Postpartum psychosis", why: "No psychotic features, sleeplessness or confusion.", errorType: "discrimination" },
        { text: "Postpartum thyroiditis", why: "Usually presents later, often months after birth.", errorType: "knowledge" },
        { text: "Generalised anxiety disorder", why: "Requires persistent, excessive worry over a longer period.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Emotional lability in the first week that does not impair functioning is the baby blues; review if it persists.",
      rule: "First week, mild, resolving: blues.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman three months after birth has low mood, tiredness, weight gain and feeling cold. She was well during pregnancy.",
      lead: "Which investigation is most important to add to her assessment?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Postpartum thyroiditis can cause a hypothyroid phase mimicking depression." },
        { text: "CT head", why: "No neurological features.", errorType: "application" },
        { text: "Urine drug screen", why: "Nothing suggests substance misuse.", errorType: "application" },
        { text: "EEG", why: "Nothing suggests seizures.", errorType: "application" },
        { text: "Serum prolactin", why: "Does not explain her symptoms or change management.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Physical mimics such as thyroid disease should be excluded in any perinatal mood presentation.",
      rule: "Postnatal, tired, cold: check thyroid.",
    },
    q5: {
      kind: "management",
      stem: "A 34-year-old woman with bipolar disorder, stable on medication, tells her GP she has just found out she is 6 weeks pregnant and plans to stop all her tablets today.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Do not stop abruptly; arrange urgent specialist perinatal psychiatry review to plan medication", why: "Correct. Abrupt discontinuation risks relapse; medication decisions need specialist risk-benefit discussion." },
        { text: "Stop all medication now to protect the baby", why: "Abrupt stopping carries a high risk of relapse, which also harms the pregnancy.", errorType: "application" },
        { text: "Continue all medication unchanged without review", why: "Some medicines, notably valproate, must be avoided; review is needed.", errorType: "knowledge" },
        { text: "Refer for termination of pregnancy", why: "Not indicated; offer planning and support.", errorType: "application" },
        { text: "Review at the 20-week scan", why: "Too late; the decision is needed now.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Women with bipolar disorder need urgent specialist planning in pregnancy, balancing medication risks against the high risk of relapse.",
      rule: "Pregnant on psychiatric medication: don't stop, plan.",
      safetyCritical: true,
    },
  },
  levels: {
    "Hormonal, sleep and life changes of pregnancy and birth": { beginner: "Big changes in body and life" },
    "Transient emotional lability (baby blues)": { beginner: "Tearful first days that pass" },
    "Perinatal depression and anxiety disorders": { beginner: "Lasting low mood or worry" },
    "Abrupt psychotic or manic illness after birth (postpartum psychosis)": { beginner: "Sudden severe illness after birth" },
    "Relapse of existing illness or a physical cause": { beginner: "Old illness returns, or a body cause" },
    "Persistent low mood, anhedonia or anxiety beyond two weeks": { beginner: "Low or worried for weeks" },
    "Sleeplessness, disinhibition, delusions about the baby, confusion": { beginner: "No sleep, strange beliefs, muddled" },
    "Thyroid, blood count and infection screen exclude mimics": { beginner: "Blood tests for body causes" },
    "Maternal suicide, harm to the baby and impaired bonding": { beginner: "Danger to mother and baby" },
  },
  enquiry: {
    opening: "Postpartum psychosis is one of the most clearly timed triggers in psychiatry, yet nobody can yet say which mother will become unwell.",
    questions: [
      {
        question: "What makes childbirth such a powerful trigger for psychosis in women with bipolar disorder?",
        status: "unknown",
        answer: {
          beginner: "Scientists think it is a mix of hormone changes, lack of sleep and the body's immune changes, acting on a brain already prone to mood swings, but they do not know exactly how.",
          student: "Hormonal withdrawal, sleep loss, immune activation and thyroid changes have all been proposed, and genetic studies show overlap with bipolar disorder. None alone explains why some susceptible women become unwell and others do not.",
          advanced: "Candidate mechanisms include neurosteroid withdrawal, altered hypothalamic-pituitary-adrenal function, immune and inflammatory changes and circadian disruption; prospective cohorts of high-risk women are needed to separate cause from consequence.",
        },
        discriminate: "Do biological measures taken in late pregnancy predict postpartum relapse in women with bipolar disorder?",
        limits: "Postpartum psychosis is rare, so studies are small and often retrospective.",
        claims: ["PSP-PNM-010"],
      },
    ],
  },
  sources: [S.cg192, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-PNM-010", text: "Hormonal, sleep, immune and psychosocial changes of pregnancy and the puerperium; baby blues and its time course; perinatal depression, anxiety and obsessive-compulsive disorder; postpartum psychosis, its timing, features and association with bipolar disorder; relapse after stopping medication; physical mimics; suicide as a leading cause of maternal death in the year after birth; effects on bonding and child development; uncertain mechanisms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-PNM-001", text: "NICE CG192: at booking and in the early postnatal period, and at later contacts in the first year, consider asking the 2 depression identification questions and the GAD-2; if positive, at risk or of concern, consider the EPDS or PHQ-9 as part of a full assessment or refer to the GP (or to mental health services if severe illness is suspected); refer all women with suspected or past severe mental illness to secondary (preferably perinatal) mental health services; refer suspected postpartum psychosis for assessment within 4 hours; for persistent subthreshold or mild to moderate depression consider facilitated self-help; for moderate or severe depression consider a high-intensity psychological intervention such as CBT and/or a TCA, SSRI or SNRI, weighing breastfeeding and medicine risks with specialist advice; no valproate or carbamazepine for mental health problems in women planning pregnancy, pregnant or breastfeeding; inpatient care within 12 months of childbirth should normally be in a specialist mother and baby unit.", source: "nice-cg192", locator: "Recommendations 1.4.2-1.4.36, 1.5.4-1.5.12, 1.8.1-1.8.8, 1.10.1", review: "unreviewed" },
    { id: "PSP-PNM-020", text: "Mood screening at booking and postnatally with history of personal and family mental illness; risk assessment for mother and baby with safeguarding and domestic abuse enquiry; physical examination, blood pressure, urinalysis, thyroid function, blood count, inflammatory markers and imaging when indicated; perinatal or crisis referral (assessment within 4 hours for suspected psychosis) and mother and baby unit for postpartum psychosis or high risk; support for baby blues; psychological therapy for mild to moderate illness; medication after risk-benefit discussion with specialist advice; avoid valproate; pre-conception and birth planning in bipolar disorder; do not stop medication abruptly; Mental Health Act and safeguarding referral when needed. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
