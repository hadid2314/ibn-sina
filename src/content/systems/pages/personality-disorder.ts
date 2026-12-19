import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Personality disorder, with emphasis on the borderline (emotionally unstable) pattern and a short account of
 * antisocial personality disorder. Teaching draft, not clinically reviewed.
 * Management is general UK teaching and has not been checked against UK guidance.
 */
export const personalityDisorder: TopicPage = {
  slug: "personality-disorder",
  vignette: {
    text:
      "A 22-year-old woman attends the emergency department late at night after harming herself following an argument in which her partner said he needed space. She says she felt unbearably empty and then furious. Her notes show several similar attendances since she was 15, each after a relationship crisis. She describes her mood changing within hours, swinging between idolising and hating people close to her, and not knowing who she really is. She spent part of her childhood in care.",
    question: "What pattern links these crises, and how should staff respond tonight?",
    reveal:
      "A long-standing pattern of unstable emotions, relationships and self-image with impulsive self-harm, in keeping with borderline (emotionally unstable) personality disorder. Tonight she needs any injury treated, a compassionate psychosocial and risk assessment and a collaborative safety plan, not judgement. The longer-term treatment is a structured psychological therapy; medicines are not a treatment for the disorder itself.",
  },
  summary: {
    beginner:
      "Personality is the usual way a person thinks, feels and relates to others. In personality disorder these patterns are extreme and inflexible, begin by early adult life and cause lasting problems for the person or those around them. Many people affected had very difficult childhoods. With consistent, respectful care and the right talking therapy, many improve a great deal.",
    student:
      "A personality disorder is an enduring, pervasive and inflexible pattern of inner experience and behaviour that deviates markedly from cultural expectations, is evident from adolescence or early adulthood across many situations, and causes distress or impairment. The traditional clusters are A (odd or eccentric: paranoid, schizoid, schizotypal), B (dramatic or erratic: antisocial, borderline, histrionic, narcissistic) and C (anxious or fearful: avoidant, dependent, obsessive-compulsive). The International Classification of Diseases, 11th revision (ICD-11) replaces categories with a severity rating (mild, moderate, severe), trait domains and a borderline pattern specifier. Borderline pattern: fear of abandonment, unstable relationships and self-image, impulsivity, recurrent self-harm, affective instability, chronic emptiness, intense anger and transient stress-related paranoia or dissociation. Management: crisis and risk planning, structured psychological therapy such as dialectical behaviour therapy (DBT) or mentalisation-based treatment (MBT), treatment of comorbidity, and avoidance of long-term medicines for the disorder itself.",
    advanced:
      "Categories overlap heavily and most patients meet criteria for more than one, which is the main argument for the dimensional ICD-11 model. Heritability of the underlying traits is substantial, and adversity is common but neither necessary nor specific. Borderline symptoms remit in many people over years while social and occupational function lags behind. The boundary with complex post-traumatic stress disorder, bipolar II disorder, attention deficit hyperactivity disorder and autism is a recurrent diagnostic difficulty.",
  },
  normal: {
    beginner: "Children learn to manage feelings and trust others through steady, caring relationships. By adult life most people have a stable sense of who they are and can adapt to different situations.",
    student:
      "Personality reflects heritable temperament shaped by attachment and experience. Secure attachment supports emotional regulation, a coherent self-image and mentalising: the ability to understand one's own and others' behaviour in terms of mental states.",
    advanced: "Traits are continuously distributed in the population and fairly stable in rank order, though their expression matures through adult life.",
  },
  keyPoints: [
    "Enduring, pervasive, inflexible pattern from adolescence or early adulthood; not an episode.",
    "Clusters: A odd or eccentric, B dramatic or erratic, C anxious or fearful.",
    "Borderline pattern: instability of emotion, relationships and self-image with impulsivity and self-harm.",
    "Take every episode of self-harm seriously: assess risk and needs each time.",
    "Psychological therapy is the treatment; medicines only for comorbid illness or briefly in a crisis.",
  ],
  mechanism: [
    {
      id: "temperament",
      kind: "trigger",
      label: "Predisposing: heritable temperament",
      why: {
        beginner: "Some children are born more emotionally sensitive or more impulsive than others.",
        student: "Traits such as emotional reactivity, impulsivity and low agreeableness are substantially heritable.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "adversity",
      kind: "trigger",
      label: "Predisposing: childhood abuse, neglect, loss or an invalidating environment",
      why: {
        beginner: "Growing up frightened, neglected or repeatedly told your feelings are wrong makes it hard to learn to trust and to calm yourself.",
        student: "Physical, sexual or emotional abuse, neglect, parental loss and time in care are common in the history, especially in the borderline and antisocial patterns. Many people with such histories do not develop a personality disorder.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "attachment",
      kind: "process",
      label: "Insecure attachment and difficulty understanding own and others' minds",
      from: [{ id: "adversity", verb: "disrupts development, causing", type: "causes" }, { id: "temperament", verb: "interacts with", type: "risk" }],
      why: {
        beginner: "The child does not build a secure base, so other people's intentions feel unpredictable and threatening.",
        student: "Disorganised attachment and impaired mentalising, particularly under emotional arousal. The interaction of sensitive temperament with an invalidating environment is the biosocial model behind DBT.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "dysregulation",
      kind: "process",
      label: "Emotional dysregulation and unstable sense of self",
      from: [{ id: "attachment", verb: "leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Feelings arrive fast, hit hard and take a long time to settle. Brain studies suggest a possible reason, but this is not proven.",
        student: "High sensitivity, high intensity and slow return to baseline. Amygdala hyperreactivity with reduced prefrontal regulation is reported, but findings are inconsistent and may reflect trauma, so the link is marked uncertain.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "crisis",
      kind: "trigger",
      label: "Precipitating: rejection, conflict or loss in a relationship",
      why: {
        beginner: "A row, a break-up or even a cancelled appointment can feel like being abandoned.",
        student: "Real or perceived abandonment is the typical trigger for crises; anniversaries, intoxication and discharge from services are others.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "features",
      kind: "symptom",
      label: "Unstable relationships, fear of abandonment, mood shifts over hours, emptiness, anger, impulsivity",
      from: [{ id: "dysregulation", verb: "shows as", type: "causes" }, { id: "crisis", verb: "brings out", type: "worsens" }],
      predict: "How would mood instability here differ in time course from that of bipolar disorder?",
      why: {
        beginner: "Relationships swing between closeness and conflict, moods change within hours, and the person may act on impulse and feel hollow inside.",
        student: "Affective shifts are reactive and last hours, unlike the sustained episodes of bipolar disorder. Idealisation and devaluation, identity disturbance and brief stress-related paranoid ideas or dissociation occur.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "history",
      kind: "lab",
      label: "Longitudinal and collateral history shows the pattern; structured assessment",
      from: [{ id: "features", verb: "are confirmed by", type: "reveals" }],
      why: "There is no blood test or scan. Diagnosis needs evidence that the pattern is long-standing, present across settings and not explained by another mental disorder, substance use or brain injury; structured interviews and a collateral account help.",
      claims: ["PSY-PD-010"],
    },
    {
      id: "selfharm",
      kind: "complication",
      label: "Self-harm and suicide",
      from: [{ id: "features", verb: "in a crisis can lead to", type: "risk" }],
      why: {
        beginner: "Self-harm is often a way of coping with unbearable feelings. It also signals a higher risk of suicide, so it is always taken seriously.",
        student: "Self-harm commonly regulates overwhelming affect, yet the lifetime risk of suicide is substantially raised. Each episode needs a psychosocial assessment of needs and risk.",
      },
      claims: ["PSY-PD-010"],
    },
    {
      id: "outcomes",
      kind: "complication",
      label: "Depression, substance misuse, broken relationships, stigma, poorer physical health",
      from: [{ id: "features", verb: "over years lead to", type: "risk" }, { id: "selfharm", verb: "adds to", type: "worsens" }],
      why: {
        beginner: "Other mental health problems are common, jobs and relationships suffer, and people may be treated dismissively by services, which makes things worse.",
        student: "High comorbidity with depression, anxiety, eating and substance use disorders; reduced life expectancy; and stigma within health care that reproduces invalidation and disrupts treatment.",
      },
      claims: ["PSY-PD-010"],
    },
  ],
  mindMap: [
    { label: "Cluster A", items: ["Paranoid", "Schizoid", "Schizotypal"] },
    { label: "Cluster B", items: ["Antisocial (dissocial)", "Borderline (emotionally unstable)", "Histrionic", "Narcissistic"] },
    { label: "Cluster C", items: ["Avoidant (anxious)", "Dependent", "Obsessive-compulsive (anankastic)"] },
    { label: "Differentials", items: ["Bipolar disorder", "Complex post-traumatic stress disorder", "Attention deficit hyperactivity disorder", "Autism", "Depression", "Substance misuse", "Frontal lobe injury or dementia"] },
    { label: "Treatment", items: ["Crisis plan", "Dialectical behaviour therapy", "Mentalisation-based treatment", "Consistent boundaries", "Treat comorbidity", "Avoid polypharmacy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Recurrent self-harm or suicidal thoughts at times of crisis", node: "selfharm", presents: ["self-harm-presentation", "suicidal-thoughts"] },
      { text: "Rapidly shifting mood, intense anger and chronic emptiness", node: "features", presents: ["altered-mood"] },
      { text: "Intense, unstable relationships and frantic efforts to avoid abandonment", node: "features" },
      { text: "Antisocial pattern: disregard for others, deceit, impulsive aggression, lack of remorse", node: "features", presents: ["thoughts-or-threats-to-harm-others"] },
      { text: "Alcohol or drug use to cope", node: "outcomes", presents: ["substance-misuse"] },
    ],
    signs: [
      { text: "Mental state: reactive, labile affect; may be guarded, angry or tearful; brief dissociation; no sustained psychosis", node: "features" },
      { text: "Scars from previous self-harm", node: "selfharm" },
      { text: "Strong reactions evoked in staff and disagreement within teams", node: "outcomes" },
    ],
    labs: [
      { text: "No diagnostic test; the pattern is shown by history over time", node: "history" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Psychosocial assessment after self-harm: needs, risk, mental state, physical harm and safeguarding",
        shows: {
          beginner: "What led up to the crisis, how safe the person is now, what support they have and what would help.",
          student: "Circumstances and intent, current suicidal thoughts, protective factors, substance use, dependants and safeguarding, and physical consequences that need treatment. Carried out with respect each time, whatever the number of previous attendances.",
        },
        node: "selfharm",
        claims: ["PSY-PD-020"],
      },
    ],
    confirmatory: [
      { test: "Longitudinal history with a collateral account and review of past records", shows: "Onset by early adulthood, pervasiveness across settings and persistence. Diagnosis is made with caution before 18 and never from a single crisis.", node: "history", claims: ["PSY-PD-020"] },
    ],
    definitive: [
      { test: "Specialist assessment, sometimes with a structured interview, and exclusion of other causes", shows: "Distinguishes personality disorder from bipolar disorder, complex post-traumatic stress disorder, neurodevelopmental conditions, substance effects and personality change from brain disease.", node: "history", claims: ["PSY-PD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "In a crisis: treat physical harm, listen and validate distress, assess risk and agree a safety plan (warning signs, coping steps, contacts, making the surroundings safer)", claims: ["PSY-PD-001", "PSY-PD-020"] },
      { action: "Use the person's existing crisis plan and involve their usual team; avoid admission where possible, keeping any admission brief and goal-directed", claims: ["PSY-PD-001", "PSY-PD-020"] },
    ],
    firstLine: [
      { action: "Refer to community mental health services (CAMHS if under 18) for a structured psychological treatment programme, not brief interventions of under 3 months; consider a comprehensive dialectical behaviour therapy (DBT) programme for women when reducing recurrent self-harm is the priority", claims: ["PSY-PD-001"] },
      { action: "Consistent, reliable, boundaried care from a small number of clinicians, with clear communication and planned endings and transitions", claims: ["PSY-PD-001", "PSY-PD-020"] },
    ],
    definitive: [
      { action: "Treat comorbid depression, anxiety, post-traumatic stress disorder and substance misuse in their own right", claims: ["PSY-PD-001"] },
      { action: "Do not use medicines for the disorder itself or its individual symptoms, and no antipsychotics for medium- or long-term treatment; a sedative may be considered cautiously in a crisis for no longer than 1 week; review and stop unnecessary medicines", claims: ["PSY-PD-001"] },
    ],
    escalation: [
      { action: "High or rising risk, or risk to others: urgent assessment by the crisis team; consider the Mental Health Act if criteria are met. Antisocial personality disorder with serious offending is managed with forensic services and group-based cognitive and behavioural programmes", claims: ["PSY-PD-001", "PSY-PD-020"] },
    ],
  },
  reasoning: [
    { answer: "Temperament and secure early relationships produce a stable identity, regulated emotion and flexible ways of relating." },
    { answer: "Sensitive temperament meets adversity; attachment, emotional regulation and sense of self do not develop securely." },
    { answer: "Unstable relationships, impulsivity and crises, with self-harm, comorbid illness, social harm and stigma." },
    { answer: "Often in crisis after an interpersonal trigger, with self-harm, anger or dissociation and a long similar history." },
    { answer: "Bipolar disorder, complex post-traumatic stress disorder, attention deficit hyperactivity disorder, autism, depression, substance misuse, organic personality change." },
    { answer: "Suicidal intent, escalating or changing self-harm, risk to children or others, and new psychotic or neurological features." },
    { answer: "Keep the person safe through crises, build a consistent relationship, and treat with structured psychological therapy, not medicines." },
    { answer: "Sustained mood episodes suggest bipolar disorder; a change in personality in mid-life suggests brain disease." },
  ],
  twist: {
    change: "The patient is a 54-year-old man, previously steady and reserved, whose family say he has become disinhibited, tactless and impulsive over the past year.",
    consequence: "Personality disorder does not begin in middle age. A change from a previously stable personality suggests organic disease such as frontotemporal dementia or a frontal tumour and needs neurological assessment and imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Using the biosocial model, explain how emotional dysregulation develops in the borderline pattern.",
      prompt: "Name the two interacting factors and what fails to be learned.",
      keyPoints: ["Biologically sensitive, reactive temperament", "Invalidating or abusive environment", "Skills for naming and regulating emotion are not learned", "Extreme behaviours become ways of coping or being heard"],
      model: "A child with a sensitive, reactive temperament grows up where feelings are dismissed, punished or met with abuse. The child does not learn to label, tolerate or regulate emotion, and learns that only extreme expressions bring a response. Intense, slowly settling emotions and impulsive coping, including self-harm, result.",
      rule: "Sensitive temperament plus invalidation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man has repeated convictions since his teens, lies easily, has never held a job, shows no remorse after assaulting a friend and had conduct disorder as a child.",
      prompt: "Which personality disorder is described?",
      keyPoints: ["Disregard for rights of others", "Deceit and impulsivity", "Lack of remorse", "Conduct disorder in childhood"],
      model: "Antisocial (dissocial) personality disorder: a pervasive pattern of disregard for and violation of the rights of others, preceded by conduct disorder and diagnosed in adults.",
      answerLabel: "Antisocial personality disorder",
      rule: "Conduct disorder in childhood, no remorse in adulthood.",
    },
    q3: {
      kind: "management",
      stem: "A 24-year-old woman with borderline personality disorder is stable between crises and asks what treatment will help most in the long term.",
      lead: "Which should be offered?",
      options: [
        { text: "Dialectical behaviour therapy", why: "Correct. A structured psychological therapy designed for this condition, with good evidence for reducing self-harm." },
        { text: "Long-term diazepam", why: "Risks dependence and disinhibition and does not treat the disorder.", errorType: "knowledge" },
        { text: "Long-term quetiapine for mood instability", why: "Medicines are not used to treat the disorder or its individual symptoms.", errorType: "application" },
        { text: "Planned long-term inpatient admission", why: "Prolonged admission tends to worsen outcomes.", errorType: "application" },
        { text: "Lithium", why: "A treatment for bipolar disorder, not for personality disorder.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Structured psychological therapy within a consistent team is the core treatment.",
      rule: "Therapy, not tablets.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 26-year-old reports mood swings. Episodes of anger or despair follow arguments, last a few hours and resolve when the situation improves. She has never had days of elation, reduced need for sleep or grandiosity.",
      lead: "Which diagnosis best fits the mood pattern?",
      options: [
        { text: "Borderline personality disorder", why: "Correct. Reactive affective instability lasting hours, without sustained manic or hypomanic episodes." },
        { text: "Bipolar affective disorder", why: "Requires episodes of mania or hypomania sustained over days.", errorType: "discrimination" },
        { text: "Cyclothymia", why: "Involves periods of mild elation as well as low mood over years, not hours-long reactive shifts.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Persistent worry, not reactive swings of anger and despair.", errorType: "knowledge" },
        { text: "Schizoaffective disorder", why: "Requires psychotic symptoms with a mood episode.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Time course and trigger separate reactive instability from episodic mood disorder.",
      rule: "Hours and reactive: personality. Days and autonomous: bipolar.",
    },
    q5: {
      kind: "management",
      stem: "A woman with a known personality disorder attends the emergency department after self-harm for the third time this month. A colleague suggests she should be discharged quickly because she is seeking attention.",
      lead: "What is the most appropriate response?",
      options: [
        { text: "Treat her injuries and offer a full psychosocial assessment with a safety plan", why: "Correct. Every episode warrants assessment; repeated self-harm is associated with higher, not lower, suicide risk." },
        { text: "Discharge without assessment to avoid reinforcing the behaviour", why: "Dismissal is unsafe and repeats invalidation.", errorType: "knowledge" },
        { text: "Withhold analgesia while treating the injury", why: "Punitive care is unethical and harmful.", errorType: "application" },
        { text: "Detain her under the Mental Health Act as a routine", why: "Detention depends on assessment of risk and criteria, not on diagnosis.", errorType: "sequencing" },
        { text: "Start an antidepressant and discharge", why: "Prescribing without assessment does not address risk or need.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Compassionate assessment each time is both safer and therapeutic.",
      rule: "Every self-harm episode gets an assessment.",
      safetyCritical: true,
    },
  },
  levels: {
    "Predisposing: heritable temperament": { beginner: "Born emotionally sensitive" },
    "Predisposing: childhood abuse, neglect, loss or an invalidating environment": { beginner: "A frightening or neglectful childhood" },
    "Insecure attachment and difficulty understanding own and others' minds": { beginner: "No secure base, so others feel unpredictable" },
    "Emotional dysregulation and unstable sense of self": { beginner: "Feelings hit hard and settle slowly" },
    "Precipitating: rejection, conflict or loss in a relationship": { beginner: "A row or feeling abandoned" },
    "Unstable relationships, fear of abandonment, mood shifts over hours, emptiness, anger, impulsivity": { beginner: "Stormy relationships and fast-changing moods" },
    "Longitudinal and collateral history shows the pattern; structured assessment": { beginner: "The long-term story shows the pattern" },
    "Self-harm and suicide": { beginner: "Self-harm and risk of suicide" },
    "Depression, substance misuse, broken relationships, stigma, poorer physical health": { beginner: "Other mental health problems and a harder life" },
  },
  enquiry: {
    opening: "The word personality suggests something fixed for life, yet follow-up studies tell a more hopeful story.",
    questions: [
      {
        question: "Is personality disorder a lifelong condition?",
        status: "emerging",
        answer: {
          beginner: "Less often than was once thought. Many people, especially with the borderline pattern, have far fewer symptoms as years pass, though work and relationships can remain difficult.",
          student: "Long-term cohort studies of borderline personality disorder report that most people no longer meet diagnostic criteria after some years, and relapse after remission is less common than in mood disorders. Impulsive features and self-harm tend to settle first; chronic emptiness and difficulties in social and occupational function persist longer.",
          advanced: "Symptomatic remission may partly reflect diagnostic thresholds, since losing one or two criteria changes the category without much change in function. This supports a dimensional view in which underlying traits are stable while their behavioural expression matures. How much improvement is due to treatment and how much to natural course is not established.",
        },
        discriminate: "Cohorts that measure traits and functioning continuously, in treated and untreated people, would separate true change from movement across a threshold.",
        limits: "The main cohorts began with inpatients or treatment seekers in a small number of centres, and other personality disorders are much less studied.",
        claims: ["PSY-PD-010"],
      },
    ],
  },
  sources: [S.cg78, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PD-010", text: "General definition of personality disorder, the three clusters and the ICD-11 dimensional model, features of the borderline and antisocial patterns, heritability and childhood adversity, attachment, mentalising and the biosocial model, proposed neurobiology, comorbidity, self-harm and suicide risk, differential diagnosis and long-term course. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PD-001", text: "NICE CG78 (borderline personality disorder): do not exclude people from services because of the diagnosis or self-harm; under 18s are treated within CAMHS; community mental health services lead assessment and treatment; do not use brief psychological interventions (under 3 months) for the disorder; consider comprehensive DBT for women for whom reducing recurrent self-harm is a priority; do not use drug treatment for the disorder or its individual symptoms, nor antipsychotics for medium- and long-term treatment; a sedative may be considered cautiously in a crisis for no longer than 1 week; review and reduce unnecessary drugs; treat comorbid depression, PTSD or anxiety within the programme and refer major psychosis, dependence or severe eating disorders on; in a crisis use the crisis plan, stay calm and validating; refer to crisis resolution and home treatment before considering admission, which should be brief with its length and purpose agreed in advance; plan endings and transitions carefully.", source: "nice-cg78", locator: "Recommendations 1.1.1.1-1.1.1.2, 1.2.1.1-1.2.3.1, 1.3.1.1-1.3.7.2, 1.4.1.1-1.4.1.4, 1.6.1", review: "unreviewed" },
    { id: "PSY-PD-020", text: "Psychosocial assessment after self-harm (see NG225), longitudinal history with collateral, specialist diagnostic assessment, Mental Health Act use, and antisocial personality disorder (CG77, not read). Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
