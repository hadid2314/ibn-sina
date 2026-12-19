import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Post-traumatic stress disorder, including complex PTSD. Teaching draft, not clinically reviewed.
 * Treatment is general UK teaching and has not been checked against UK guidance.
 */
export const postTraumaticStressDisorder: TopicPage = {
  slug: "post-traumatic-stress-disorder",
  vignette: {
    text:
      "A 36-year-old paramedic sees his GP four months after attending a motorway collision in which a child died. He sleeps three hours a night and wakes from the same dream, sweating. The smell of petrol puts him back at the scene as if it were happening again. He takes long detours to avoid that stretch of road, has not spoken to colleagues about it and feels he should have done more. He jumps at sirens and is drinking most evenings to get to sleep.",
    question: "Why does a memory four months old still feel as though it is happening now?",
    reveal:
      "Post-traumatic stress disorder. The trauma memory was laid down in fragments of sensation without a proper sense of time and place, so reminders trigger it as a present threat. Avoidance and alcohol stop it being processed. Ask about suicidal thoughts and drinking, then offer trauma-focused psychological therapy; medication is a second choice.",
  },
  summary: {
    beginner:
      "After a terrifying event, some people keep reliving it in flashbacks and nightmares, avoid anything that reminds them of it and feel constantly on guard. When this lasts more than a month and disrupts life it is called post-traumatic stress disorder. It is treatable: talking therapies that work directly with the memory of the trauma help most people.",
    student:
      "Post-traumatic stress disorder (PTSD) follows exposure to actual or threatened death, serious injury or sexual violence. Core symptom groups: re-experiencing in the present (flashbacks, nightmares, intense reactions to reminders); avoidance of reminders; and a persistent sense of current threat (hypervigilance, exaggerated startle); with negative mood and beliefs, guilt, numbing, irritability and poor sleep. Symptoms last more than a month and impair function. Complex PTSD, usually after prolonged or repeated trauma, adds problems with emotional regulation, self-concept and relationships. Management: active monitoring for mild symptoms in the first month; trauma-focused cognitive behavioural therapy (CBT) or eye movement desensitisation and reprocessing (EMDR); venlafaxine or a selective serotonin reuptake inhibitor (SSRI) if the person prefers medication. Do not offer single-session debriefing or benzodiazepines. Assess for depression, substance misuse, suicide risk and ongoing danger.",
    advanced:
      "Most people exposed to trauma do not develop PTSD; risk depends more on what happens during and after the event (perceived threat to life, dissociation, lack of social support) than on pre-trauma factors. Reported biological findings include smaller hippocampal volume, amygdala hyperreactivity, reduced medial prefrontal activity and enhanced negative feedback of the hypothalamic-pituitary-adrenal axis with low or normal cortisol, but twin data suggest that some of these are vulnerabilities, not results. Symptom onset can be delayed by months or years.",
  },
  normal: {
    beginner: "After a frightening event the brain normally files the memory away as something that is over. It can be recalled, but it feels like the past.",
    student:
      "The amygdala tags threat and drives arousal; the hippocampus stores the event with its context of time and place; medial prefrontal cortex inhibits the amygdala once danger has passed. Distress in the first days and weeks after trauma is common and usually settles.",
    advanced: "Noradrenaline released at the time of high arousal strengthens emotional memory consolidation; extinction and contextualisation depend on hippocampal and prefrontal function.",
  },
  keyPoints: [
    "Trauma, then re-experiencing, avoidance and a sense of current threat for more than a month.",
    "Flashbacks are relived as happening now, not simply remembered.",
    "Mild symptoms in the first month: active monitoring. No single-session debriefing.",
    "Trauma-focused CBT or EMDR is first line; venlafaxine or an SSRI is the alternative.",
    "Ask about alcohol, depression, suicidal thoughts and whether the person is still in danger.",
  ],
  mechanism: [
    {
      id: "trauma",
      kind: "trigger",
      label: "Precipitating: exposure to threatened death, serious injury or sexual violence",
      why: {
        beginner: "The event is overwhelming and terrifying, whether it happens to the person, is witnessed, or is met repeatedly at work.",
        student: "Direct experience, witnessing, learning that it happened to someone close, or repeated occupational exposure. Interpersonal and prolonged trauma carry the highest risk.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "vulnerability",
      kind: "trigger",
      label: "Predisposing: previous trauma or mental illness, dissociation at the time, little support afterwards",
      why: {
        beginner: "Earlier trauma, feeling detached or unreal during the event, and having nobody to turn to afterwards all raise the risk.",
        student: "Severity and perceived threat to life, peritraumatic dissociation, prior trauma, psychiatric history and poor social support. Support after the event is one of the strongest protective factors.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "memory",
      kind: "process",
      label: "Trauma memory stored as sensory fragments without context of time and place",
      from: [{ id: "trauma", verb: "under extreme arousal produces a", type: "causes" }, { id: "vulnerability", verb: "makes more likely a", type: "risk" }],
      predict: "If a memory has no time stamp, how will it feel when something triggers it?",
      why: {
        beginner: "The memory is stored as raw sights, sounds and smells that are not properly labelled as past, so a reminder brings it back as if it were happening now.",
        student: "Strong perceptual encoding with weak contextual and verbal encoding. Matching cues trigger involuntary retrieval with a sense of nowness; appraisals such as guilt or a belief that the world is wholly dangerous maintain current threat.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "circuit",
      kind: "process",
      label: "Overactive amygdala with reduced prefrontal and hippocampal control",
      from: [{ id: "memory", verb: "is thought to reflect an", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Brain scans suggest the alarm centre is overactive and the parts that calm it are underactive. Whether this causes the illness or was there beforehand is not settled.",
        student: "Imaging shows group differences in amygdala, medial prefrontal and hippocampal function, with altered noradrenergic and cortisol regulation. Cause, consequence and pre-existing vulnerability cannot be separated with confidence, so the link is marked uncertain.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "reexperience",
      kind: "symptom",
      label: "Re-experiencing: flashbacks, nightmares, distress at reminders",
      from: [{ id: "memory", verb: "when cued causes", type: "causes" }],
      why: {
        beginner: "A smell, sound or place brings the event back in vivid detail, by day or in dreams.",
        student: "Involuntary, intrusive and felt in the present, with physiological reactivity. Flashbacks range from brief intrusions to complete loss of awareness of surroundings.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "arousal",
      kind: "sign",
      label: "Hyperarousal: hypervigilance, exaggerated startle, poor sleep, irritability",
      from: [{ id: "circuit", verb: "produces", type: "causes" }, { id: "reexperience", verb: "keeps up", type: "worsens" }],
      why: {
        beginner: "The body stays ready for danger: scanning for threat, jumping at noises, sleeping lightly and losing temper easily.",
        student: "A persistent sense of current threat with sympathetic overactivity. Poor concentration and anger are common and often what families notice first.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "avoidance",
      kind: "process",
      label: "Perpetuating: avoidance, emotional numbing, alcohol",
      from: [{ id: "reexperience", verb: "is managed by", type: "worsens" }],
      why: {
        beginner: "Staying away from reminders, pushing the thoughts down and drinking all bring short relief, but the memory never gets sorted and filed as past.",
        student: "Avoidance of thoughts, places and people, thought suppression and substance use prevent elaboration and contextualisation of the memory and maintain the disorder. Trauma-focused therapy reverses this step.",
      },
      claims: ["PSY-PTS-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Positive trauma screening questionnaire; symptoms beyond one month",
      from: [{ id: "reexperience", verb: "is detected by", type: "reveals" }],
      why: "There is no blood test or scan. Validated questionnaires screen for symptoms, and diagnosis is clinical, requiring the symptom groups to persist for more than a month with impairment.",
      claims: ["PSY-PTS-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Depression, substance misuse, relationship and work breakdown, self-harm and suicide",
      from: [{ id: "avoidance", verb: "over time leads to", type: "risk" }, { id: "arousal", verb: "strains relationships, adding to", type: "risk" }],
      why: {
        beginner: "Many people become depressed or dependent on alcohol or drugs, and family and working life suffer. The risk of suicide is raised.",
        student: "Comorbidity is the rule. Guilt, shame and hopelessness increase suicide risk. After prolonged trauma, complex PTSD adds affect dysregulation, negative self-concept and disturbed relationships.",
      },
      claims: ["PSY-PTS-010"],
    },
  ],
  mindMap: [
    { label: "Symptom groups", items: ["Re-experiencing", "Avoidance", "Sense of current threat", "Negative mood and beliefs", "Numbing and detachment"] },
    { label: "Complex PTSD adds", items: ["Difficulty regulating emotion", "Negative self-concept", "Difficulty sustaining relationships"] },
    { label: "Differentials", items: ["Acute stress reaction", "Adjustment disorder", "Depression", "Panic disorder", "Traumatic brain injury", "Psychosis", "Personality disorder"] },
    { label: "Treatment", items: ["Active monitoring", "Trauma-focused CBT", "EMDR", "Venlafaxine or an SSRI", "Treat alcohol and depression", "Safeguarding"] },
    { label: "Avoid", items: ["Single-session debriefing", "Benzodiazepines"] },
  ],
  presentation: {
    symptoms: [
      { text: "Flashbacks and intrusive memories that feel as though the event is happening again", node: "reexperience" },
      { text: "Nightmares and broken sleep", node: "reexperience", presents: ["sleep-problems"] },
      { text: "Avoiding reminders, feeling numb or cut off from others", node: "avoidance" },
      { text: "Always on edge, irritable, easily startled", node: "arousal", presents: ["feeling-anxious"] },
      { text: "Low mood, guilt, increased drinking or drug use, suicidal thoughts", node: "complications", presents: ["altered-mood", "substance-misuse", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Mental state: tense, watchful, startles easily; may become distressed or detached when describing the event; guilt and shame in thought content", node: "arousal" },
      { text: "Reluctance to describe the trauma, or a flat, detached account", node: "avoidance" },
    ],
    labs: [
      { text: "Positive screening questionnaire for trauma symptoms", node: "screen" },
      { text: "No diagnostic blood test or imaging", node: "screen" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Sensitive history: ask whether a traumatic event has occurred and about the symptom groups, without pressing for detail",
        shows: {
          beginner: "People rarely volunteer trauma. Asking gently, and letting them say as much or as little as they wish, opens the way to help.",
          student: "Nature and timing of the trauma, re-experiencing, avoidance, hyperarousal, mood, duration and impairment. A brief screening questionnaire can support this. Ask anyone with unexplained insomnia, irritability, substance misuse or repeated physical symptoms.",
        },
        node: "screen",
        claims: ["PSY-PTS-020"],
      },
      { test: "Risk and safety assessment", shows: "Suicidal thoughts, self-harm, risk to others, and ongoing threat such as domestic abuse; safeguarding of children and adults at risk.", node: "complications", claims: ["PSY-PTS-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis against criteria, with assessment of comorbidity", shows: "Symptoms beyond a month with impairment; depression, anxiety, alcohol and drug use; features of complex PTSD.", node: "reexperience", claims: ["PSY-PTS-010"] },
    ],
    definitive: [
      { test: "Assessment for physical consequences of the trauma where relevant", shows: "For example head injury, which shares symptoms such as poor concentration, irritability and sleep disturbance, or chronic pain that acts as a reminder.", node: "trauma", claims: ["PSY-PTS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ensure safety: assess suicide risk, agree a safety plan, and address ongoing danger and safeguarding before trauma work begins", claims: ["PSY-PTS-020"] },
      { action: "Within the first month with mild symptoms: active monitoring with planned follow-up, practical and social support; do not offer single-session psychological debriefing", claims: ["PSY-PTS-001"] },
    ],
    firstLine: [
      { action: "Individual trauma-focused CBT (for example cognitive processing therapy or cognitive therapy for PTSD; usually 8 to 12 sessions), or EMDR more than 3 months after non-combat trauma; no drug treatment under 18", claims: ["PSY-PTS-001"] },
      { action: "Explain symptoms to the person and family; advise on sleep and on avoiding alcohol as a means of coping", claims: ["PSY-PTS-020"] },
    ],
    definitive: [
      { action: "If the person prefers medication or therapy is not possible: venlafaxine or an SSRI such as sertraline, with regular review", claims: ["PSY-PTS-001"] },
      { action: "Treat comorbid depression and substance misuse alongside; do not use drugs, including benzodiazepines, to prevent PTSD; do not exclude people from treatment because of substance misuse", claims: ["PSY-PTS-001"] },
    ],
    escalation: [
      { action: "Refer to specialist trauma services for complex PTSD, severe dissociation, high risk or no response; an antipsychotic such as risperidone may be added by a specialist for disabling symptoms", claims: ["PSY-PTS-001","PSY-PTS-020"] },
    ],
  },
  reasoning: [
    { answer: "Frightening events are normally stored as past memories with context, and arousal settles when danger ends." },
    { answer: "The trauma memory lacks context and is re-triggered as present threat; avoidance prevents it being processed." },
    { answer: "Re-experiencing, avoidance and hyperarousal, then depression, substance misuse and damaged relationships." },
    { answer: "Nightmares, flashbacks, irritability and avoidance after a trauma; often presenting as insomnia, drinking or anger." },
    { answer: "Acute stress reaction, adjustment disorder, depression, panic disorder, head injury, psychosis, personality disorder." },
    { answer: "Suicidal thoughts, heavy substance use, risk to others, and trauma that is still going on." },
    { answer: "Make safe, then help the memory to be processed with trauma-focused therapy; medication is the alternative." },
    { answer: "Symptoms under a month are watched, not labelled; ongoing abuse makes safety the first treatment." },
  ],
  twist: {
    change: "The same symptoms, but the collision was only ten days ago and he is managing to work.",
    consequence: "Distress in the first weeks is common and often resolves. With mild symptoms under a month, active monitoring with a planned review is appropriate; trauma-focused therapy is offered if symptoms are severe or persist.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why avoidance maintains post-traumatic stress disorder.",
      prompt: "What does the memory need in order to be filed as past?",
      keyPoints: ["Memory is fragmented and lacks context", "Reminders trigger it with a sense of current threat", "Avoidance and suppression prevent elaboration and updating", "Threat appraisals are never corrected"],
      model: "The trauma memory is poorly integrated and lacks a sense of time and place, so cues trigger it as present danger. Processing requires the memory to be recalled, put into words and updated with what is now known. Avoidance, numbing and alcohol block this, so the memory keeps its nowness and beliefs about threat go unchallenged.",
      rule: "What is avoided cannot be updated.",
    },
    q2: {
      kind: "recognition",
      stem: "Three days after an armed robbery a shop worker is dazed, tearful and anxious, with poor sleep and intrusive images. She is beginning to improve.",
      prompt: "What is this, and why is it not PTSD?",
      keyPoints: ["Onset immediately after trauma", "Duration of days", "Improving", "PTSD requires more than a month"],
      model: "An acute stress reaction: an expected, transient response beginning soon after an exceptional stressor and settling within days to weeks. PTSD is diagnosed only when symptoms persist beyond a month.",
      answerLabel: "Acute stress reaction",
      rule: "Under a month: not yet PTSD.",
    },
    q3: {
      kind: "management",
      stem: "A 40-year-old woman has had PTSD for six months after a serious assault. She is now safe, drinks little and is willing to try any treatment.",
      lead: "What should be offered first?",
      options: [
        { text: "Trauma-focused cognitive behavioural therapy", why: "Correct. Trauma-focused psychological therapy is first line; EMDR is the alternative." },
        { text: "Diazepam at night", why: "Benzodiazepines are not effective for PTSD and risk dependence.", errorType: "knowledge" },
        { text: "Venlafaxine", why: "An option when the person prefers medication or therapy is not possible.", errorType: "sequencing" },
        { text: "Non-directive supportive counselling alone", why: "Less effective than therapy that works on the trauma memory.", errorType: "application" },
        { text: "Risperidone", why: "A specialist add-on for disabling symptoms.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Psychological therapy that addresses the trauma memory has the best evidence.",
      rule: "PTSD: trauma-focused therapy first.",
    },
    q4: {
      kind: "management",
      stem: "The day after a major rail accident, a manager asks whether all staff who attended should have a single group session to talk through the event in detail.",
      lead: "What is the best advice?",
      options: [
        { text: "Do not provide single-session debriefing; offer practical support and follow up those with symptoms", why: "Correct. Routine debriefing does not prevent PTSD and may be harmful." },
        { text: "Arrange compulsory debriefing within 72 hours", why: "Not shown to help and may worsen outcomes.", errorType: "knowledge" },
        { text: "Prescribe a short course of sleeping tablets for everyone", why: "Blanket prescribing has no role.", errorType: "application" },
        { text: "Start SSRIs to prevent PTSD", why: "Not used as prevention.", errorType: "knowledge" },
        { text: "Send all staff on four weeks' leave", why: "Unnecessary for most and removes social support at work.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Most people recover naturally; identify and follow up those who do not.",
      rule: "No routine debriefing.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 29-year-old woman who was abused throughout childhood has flashbacks, avoidance and hypervigilance. She also describes long-standing difficulty controlling her emotions, a belief that she is worthless and an inability to feel close to anyone.",
      lead: "Which diagnosis best fits?",
      options: [
        { text: "Complex post-traumatic stress disorder", why: "Correct. Core PTSD symptoms with disturbances in affect regulation, self-concept and relationships after prolonged trauma." },
        { text: "Acute stress reaction", why: "Transient and immediately follows a stressor.", errorType: "threshold" },
        { text: "Generalised anxiety disorder", why: "Does not involve re-experiencing of trauma.", errorType: "discrimination" },
        { text: "Schizophrenia", why: "Flashbacks are relived memories, not hallucinations with delusions.", errorType: "discrimination" },
        { text: "Adjustment disorder", why: "A milder reaction to a stressor without the core PTSD symptom groups.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "ICD-11 recognises complex PTSD as a separate diagnosis from PTSD.",
      rule: "PTSD plus problems with emotions, self and relationships.",
    },
  },
  levels: {
    "Precipitating: exposure to threatened death, serious injury or sexual violence": { beginner: "A terrifying, overwhelming event" },
    "Predisposing: previous trauma or mental illness, dissociation at the time, little support afterwards": { beginner: "Earlier trauma and little support" },
    "Trauma memory stored as sensory fragments without context of time and place": { beginner: "The memory is not filed as past" },
    "Overactive amygdala with reduced prefrontal and hippocampal control": { beginner: "The brain's alarm stays switched on" },
    "Re-experiencing: flashbacks, nightmares, distress at reminders": { beginner: "Reliving it in flashbacks and nightmares" },
    "Hyperarousal: hypervigilance, exaggerated startle, poor sleep, irritability": { beginner: "Always on guard and jumpy" },
    "Perpetuating: avoidance, emotional numbing, alcohol": { beginner: "Avoiding reminders and numbing the feelings" },
    "Positive trauma screening questionnaire; symptoms beyond one month": { beginner: "Symptoms last more than a month" },
    "Depression, substance misuse, relationship and work breakdown, self-harm and suicide": { beginner: "Low mood, drinking and strain on life" },
  },
  enquiry: {
    opening: "Following a moving finger with the eyes while recalling a trauma sounds an unlikely treatment, yet EMDR performs well in trials.",
    questions: [
      {
        question: "Do the eye movements in EMDR do anything, or is it exposure therapy by another name?",
        status: "debated",
        answer: {
          beginner: "EMDR helps many people, but experts disagree about whether the eye movements themselves matter or whether the benefit comes from carefully recalling the memory in a safe setting.",
          student: "EMDR and trauma-focused CBT both involve holding the trauma memory in mind and revising its meaning, and they produce broadly similar outcomes. One explanation for an added effect is that a demanding second task, such as tracking a moving target, competes for working memory and makes the recalled image less vivid and distressing. Others argue that the shared exposure and cognitive elements account for the benefit.",
          advanced: "Laboratory studies show that dual tasks reduce the vividness and emotionality of recalled images, which supports the working memory account, but dismantling studies comparing EMDR with and without eye movements have given mixed results and are small. The clinical effect is accepted; the mechanism is not.",
        },
        discriminate: "Large trials comparing full EMDR with the same procedure without eye movements, and with a non-visual task of equal load, would show whether the eye movements add anything.",
        limits: "Therapist allegiance, small samples and differing outcome measures limit existing comparisons.",
        claims: ["PSY-PTS-010"],
      },
    ],
  },
  sources: [S.ng116, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PTS-010", text: "Definition of a traumatic event, symptom groups and the one-month duration for PTSD, the ICD-11 description of complex PTSD, risk and protective factors, the cognitive model of trauma memory, reported neurobiological findings, maintaining role of avoidance, comorbidity and suicide risk, distinction from acute stress reaction, and proposed mechanisms of EMDR. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PTS-001", text: "NG116: do not offer psychologically-focused debriefing; consider active monitoring for subthreshold symptoms within 1 month with follow-up within 1 month. Adults with acute stress disorder or PTSD symptoms within 1 month, or PTSD after 1 month: offer individual trauma-focused CBT (8 to 12 sessions). Offer EMDR more than 3 months after non-combat trauma (consider at 1 to 3 months if preferred). Consider supported computerised trauma-focused CBT if not severe and no risk. No drugs, including benzodiazepines, to prevent PTSD. Consider venlafaxine or an SSRI such as sertraline if the adult prefers drug treatment, with regular review; consider an antipsychotic such as risperidone, started by a specialist, for disabling symptoms not responding to other treatment. Children: trauma-focused CBT (offer at 7 to 17 years after 3 months); no drug treatment under 18. Do not exclude people because of drug or alcohol misuse.", source: "nice-ng116", locator: "Recommendations 1.6.4 to 1.6.26, 1.7.2", review: "unreviewed" },
    { id: "PSY-PTS-020", text: "Risk and safeguarding assessment; head injury overlap; sleep and alcohol advice; complex PTSD service pathways. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
