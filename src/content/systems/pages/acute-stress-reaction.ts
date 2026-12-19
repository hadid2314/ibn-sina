import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute stress reaction. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const acuteStressReaction: TopicPage = {
  slug: "acute-stress-reaction",
  vignette: {
    text:
      "A 29-year-old woman is brought to the emergency department two hours after a road traffic collision in which another driver was badly hurt. She has no injuries. She sits staring at the floor, seems dazed and answers slowly, then becomes tearful and shaky. Her pulse is 112 beats per minute. She keeps saying that it does not feel real.",
    question: "Why does she seem detached and physically aroused at the same time, and what is likely to happen over the next few days?",
    reveal:
      "Acute stress reaction. An overwhelming threat sets off the brain's alarm system, giving sympathetic arousal (fast pulse, tremor, sweating) together with a narrowed, dazed state and a sense of unreality. It begins within minutes to hours of the event and usually settles over hours to days as the person reaches safety and support. Exclude injury and intoxication, offer practical and emotional support, give information about normal reactions, arrange follow-up, and look again if symptoms persist beyond about a month, when post-traumatic stress disorder becomes the question.",
  },
  summary: {
    beginner:
      "After a frightening or shocking event many people feel dazed, shaky, tearful or on edge. The body's alarm system has been switched on hard. This usually fades over hours to days with safety, rest and support from other people. If it does not fade after a few weeks, extra help is needed.",
    student:
      "An acute stress reaction is a transient response to an exceptional physical or psychological stressor, starting within minutes to hours and usually subsiding within hours to days. Features are mixed and changing: an initial daze with narrowed attention, then anxiety, autonomic arousal, tearfulness, anger or withdrawal, sometimes with dissociation and intrusive memories. The International Classification of Diseases, 11th revision (ICD-11) treats it as a normal response rather than a mental disorder. Management is safety, practical and emotional support, information and active monitoring. Symptoms lasting beyond about a month suggest post-traumatic stress disorder (PTSD).",
    advanced:
      "Classification differs between systems: ICD-11 places acute stress reaction outside the mental disorders, whereas the American DSM-5 defines acute stress disorder by symptom count from 3 days to 1 month after trauma. Early symptoms predict later PTSD only weakly, since most people with marked early distress recover and some people with PTSD had little early distress. The simple arousal model also does not explain why some people respond with numbing and dissociation rather than hyperarousal.",
  },
  normal: {
    beginner: "When we sense danger the brain raises heart rate, sharpens attention and prepares the body to act. When the danger passes, the system settles again.",
    student:
      "Threat is detected by the amygdala, which activates the sympathetic nervous system and the hypothalamic-pituitary-adrenal (HPA) axis. The prefrontal cortex and hippocampus put the threat in context and switch the response off once it has passed.",
    advanced: "Cortisol feeds back on the hypothalamus, pituitary and hippocampus to end the response; memory for emotional events is strengthened by noradrenaline acting in the amygdala.",
  },
  keyPoints: [
    "Starts within minutes to hours of an exceptional stressor and usually settles within hours to days.",
    "Mixed, shifting picture: daze, anxiety, autonomic arousal, tearfulness, dissociation.",
    "First exclude head injury, intoxication, hypoglycaemia and other organic causes.",
    "Support, information and active monitoring; single-session psychological debriefing is not helpful.",
    "Symptoms beyond about a month: assess for PTSD.",
  ],
  mechanism: [
    {
      id: "stressor",
      kind: "trigger",
      label: "Exceptional threatening event",
      why: {
        beginner: "Something shocking happens, such as a crash, an assault or a sudden death.",
        student: "The precipitating factor: an event involving actual or threatened death, serious injury or sexual violence, experienced or witnessed.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "vulnerable",
      kind: "trigger",
      label: "Previous trauma, mental illness, little support",
      why: {
        beginner: "Some people are hit harder because of what they have already been through or because they have nobody to lean on.",
        student: "Predisposing factors: earlier trauma, previous anxiety or depression, physical exhaustion and poor social support raise the chance and severity of a reaction.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "alarm",
      kind: "process",
      label: "Amygdala alarm: sympathetic and HPA activation",
      from: [{ id: "stressor", verb: "sets off", type: "causes" }, { id: "vulnerable", verb: "amplifies", type: "worsens" }],
      predict: "The alarm system releases adrenaline and noradrenaline. What will you find when you examine her?",
      why: {
        beginner: "The brain's alarm switches on and floods the body with adrenaline.",
        student: "Amygdala output drives the locus coeruleus and sympathetic outflow and the HPA axis, producing arousal that outlasts the event.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "dissociation",
      kind: "process",
      label: "Narrowed attention and dissociation",
      from: [{ id: "alarm", verb: "when overwhelming leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The mind partly shuts off from what is happening, so things feel distant or unreal.",
        student: "A daze with reduced awareness of surroundings, derealisation, depersonalisation and patchy memory. Why some people dissociate and others do not is not well understood.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Anxiety, tearfulness, intrusive memories, poor sleep",
      from: [{ id: "alarm", verb: "is felt as", type: "causes" }, { id: "dissociation", verb: "adds", type: "causes" }],
      why: {
        beginner: "The person feels frightened, on edge, tearful or numb, and the event keeps replaying in the mind.",
        student: "Anxiety, irritability, anger, despair or withdrawal, with intrusive recollections and insomnia. The mixture changes over hours.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "arousal",
      kind: "sign",
      label: "Tachycardia, sweating, tremor, flushing",
      from: [{ id: "alarm", verb: "produces", type: "causes" }],
      why: "Signs of sympathetic overactivity. They must not be attributed to stress until injury, blood loss, hypoglycaemia and intoxication have been excluded.",
      claims: ["PSY-ASR-010"],
    },
    {
      id: "mse",
      kind: "lab",
      label: "Mental state: dazed, anxious, orientated, no psychosis",
      from: [{ id: "symptoms", verb: "is recorded as", type: "reveals" }],
      why: {
        beginner: "Talking with the person shows fear and shock but clear thinking underneath.",
        student: "Mental state examination: anxious or perplexed affect, slowed or distracted responses, possible derealisation, no delusions or hallucinations, insight kept. Physical tests are normal.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "settle",
      kind: "compensation",
      label: "Safety and support switch the alarm off",
      from: [{ id: "alarm", verb: "is damped by", type: "compensates" }],
      why: {
        beginner: "Once the person is safe and looked after, the alarm quietens over hours to days.",
        student: "Removal from the stressor, cortisol feedback, sleep and social support allow arousal to fall. Most reactions resolve without treatment.",
      },
      claims: ["PSY-ASR-010"],
    },
    {
      id: "ptsd",
      kind: "complication",
      label: "Persistence: PTSD, depression, substance use, self-harm",
      from: [{ id: "symptoms", verb: "if lasting beyond a month suggests", type: "risk" }, { id: "vulnerable", verb: "raises the risk of", type: "risk" }],
      why: {
        beginner: "In some people the symptoms do not fade, and they may turn to alcohol or feel hopeless.",
        student: "Avoidance, alcohol or drug use, continuing threat and isolation are perpetuating factors. Re-experiencing, avoidance and hyperarousal beyond about a month suggest PTSD; ask about low mood and thoughts of self-harm.",
      },
      claims: ["PSY-ASR-010"],
    },
  ],
  mindMap: [
    { label: "Stressors", items: ["Serious accident", "Assault or sexual violence", "Sudden bereavement", "Disaster or combat", "Witnessing death or injury"] },
    { label: "Features", items: ["Daze and narrowed attention", "Anxiety and arousal", "Tearfulness or anger", "Derealisation", "Intrusive memories", "Insomnia"] },
    { label: "Exclude", items: ["Head injury", "Intoxication or withdrawal", "Hypoglycaemia", "Delirium", "Hypoxia or blood loss"] },
    { label: "Support", items: ["Safety", "Practical help", "Information about normal reactions", "Family and friends", "Active monitoring"] },
    { label: "If persistent", items: ["PTSD", "Depression", "Substance misuse", "Adjustment disorder"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fear, anxiety or feeling on edge after a shocking event", node: "symptoms", presents: ["feeling-anxious"] },
      { text: "Feeling dazed, detached or that things are unreal", node: "dissociation" },
      { text: "Intrusive memories and difficulty sleeping", node: "symptoms", presents: ["sleep-problems"] },
      { text: "Tearfulness, anger or withdrawal that changes over hours", node: "symptoms", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Fast pulse, sweating, tremor", node: "arousal", presents: ["palpitations", "tremor"] },
      { text: "Agitation or purposeless overactivity, or stillness and reduced response", node: "dissociation", presents: ["agitation"] },
    ],
    labs: [
      { text: "Mental state examination: anxious, distracted, orientated, no psychotic features", node: "mse" },
      { text: "Observations, glucose and injury assessment normal apart from arousal", node: "arousal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the event, mental state examination and risk assessment",
        shows: {
          beginner: "Listening to what happened and how the person is now shows a stress reaction and checks they are safe.",
          student: "Establishes the time link to the stressor, the mixed and changing picture, and any thoughts of self-harm, risk to others, dependants at home or continuing danger such as domestic abuse.",
        },
        node: "mse",
        claims: ["PSY-ASR-020"],
      },
      { test: "Physical examination, observations and capillary glucose", shows: "Excludes injury (including head injury), blood loss and hypoglycaemia as causes of the daze or tachycardia.", node: "arousal", claims: ["PSY-ASR-020"] },
    ],
    confirmatory: [
      { test: "Review after a few days to weeks (active monitoring)", shows: "Symptoms that are fading confirm a self-limiting reaction. There is no diagnostic test.", node: "settle", claims: ["PSY-ASR-020"] },
    ],
    definitive: [
      { test: "Structured assessment for PTSD if symptoms persist beyond about a month", shows: "Re-experiencing, avoidance and a persistent sense of threat with functional impairment.", node: "ptsd", claims: ["PSY-ASR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Make the person safe, treat any injury, and give calm practical and emotional support; involve family or friends if the person wishes", claims: ["PSY-ASR-020"] },
      { action: "Ask about thoughts of self-harm, safety at home and safeguarding concerns for children or adults at risk", claims: ["PSY-ASR-020"] },
    ],
    firstLine: [
      { action: "Explain that the reaction is common and usually settles; advise on sleep, routine, avoiding alcohol and drugs, and where to seek help", claims: ["PSY-ASR-020"] },
      { action: "Active monitoring with a planned review rather than immediate formal treatment for mild symptoms", claims: ["PSY-ASR-001"] },
    ],
    definitive: [
      { action: "Do not offer single-session psychological debriefing; do not offer drugs, including benzodiazepines, to prevent PTSD", claims: ["PSY-ASR-001"] },
      { action: "Acute stress disorder or clinically important PTSD symptoms within the first month: offer individual trauma-focused CBT", claims: ["PSY-ASR-001"] },
    ],
    escalation: [
      { action: "Urgent mental health assessment for suicidal thoughts, severe dissociation, inability to care for self or dependants, or psychotic features", claims: ["PSY-ASR-020"] },
      { action: "Symptoms beyond about a month: assess and treat as PTSD", claims: ["PSY-ASR-001"] },
    ],
  },
  reasoning: [
    { answer: "The amygdala detects threat and switches on sympathetic and cortisol responses; the prefrontal cortex and hippocampus switch them off once the danger has passed." },
    { answer: "An overwhelming event drives the alarm so hard that arousal continues afterwards, sometimes with dissociation." },
    { answer: "Anxiety, autonomic arousal, a dazed state, intrusive memories and poor sleep, which fade as safety returns." },
    { answer: "Within minutes to hours of the event: shaken, tearful or numb, tachycardic, with a mixed picture that changes over hours." },
    { answer: "Head injury, intoxication or withdrawal, hypoglycaemia, delirium, panic disorder, adjustment disorder, PTSD (later), acute psychosis." },
    { answer: "Suicidal thoughts, continuing danger at home, inability to look after self or children, confusion or abnormal observations that suggest an organic cause." },
    { answer: "Safety and support first, then information and active monitoring, because most reactions resolve and early intensive intervention can hinder natural recovery." },
    { answer: "Symptoms that are severe, or still present after about a month, move the plan to trauma-focused psychological therapy and assessment for PTSD." },
  ],
  twist: {
    change: "The same woman is seen six weeks later. She has nightmares most nights, will not travel by car and startles at traffic noise.",
    consequence: "This is no longer a transient reaction. Re-experiencing, avoidance and hyperarousal lasting beyond about a month suggest PTSD, and she should be offered trauma-focused psychological therapy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person may be both physically aroused and mentally detached in the hours after a traumatic event.",
      prompt: "Which systems does the amygdala switch on, and what happens when the response is overwhelming?",
      keyPoints: ["Amygdala detects threat", "Sympathetic and HPA axis activation give tachycardia, tremor and sweating", "Overwhelming arousal narrows attention and can cause dissociation", "Response settles when safety returns"],
      model: "The amygdala registers the threat and activates the sympathetic nervous system and the HPA axis, which produce tachycardia, tremor and sweating. When the response is overwhelming, attention narrows and the person may dissociate, feeling dazed or unreal. Once the person is safe, cortical control and cortisol feedback bring arousal down over hours to days.",
      rule: "Alarm on, context off; safety turns it round.",
    },
    q2: {
      kind: "recognition",
      stem: "A man who witnessed a fatal stabbing an hour ago is dazed, tearful and tachycardic. He is orientated, has no injuries and his glucose is normal.",
      prompt: "What is the most likely explanation and the expected course?",
      keyPoints: ["Onset within minutes to hours of an exceptional stressor", "Mixed, changing picture with daze and arousal", "Organic causes excluded", "Usually resolves within hours to days"],
      model: "An acute stress reaction: a transient response to an exceptional stressor that usually settles within hours to days with safety and support.",
      answerLabel: "Acute stress reaction",
      rule: "Exceptional stressor, immediate onset, short course.",
    },
    q3: {
      kind: "management",
      stem: "A 34-year-old man is shaken and tearful three hours after a workplace explosion. He is uninjured, has no thoughts of self-harm and his partner is with him.",
      lead: "Which is the most appropriate approach?",
      options: [
        { text: "Practical and emotional support, information and a planned review", why: "Correct. Most reactions settle; active monitoring identifies those that do not." },
        { text: "A single session of psychological debriefing before discharge", why: "Routine single-session debriefing does not prevent PTSD and may be unhelpful.", errorType: "knowledge" },
        { text: "A two-week course of diazepam", why: "Benzodiazepines are not used routinely and may hinder recovery.", errorType: "application" },
        { text: "Start a selective serotonin reuptake inhibitor today", why: "Medicines are not first line for an acute reaction hours after the event.", errorType: "sequencing" },
        { text: "Admit to a psychiatric ward for observation", why: "No risk features or inability to cope are described.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Safety, support, information and review. Reserve trauma-focused therapy for severe or persistent symptoms.",
      rule: "Support and watch; do not debrief.",
    },
    q4: {
      kind: "discrimination",
      stem: "A woman was assaulted seven weeks ago. She has flashbacks, avoids the street where it happened, sleeps poorly and is easily startled.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Post-traumatic stress disorder", why: "Correct. Re-experiencing, avoidance and hyperarousal lasting beyond about a month." },
        { text: "Acute stress reaction", why: "This settles within hours to days of the event.", errorType: "threshold" },
        { text: "Generalised anxiety disorder", why: "Worry is free-floating, not tied to a traumatic event with flashbacks.", errorType: "discrimination" },
        { text: "Adjustment disorder", why: "Follows an ordinary life change and lacks re-experiencing symptoms.", errorType: "discrimination" },
        { text: "Panic disorder", why: "Recurrent unexpected panic attacks without a trauma link.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Duration and the triad of re-experiencing, avoidance and hyperarousal separate PTSD from an acute reaction.",
      rule: "Beyond a month with flashbacks: PTSD.",
    },
    q5: {
      kind: "investigation",
      stem: "A 40-year-old cyclist hit by a car seems dazed and slow to answer in the emergency department. His pulse is 118 beats per minute and he is pale.",
      lead: "What should be done first?",
      options: [
        { text: "Assess for head injury, blood loss and hypoglycaemia", why: "Correct. Organic causes of a daze and tachycardia must be excluded before attributing them to stress." },
        { text: "Reassure him that this is a normal stress reaction", why: "Premature: the signs may reflect injury or bleeding.", errorType: "sequencing" },
        { text: "Refer to the liaison psychiatry team", why: "Only after physical causes are excluded.", errorType: "sequencing" },
        { text: "Complete a PTSD questionnaire", why: "Not relevant in the first hours.", errorType: "application" },
        { text: "Give oral lorazepam for anxiety", why: "Sedation could mask a deteriorating head injury.", errorType: "application" },
      ],
      correct: 0,
      explanation: "After trauma, altered awareness and tachycardia are physical until shown otherwise.",
      rule: "Exclude the organic first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Exceptional threatening event": { beginner: "A shocking or frightening event" },
    "Previous trauma, mental illness, little support": { beginner: "Earlier hardship and little support" },
    "Amygdala alarm: sympathetic and HPA activation": { beginner: "The brain's alarm switches on" },
    "Narrowed attention and dissociation": { beginner: "Feeling dazed and unreal" },
    "Anxiety, tearfulness, intrusive memories, poor sleep": { beginner: "Fear, tears, replaying the event, poor sleep" },
    "Tachycardia, sweating, tremor, flushing": { beginner: "Racing heart, sweating, shaking" },
    "Mental state: dazed, anxious, orientated, no psychosis": { beginner: "Shocked but thinking clearly" },
    "Safety and support switch the alarm off": { beginner: "Safety and support calm things down" },
    "Persistence: PTSD, depression, substance use, self-harm": { beginner: "Sometimes it does not fade" },
  },
  enquiry: {
    opening: "Most people exposed to the same terrible event recover without treatment, yet a minority develop lasting illness.",
    questions: [
      {
        question: "Why does talking through a trauma straight away in a single debriefing session not prevent later PTSD?",
        status: "debated",
        answer: {
          beginner: "Most people recover naturally with support from those around them. Making everyone relive the event in detail very early does not seem to help and may make some people feel worse.",
          student: "Routine single-session debriefing has not been shown to reduce later PTSD. Proposed reasons include heightening arousal while memories are being laid down, interrupting natural recovery, and treating a normal response as an illness.",
          advanced: "The explanation is not settled. Trials differed in the populations studied, the timing and the format of debriefing, so it is unclear whether the problem lies with early emotional processing itself or with a single unstructured session offered to everyone regardless of need.",
        },
        discriminate: "Comparing early interventions offered only to people with marked symptoms against the same interventions offered to all would separate a timing effect from a targeting effect.",
        limits: "Early symptoms predict later PTSD poorly, so it is hard to know in the first days who would benefit from treatment.",
        claims: ["PSY-ASR-010", "PSY-ASR-020"],
      },
    ],
  },
  sources: [S.ng116, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-ASR-010", text: "Threat detection by the amygdala, sympathetic and HPA axis activation, dissociation, the clinical features and time course of acute stress reactions, predisposing and perpetuating factors, differences between ICD-11 and DSM-5 classification, and the relationship to PTSD. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-ASR-001", text: "NG116: do not offer psychologically-focused debriefing; consider active monitoring for subthreshold symptoms within 1 month with follow-up within 1 month. Adults with acute stress disorder or PTSD symptoms within 1 month, or PTSD after 1 month: offer individual trauma-focused CBT (8 to 12 sessions). Offer EMDR more than 3 months after non-combat trauma (consider at 1 to 3 months if preferred). Consider supported computerised trauma-focused CBT if not severe and no risk. No drugs, including benzodiazepines, to prevent PTSD. Consider venlafaxine or an SSRI such as sertraline if the adult prefers drug treatment, with regular review; consider an antipsychotic such as risperidone, started by a specialist, for disabling symptoms not responding to other treatment. Children: trauma-focused CBT (offer at 7 to 17 years after 3 months); no drug treatment under 18. Do not exclude people because of drug or alcohol misuse.", source: "nice-ng116", locator: "Recommendations 1.6.4 to 1.6.26, 1.7.2", review: "unreviewed" },
    { id: "PSY-ASR-020", text: "Immediate physical assessment and support; safeguarding; sleep and alcohol advice; urgent mental health assessment criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
