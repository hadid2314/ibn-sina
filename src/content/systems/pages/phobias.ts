import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Phobias: specific phobia, social anxiety disorder (social phobia) and agoraphobia. Teaching draft, not clinically
 * reviewed. Treatment is general UK teaching and has not been checked against UK guidance.
 */
export const phobias: TopicPage = {
  slug: "phobias",
  vignette: {
    text:
      "A 41-year-old woman has not left her house alone for eight months. It began after she felt faint and trapped on a crowded bus. She then stopped using buses, then supermarkets, then queues of any kind, and now manages only short walks if her husband is with her. At home she feels well. The thought of going out alone makes her heart race and she is sure she would collapse with nobody to help. She has missed two cervical screening appointments.",
    question: "Why has her world kept shrinking even though nothing bad has happened since?",
    reveal:
      "Agoraphobia: fear and avoidance of situations where escape might be difficult or help unavailable. Each avoided trip relieves anxiety straight away, which rewards avoidance and prevents her from learning that the feared collapse does not happen. Treatment is cognitive behavioural therapy with graded exposure; a selective serotonin reuptake inhibitor is an option. Services need to reach her at home at first.",
  },
  summary: {
    beginner:
      "A phobia is a strong fear of a particular thing or situation that is out of proportion to the real danger and leads the person to avoid it. It may be a specific thing such as heights, needles or spiders; social situations where they might be judged; or places that are hard to escape from, which is called agoraphobia. Gradually facing the fear with support is the main treatment and works well.",
    student:
      "Phobic anxiety disorders share marked, persistent fear of a circumscribed object or situation, an immediate anxiety response on exposure or anticipation, avoidance, recognition that the fear is excessive, and impairment, typically lasting 6 months or more. Specific phobia: animals, natural environment, blood-injection-injury, situational. Social anxiety disorder: fear of scrutiny, embarrassment or negative evaluation in social or performance situations. Agoraphobia: fear of two or more settings such as public transport, open or enclosed spaces, crowds, queues or being outside the home alone, because escape may be difficult or help unavailable; it often accompanies panic disorder. Treatment is cognitive behavioural therapy (CBT) built on graded exposure. For social anxiety disorder an individual CBT model is first line, with a selective serotonin reuptake inhibitor (SSRI) as the alternative. Medication has little role in specific phobia.",
    advanced:
      "Two-factor theory (fear acquired by classical conditioning and maintained by operant avoidance) explains maintenance better than onset: many patients recall no conditioning event, and fears cluster around evolutionarily relevant stimuli. Blood-injection-injury phobia is physiologically distinct, with a biphasic response ending in vasovagal syncope. In social anxiety, self-focused attention and safety behaviours maintain a distorted image of how one appears to others.",
  },
  normal: {
    beginner: "Fear keeps us safe by making us wary of real dangers. It fades when we find out that something is harmless.",
    student:
      "The amygdala learns associations between cues and threat and triggers autonomic arousal. Repeated safe exposure produces extinction learning, in which prefrontal cortex inhibits the fear response.",
    advanced: "Extinction is new inhibitory learning, not erasure, which is why fear can return with a change of context, stress or the passage of time.",
  },
  keyPoints: [
    "Fear is tied to a specific trigger, is out of proportion and leads to avoidance.",
    "Avoidance relieves anxiety at once and so keeps the phobia going.",
    "Agoraphobia is fear of situations where escape is hard or help unavailable, not simply of open spaces.",
    "Graded exposure, usually within CBT, is the treatment.",
    "Blood-injection-injury phobia causes fainting; teach applied tension.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history, shy or inhibited temperament, anxious upbringing",
      why: {
        beginner: "Fearfulness runs in families, partly through genes and partly through watching anxious parents.",
        student: "Behavioural inhibition in childhood, familial aggregation, and modelling of fearful behaviour. Onset is usually in childhood for specific phobia and adolescence for social anxiety.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "event",
      kind: "trigger",
      label: "Precipitating: a frightening experience, seeing another's fear, or a panic attack in that setting",
      why: {
        beginner: "A bite, a humiliating moment or a panic attack on a bus can be the start, though many people cannot remember one.",
        student: "Direct conditioning, vicarious learning or information. An unexpected panic attack in a public place commonly precedes agoraphobia.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "association",
      kind: "process",
      label: "Learned link between the cue and danger",
      from: [{ id: "predisposing", verb: "makes it easier to form a", type: "risk" }, { id: "event", verb: "creates a", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The brain files the object or place under danger. Why this happens so readily for snakes, heights or being stared at, and rarely for cars or sockets, is not fully explained.",
        student: "Classical conditioning in the amygdala. Preparedness for evolutionarily relevant stimuli is proposed, and many cases lack a remembered conditioning event, so the link is marked uncertain.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "fear",
      kind: "symptom",
      label: "Immediate fear on exposure or anticipation: palpitations, sweating, trembling, urge to escape",
      from: [{ id: "association", verb: "on meeting the cue triggers", type: "causes" }],
      why: {
        beginner: "Meeting the feared thing, or just thinking about it, sets off the body's alarm.",
        student: "A cued sympathetic response that may reach a full panic attack. In social anxiety, blushing, trembling and a mind going blank are feared because others may notice.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "avoidance",
      kind: "process",
      label: "Perpetuating: avoidance and safety behaviours bring quick relief",
      from: [{ id: "fear", verb: "is escaped by", type: "worsens" }],
      predict: "If she turns back at the bus stop and her anxiety falls, is she more or less likely to turn back next time?",
      why: {
        beginner: "Getting away makes the fear drop straight away, so the brain learns that escaping is the answer. The person never stays long enough to find out they are safe.",
        student: "Negative reinforcement. Extinction cannot occur and the feared prediction is never tested. Safety behaviours such as needing a companion, sitting by the exit or rehearsing sentences work in the same way.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "faint",
      kind: "sign",
      label: "Blood-injection-injury type: fall in heart rate and blood pressure, fainting",
      from: [{ id: "fear", verb: "in this subtype is followed by", type: "causes" }],
      why: {
        beginner: "With blood or needles the pulse first rises, then drops sharply along with the blood pressure, and the person faints.",
        student: "A biphasic response: brief sympathetic activation, then vagal bradycardia and vasodilatation with syncope. Applied tension counters the fall in blood pressure.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal physical tests; severity shown by questionnaires",
      from: [{ id: "fear", verb: "is assessed with", type: "reveals" }],
      why: "There is no diagnostic test. Symptom questionnaires for social anxiety or agoraphobic avoidance record severity and change. Physical tests are normal and are needed only if the history suggests a medical cause of the symptoms.",
      claims: ["PSY-PHO-010"],
    },
    {
      id: "restriction",
      kind: "complication",
      label: "Restricted life: housebound, missed health care, lost education and work",
      from: [{ id: "avoidance", verb: "spreads and leads to", type: "risk" }],
      why: {
        beginner: "The list of things avoided grows. People stop going out, miss vaccinations or dental care, or turn down jobs.",
        student: "Generalisation of avoidance. Needle and dental phobia cause avoidance of treatment; social anxiety limits education, work and relationships.",
      },
      claims: ["PSY-PHO-010"],
    },
    {
      id: "comorbidity",
      kind: "complication",
      label: "Depression, alcohol misuse, suicide risk",
      from: [{ id: "restriction", verb: "contributes to", type: "risk" }],
      why: {
        beginner: "Isolation lowers mood, and some people drink to get through social situations.",
        student: "Social anxiety disorder in particular is associated with depression and with alcohol used as self-medication; ask about mood and self-harm.",
      },
      claims: ["PSY-PHO-010"],
    },
  ],
  mindMap: [
    { label: "Specific phobia", items: ["Animals", "Heights, storms, water", "Blood, injection, injury", "Flying, lifts, enclosed spaces"] },
    { label: "Social anxiety disorder", items: ["Fear of scrutiny", "Speaking, eating or writing in public", "Blushing and trembling", "Self-focused attention", "Alcohol to cope"] },
    { label: "Agoraphobia", items: ["Public transport", "Crowds and queues", "Open or enclosed spaces", "Being out alone", "Often with panic disorder"] },
    { label: "Differentials", items: ["Panic disorder", "Generalised anxiety disorder", "Post-traumatic stress disorder", "Obsessive-compulsive disorder", "Depression", "Psychosis", "Autism", "Avoidant personality disorder"] },
    { label: "Treatment", items: ["Graded exposure", "CBT", "Applied tension", "SSRI for social anxiety or agoraphobia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Intense fear on facing or anticipating a specific object or situation", node: "fear", presents: ["feeling-anxious"] },
      { text: "Palpitations, sweating, trembling or breathlessness when exposed", node: "fear", presents: ["palpitations"] },
      { text: "Avoidance that restricts daily life, or needing a companion to go out", node: "avoidance", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Fainting at the sight of blood or needles", node: "faint", presents: ["dizziness"] },
    ],
    signs: [
      { text: "Well and calm away from the trigger; mental state otherwise normal with insight that the fear is excessive", node: "avoidance" },
      { text: "Social anxiety: poor eye contact, blushing, quiet hesitant speech in the consultation", node: "fear" },
    ],
    labs: [
      { text: "No diagnostic test; questionnaires record severity", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History: what is feared, what the person predicts will happen, what is avoided and how life is affected",
        shows: {
          beginner: "The exact trigger and how much it limits life. People with social anxiety or agoraphobia may need a phone call or home visit to be assessed at all.",
          student: "The cue, the feared consequence, avoidance and safety behaviours, duration and impairment. Ask the two social anxiety screening questions about avoiding and fearing social situations when it is suspected.",
        },
        node: "fear",
        claims: ["PSY-PHO-020"],
      },
      { test: "Screen for panic attacks, depression, alcohol and drug use, and risk", shows: "Comorbidity that alters treatment, and thoughts of self-harm.", node: "comorbidity", claims: ["PSY-PHO-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis by type, with a severity questionnaire where useful", shows: "Fear confined to a specific cue (specific phobia), to social scrutiny (social anxiety disorder), or to situations where escape is difficult (agoraphobia).", node: "tests", claims: ["PSY-PHO-010"] },
    ],
    definitive: [
      { test: "Physical tests only if the story suggests a medical cause", shows: "For example an ECG for syncope that is not clearly situational, or vestibular assessment for true vertigo in crowds.", node: "tests", claims: ["PSY-PHO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain how avoidance maintains fear; make access easy (telephone, home or flexible appointments); ask about mood and thoughts of self-harm", claims: ["PSY-PHO-020"] },
    ],
    firstLine: [
      { action: "Specific phobia: CBT based on graded exposure, in person or as guided self-help; applied tension for the blood-injection-injury type", claims: ["PSY-PHO-020"] },
      { action: "Social anxiety disorder: individual CBT designed for social anxiety; an SSRI (escitalopram or sertraline) if the person prefers medication", claims: ["PSY-PHO-001"] },
      { action: "Agoraphobia: CBT with graded exposure, or an SSRI, as for panic disorder", claims: ["PSY-PHO-020"] },
    ],
    definitive: [
      { action: "If the response is partial: combine CBT with an SSRI or try an alternative antidepressant; treat comorbid depression and alcohol misuse", claims: ["PSY-PHO-001", "PSY-PHO-020"] },
      { action: "Do not use benzodiazepines routinely; they blunt learning during exposure and risk dependence", claims: ["PSY-PHO-001", "PSY-PHO-020"] },
    ],
    escalation: [
      { action: "Refer to specialist mental health services when the person is housebound, at risk, or has not responded to first-line treatment; arrange reasonable adjustments so that essential physical health care is not missed", claims: ["PSY-PHO-020"] },
    ],
  },
  reasoning: [
    { answer: "Fear is a protective response to danger that extinguishes with safe experience." },
    { answer: "A cue becomes linked to danger and avoidance stops the link from being unlearned." },
    { answer: "Avoidance spreads, life narrows, and depression or alcohol misuse may follow." },
    { answer: "Predictable fear with a clear trigger and avoidance; the person is well when away from it." },
    { answer: "Panic disorder, generalised anxiety, post-traumatic stress disorder, obsessive-compulsive disorder, depression, psychosis, autism." },
    { answer: "Suicidal thoughts, being housebound with self-neglect, or avoidance of urgent medical treatment." },
    { answer: "Reverse the avoidance with graded exposure so that extinction can occur; add an SSRI for social anxiety or agoraphobia if needed." },
    { answer: "Unexpected attacks without a trigger indicate panic disorder; avoidance driven by persecutory beliefs indicates psychosis." },
  ],
  twist: {
    change: "She says she stays indoors because the neighbours have fitted cameras to follow her and she hears them discussing her through the wall.",
    consequence: "Avoidance driven by persecutory delusions and hallucinations is psychosis, not agoraphobia. She needs urgent psychiatric assessment; exposure therapy would be inappropriate.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Use two-factor learning theory to explain how a phobia is acquired and why it persists.",
      prompt: "Name the two kinds of conditioning.",
      keyPoints: ["Classical conditioning links a neutral cue with fear", "Avoidance reduces anxiety", "Operant negative reinforcement of avoidance", "No exposure, so no extinction"],
      model: "Fear is acquired when a neutral cue is paired with a frightening experience (classical conditioning). Avoiding the cue then lowers anxiety, which negatively reinforces avoidance (operant conditioning). Without exposure, extinction cannot take place, so the fear persists.",
      rule: "Learned by association, kept by avoidance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old student avoids seminars and eating in the canteen because he is sure he will blush and that others will think him stupid. He is comfortable with close family and has no unexpected panic attacks.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Fear of negative evaluation", "Social and performance situations", "Avoidance with impairment", "Comfortable in safe company"],
      model: "Social anxiety disorder (social phobia): fear of scrutiny and humiliation in social situations, leading to avoidance.",
      answerLabel: "Social anxiety disorder",
      rule: "Fear of being judged: social anxiety.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old man has a lifelong fear of dogs that now stops him visiting friends and walking in parks. He is otherwise well.",
      lead: "What is the most effective treatment?",
      options: [
        { text: "Graded exposure therapy", why: "Correct. Stepwise exposure allows extinction of the fear and is the treatment of choice for specific phobia." },
        { text: "Sertraline", why: "Antidepressants have little role in specific phobia.", errorType: "application" },
        { text: "Diazepam before any outing", why: "Maintains avoidance of the feeling and risks dependence.", errorType: "mechanism" },
        { text: "Advice to keep away from dogs", why: "Avoidance is what maintains the phobia.", errorType: "mechanism" },
        { text: "Propranolol daily", why: "Does not extinguish the learned fear.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Exposure reverses the avoidance that maintains the fear.",
      rule: "Specific phobia: exposure.",
    },
    q4: {
      kind: "management",
      stem: "A 17-year-old faints whenever blood is taken. She needs regular blood tests for a new medicine.",
      lead: "Which technique should she be taught?",
      options: [
        { text: "Applied tension", why: "Correct. Tensing large muscle groups raises blood pressure and prevents the vasovagal faint." },
        { text: "Slow-breathing relaxation", why: "Relaxation may lower blood pressure further in this subtype.", errorType: "mechanism" },
        { text: "Breath holding", why: "Not effective and may worsen light-headedness.", errorType: "guessing" },
        { text: "Standing up during the blood test", why: "Makes a faint more likely and more dangerous.", errorType: "application" },
        { text: "Rebreathing from a paper bag", why: "An outdated measure for hyperventilation, not relevant to vasovagal syncope.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Blood-injection-injury phobia is the one phobia in which blood pressure falls.",
      rule: "Needle faints: applied tension.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 33-year-old woman avoids supermarkets, trains and cinemas, fearing she will be unable to get out or get help if she feels unwell. She will go if her sister comes with her.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Agoraphobia", why: "Correct. Fear of several situations where escape is difficult or help unavailable, eased by a companion." },
        { text: "Social anxiety disorder", why: "The fear there is of being judged, not of being trapped or without help.", errorType: "discrimination" },
        { text: "Specific phobia of enclosed spaces", why: "Her fear spans several different kinds of situation.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Worry is not tied to particular situations.", errorType: "discrimination" },
        { text: "Post-traumatic stress disorder", why: "There is no traumatic event with re-experiencing.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The feared consequence, not the place, defines the type of phobia.",
      rule: "Ask what the person fears will happen.",
    },
  },
  levels: {
    "Predisposing: family history, shy or inhibited temperament, anxious upbringing": { beginner: "A fearful nature that runs in the family" },
    "Precipitating: a frightening experience, seeing another's fear, or a panic attack in that setting": { beginner: "A fright, or a panic attack in that place" },
    "Learned link between the cue and danger": { beginner: "The brain files it under danger" },
    "Immediate fear on exposure or anticipation: palpitations, sweating, trembling, urge to escape": { beginner: "Instant fear and an urge to get away" },
    "Perpetuating: avoidance and safety behaviours bring quick relief": { beginner: "Avoiding it brings relief and keeps the fear alive" },
    "Blood-injection-injury type: fall in heart rate and blood pressure, fainting": { beginner: "Fainting at blood or needles" },
    "Normal physical tests; severity shown by questionnaires": { beginner: "Tests are normal" },
    "Restricted life: housebound, missed health care, lost education and work": { beginner: "Life gets smaller" },
    "Depression, alcohol misuse, suicide risk": { beginner: "Low mood and drinking to cope" },
  },
  enquiry: {
    opening: "Phobias of snakes and heights are common; phobias of cars and electrical sockets, which injure far more people, are rare.",
    questions: [
      {
        question: "Why do phobias gather around a small set of ancient dangers?",
        status: "debated",
        answer: {
          beginner: "One idea is that humans are born ready to learn fear of things that threatened our ancestors. Another is that we simply pick up these fears from stories and from other people.",
          student: "Preparedness theory proposes an evolved readiness to associate certain stimuli (snakes, spiders, heights, angry faces) with danger. A non-associative account goes further and suggests that some fears are innate and normally fade with safe experience in childhood, so a phobia is a failure of that fading. Cultural transmission offers a third explanation.",
          advanced: "Laboratory conditioning studies initially suggested that fear of evolutionarily relevant stimuli was slower to extinguish, but later work has not replicated this consistently. The debate matters little for treatment, since exposure works whatever the origin, but it bears on whether early safe exposure could prevent phobias.",
        },
        discriminate: "Comparing fear learning for ancient and modern dangers in infants and across cultures with different exposure would separate inherited readiness from learning.",
        limits: "Retrospective accounts of how a fear began are unreliable, and laboratory fear conditioning is a mild model of clinical phobia.",
        claims: ["PSY-PHO-010"],
      },
    ],
  },
  sources: [S.cg159, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PHO-010", text: "Definitions and subtypes of specific phobia, social anxiety disorder and agoraphobia; typical duration of 6 months or more; age of onset; conditioning, vicarious learning and preparedness; two-factor theory and extinction; the biphasic vasovagal response in blood-injection-injury phobia; cognitive model of social anxiety; complications and differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PHO-001", text: "NICE CG159 (social anxiety disorder in adults): offer individual CBT developed for social anxiety (for example the Clark and Wells model, up to 14 sessions of 90 minutes over about 4 months); do not routinely offer group CBT in preference. If CBT is declined, offer CBT-based supported self-help; if medication is preferred, offer an SSRI (escitalopram or sertraline), reviewing within 1 to 2 weeks. For partial response to CBT add an SSRI; for partial response to an SSRI after 10 to 12 weeks add individual CBT; if no response, offer an alternative SSRI (fluvoxamine or paroxetine) or venlafaxine, then a monoamine oxidase inhibitor (phenelzine or moclobemide). Do not routinely offer anticonvulsants, tricyclics, benzodiazepines or antipsychotics, or medicines to children and young people.", source: "nice-cg159", locator: "Recommendations 1.3.2 to 1.3.18 and 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "PSY-PHO-020", text: "Assessment and screening for comorbidity; graded exposure within CBT for specific phobia with applied tension for the blood-injection-injury type; individual CBT for social anxiety disorder with escitalopram or sertraline as the drug alternative; CBT or an SSRI for agoraphobia; avoidance of routine benzodiazepines; adjustments to access and specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
