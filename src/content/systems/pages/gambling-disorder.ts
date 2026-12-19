import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Gambling disorder. Teaching draft, not clinically reviewed.
 * Assessment and management are general UK teaching and have not been checked against UK guidance.
 */
export const gamblingDisorder: TopicPage = {
  slug: "gambling-disorder",
  vignette: {
    text:
      "A 34-year-old delivery driver sees his GP with poor sleep and low mood. He has missed two rent payments. On gentle questioning he says he started with football bets on his phone, now plays online slots most nights, and has borrowed from three lenders to win back what he lost. His partner does not know. He says he sometimes thinks everyone would be better off without him.",
    question: "Why does he keep going after losses, and what must be asked before he leaves the room?",
    reveal:
      "Gambling disorder. Unpredictable wins are a powerful reinforcer, and chasing losses and debt keep the cycle going. Thoughts that others would be better off without him need a direct, calm enquiry about suicidal thoughts and a safety plan today. Then practical blocks on gambling and money, debt advice, and referral for psychological treatment through a gambling treatment service.",
  },
  summary: {
    beginner:
      "Gambling disorder is when a person cannot control their gambling even though it is harming their money, relationships, work or health. It behaves like an addiction. It is often hidden, so clinicians need to ask. Talking treatments and practical blocks on gambling help, and the risk of suicide must be taken seriously.",
    student:
      "Gambling disorder is a persistent pattern of gambling (online or offline) with impaired control, increasing priority given to gambling over other interests and continuation or escalation despite harm, usually evident over about 12 months. The International Classification of Diseases, 11th revision (ICD-11) groups it with disorders due to addictive behaviours. Ask directly in people with depression, anxiety, substance use, self-harm or unexplained money problems. Screen with a brief tool such as the Problem Gambling Severity Index (PGSI). Treat with cognitive behavioural therapy (CBT), motivational approaches, self-exclusion and bank blocks, debt advice and support for family; assess suicide risk at every stage.",
    advanced:
      "The addiction model fits well (craving, tolerance-like escalation of stakes, withdrawal-like irritability, relapse) but no substance is involved, so neuroadaptation must arise from learning alone. Imaging findings in reward and control circuits are inconsistent in direction, and cause cannot be separated from consequence in cross-sectional studies. Dopamine agonists and aripiprazole can induce pathological gambling as an impulse control disorder, which is reversible on dose change and is the clearest pharmacological evidence for a dopaminergic contribution.",
  },
  normal: {
    beginner: "The brain's reward system makes us repeat things that pay off, and the thinking part of the brain puts the brakes on when the cost gets too high.",
    student:
      "Mesolimbic dopamine neurones signal reward prediction error: they fire most when a reward is better than expected. Prefrontal cortex weighs long-term cost against short-term gain and inhibits impulsive choices.",
    advanced: "Uncertain reward produces sustained dopamine signalling during anticipation, which is why variable-ratio schedules generate behaviour that is very resistant to extinction.",
  },
  keyPoints: [
    "Impaired control, priority over other activities and continuing despite harm define the disorder.",
    "It is usually hidden: ask directly, without judgement.",
    "Suicide risk is raised; ask about suicidal thoughts and debt.",
    "CBT is the main treatment; add practical blocks on gambling and on money.",
    "Review dopamine agonists and aripiprazole if gambling is new.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: young male, family history, impulsivity, adversity, other mental illness",
      why: {
        beginner: "Some people are more vulnerable because of their genes, their upbringing or other mental health problems.",
        student: "Risk rises with male sex, early age of first gambling, a family history, impulsivity and attention deficit hyperactivity disorder, childhood adversity, substance use, mood disorder and deprivation.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "access",
      kind: "trigger",
      label: "Precipitating: easy access, an early big win, stress, dopaminergic medicines",
      why: {
        beginner: "A phone makes gambling available at any hour. An early win, or a stressful time, can start a habit.",
        student: "Online products allow fast, continuous, private play. Early wins, life stress and medicines (dopamine agonists for Parkinson's disease or restless legs, aripiprazole) can precipitate it.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "reward",
      kind: "process",
      label: "Unpredictable wins strongly reinforce play",
      from: [
        { id: "predisposing", verb: "makes the person more sensitive to", type: "risk" },
        { id: "access", verb: "exposes the person to", type: "causes" },
      ],
      predict: "Which is harder to give up: a machine that pays every tenth go, or one that pays at random?",
      why: {
        beginner: "Wins that come at random are more gripping than wins that come on schedule, and near-misses feel almost like wins.",
        student: "Variable-ratio reinforcement engages mesolimbic dopamine during anticipation; near-misses and losses disguised as wins keep the behaviour going.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "distortion",
      kind: "process",
      label: "Distorted beliefs: a win is due, skill controls chance",
      from: [{ id: "reward", verb: "is explained to oneself by", type: "causes" }],
      why: {
        beginner: "The person comes to believe a win must be coming, or that they have a system.",
        student: "The gambler's fallacy, illusion of control and selective memory for wins. These are the targets of CBT.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "control",
      kind: "process",
      label: "Impaired control over starting, stopping and stakes",
      from: [
        { id: "reward", verb: "with repetition leads to", type: "causes" },
        { id: "distortion", verb: "justifies", type: "worsens" },
      ],
      uncertain: true,
      why: {
        beginner: "Gambling stops being a choice. How this happens in the brain is not fully worked out.",
        student: "Proposed weakening of prefrontal control over cue-driven reward seeking, as in substance dependence. The imaging evidence is inconsistent, so this link is marked uncertain.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "features",
      kind: "symptom",
      label: "Preoccupation, craving, rising stakes, secrecy, irritability when cutting down",
      from: [{ id: "control", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Gambling fills the person's thoughts. They hide it, bet more to get the same thrill and feel restless when they try to stop.",
        student: "Gambling takes priority over other interests and responsibilities and continues despite harm. Lying about the extent is typical.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Positive screening questionnaire (PGSI)",
      from: [{ id: "features", verb: "is picked up by", type: "reveals" }],
      why: "There is no blood test. The nine-item PGSI scores harm over the past year; a score of 8 or more indicates problem gambling. Diagnosis is clinical.",
      claims: ["PSY-GAM-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Debt, relationship breakdown, job loss, crime",
      from: [{ id: "control", verb: "over time causes", type: "risk" }],
      why: {
        beginner: "Money runs out, trust is lost and some people steal to keep going. Families are harmed too.",
        student: "Financial, relationship, occupational and legal harm, including harm to partners and children.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "chasing",
      kind: "process",
      label: "Chasing losses and gambling to escape low mood",
      from: [
        { id: "harm", verb: "drives", type: "worsens" },
        { id: "distortion", verb: "supports", type: "worsens" },
      ],
      why: {
        beginner: "The person bets more to win the money back and to blot out the worry, which deepens the hole.",
        student: "The perpetuating loop: debt and dysphoria are relieved briefly by gambling (negative reinforcement), so harm increases gambling.",
      },
      claims: ["PSY-GAM-010"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Depression, substance misuse, self-harm and suicide",
      from: [
        { id: "harm", verb: "with shame and hopelessness leads to", type: "risk" },
        { id: "chasing", verb: "adds to", type: "risk" },
      ],
      why: {
        beginner: "Shame and debt can make life feel hopeless. Suicidal thoughts are common and must be asked about.",
        student: "Suicidal ideation and attempts are more common than in the general population, especially with debt, a recent heavy loss or discovery by family.",
      },
      claims: ["PSY-GAM-010"],
    },
  ],
  mindMap: [
    { label: "Core features", items: ["Impaired control", "Priority over other activities", "Continuing despite harm", "Chasing losses", "Secrecy"] },
    { label: "Who to ask", items: ["Depression or anxiety", "Substance use", "Self-harm or suicidal thoughts", "Unexplained debt", "Dopamine agonist or aripiprazole"] },
    { label: "Differentials", items: ["Manic episode", "Medicine-induced impulse control disorder", "Recreational gambling", "Professional gambling"] },
    { label: "Treatment", items: ["CBT", "Motivational interviewing", "Self-exclusion schemes", "Bank gambling blocks", "Debt advice", "Support for family"] },
    { label: "Harms", items: ["Debt", "Relationship breakdown", "Job loss", "Crime", "Suicide"] },
  ],
  presentation: {
    symptoms: [
      { text: "Unable to stop or limit gambling despite wanting to", node: "control", presents: ["addiction"] },
      { text: "Preoccupation, craving and betting more to win back losses", node: "chasing" },
      { text: "Low mood, anxiety and poor sleep", node: "risk", presents: ["altered-mood", "sleep-problems"] },
      { text: "Suicidal thoughts, often after a heavy loss or when debts are discovered", node: "risk", presents: ["suicidal-thoughts"] },
    ],
    signs: [
      { text: "Often nothing to find: presents with stress, insomnia or a request for a sick note", node: "features" },
      { text: "Unexplained debt, borrowing or missing money reported by family", node: "harm" },
    ],
    labs: [
      { text: "Raised PGSI score", node: "screen" },
      { text: "No diagnostic blood test or imaging", node: "screen" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Ask directly and without judgement about gambling, then use a brief screening questionnaire such as the PGSI",
        shows: {
          beginner: "Most people will not mention gambling unless asked. A short questionnaire shows how much harm it is causing.",
          student: "Types of gambling, time and money spent, debts, attempts to stop and effect on others. Ask whenever there is depression, anxiety, substance use, self-harm or financial difficulty.",
        },
        node: "screen",
        claims: ["PSY-GAM-001"],
      },
      { test: "Risk assessment: suicidal thoughts, self-harm, safeguarding of children and dependants", shows: "Immediate risk and who else is affected.", node: "risk", claims: ["PSY-GAM-001", "PSY-GAM-020"] },
    ],
    confirmatory: [
      { test: "Clinical assessment against diagnostic criteria", shows: "A persistent pattern with impaired control, priority and continuation despite harm, not confined to episodes of elevated mood.", node: "control", claims: ["PSY-GAM-010"] },
    ],
    definitive: [
      { test: "Assessment for comorbidity and medicine review", shows: "Depression, anxiety, alcohol and drug use, attention deficit hyperactivity disorder, and any dopamine agonist or aripiprazole that could be responsible.", node: "access", claims: ["PSY-GAM-001", "PSY-GAM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ask about suicidal thoughts and plans; agree a safety plan and urgent mental health assessment if risk is high", claims: ["PSY-GAM-001"] },
      { action: "Practical barriers: self-exclusion from gambling operators, blocking software and a gambling block on bank cards; consider a trusted person helping with money", claims: ["PSY-GAM-001"] },
    ],
    firstLine: [
      { action: "Refer or signpost to a gambling treatment service (self-referral via an NHS triage service or the national helpline is an option) for group CBT, or individual CBT if group is unsuitable, with motivational interviewing where the person is ambivalent", claims: ["PSY-GAM-001"] },
      { action: "Debt advice, and support for affected family members in their own right", claims: ["PSY-GAM-001"] },
    ],
    definitive: [
      { action: "Treat comorbid depression, anxiety and substance use; review or reduce a causative dopamine agonist or aripiprazole with the prescribing team", claims: ["PSY-GAM-001", "PSY-GAM-020"] },
      { action: "Relapse prevention: identify triggers, keep blocks in place, peer support groups", claims: ["PSY-GAM-020"] },
    ],
    escalation: [
      { action: "If psychological treatment has not worked or relapse is repeated: specialist gambling clinic, where an opioid antagonist (naltrexone) may be considered by a specialist", claims: ["PSY-GAM-001"] },
    ],
  },
  reasoning: [
    { answer: "Reward circuits make rewarded behaviour more likely; prefrontal control stops it when the cost is too high." },
    { answer: "Random wins reinforce gambling so strongly, and beliefs about luck become so distorted, that control is lost." },
    { answer: "Debt, secrecy, relationship and work harm, then chasing losses, low mood and a raised risk of suicide." },
    { answer: "Rarely as gambling: usually as insomnia, low mood, anxiety, money trouble or a crisis after discovery." },
    { answer: "A manic episode, medicine-induced impulse control disorder, and heavy but controlled recreational gambling." },
    { answer: "Suicidal thoughts, a recent large loss, debts about to be discovered, and risk to children or dependants." },
    { answer: "Make the person safe, put barriers between them and gambling, treat the thinking with CBT, and deal with debt and comorbidity." },
    { answer: "Gambling only when mood is elated points to mania; gambling that began after a dopamine agonist points to the medicine." },
  ],
  twist: {
    change: "The same story, but the patient is a 68-year-old woman whose gambling began three months after ropinirole was increased for Parkinson's disease.",
    consequence: "This is likely a medicine-induced impulse control disorder. The priority is review of the dopamine agonist with her Parkinson's team (not stopping it abruptly), and asking about other impulsive behaviours such as spending, eating and hypersexuality.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why losing money often makes a person with gambling disorder gamble more, not less.",
      prompt: "Think about reinforcement and beliefs.",
      keyPoints: ["Variable-ratio reinforcement resists extinction", "Gambler's fallacy: a win is due", "Chasing losses to clear debt", "Gambling relieves low mood briefly (negative reinforcement)"],
      model: "Wins arrive unpredictably, so a run of losses does not extinguish the behaviour. The person believes a win is due and that it will clear the debt, and gambling briefly relieves the distress the debt causes. Harm therefore feeds the behaviour.",
      rule: "Losses feed the cycle.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with Parkinson's disease on a dopamine agonist has started spending hours on betting sites and has remortgaged his house.",
      prompt: "What is the most likely explanation?",
      keyPoints: ["New-onset gambling in later life", "Dopamine agonist exposure", "Impulse control disorder", "Review the medicine with the specialist team"],
      model: "A medicine-induced impulse control disorder. Dopamine agonists can cause pathological gambling, compulsive spending, binge eating and hypersexuality; the dose should be reviewed by the Parkinson's team.",
      answerLabel: "Dopamine agonist impulse control disorder",
      rule: "New gambling on a dopamine agonist: blame the medicine first.",
    },
    q3: {
      kind: "management",
      stem: "A 29-year-old woman has gambling disorder with debts but no suicidal thoughts and no other mental illness. She wants to stop.",
      lead: "Which treatment has the best support as first line?",
      options: [
        { text: "Cognitive behavioural therapy focused on gambling", why: "Correct. It addresses distorted beliefs, triggers and relapse, alongside practical blocks and debt advice." },
        { text: "A selective serotonin reuptake inhibitor", why: "Treats comorbid depression or anxiety, not the gambling itself.", errorType: "application" },
        { text: "A benzodiazepine for cravings", why: "No role, and carries its own dependence risk.", errorType: "knowledge" },
        { text: "Naltrexone from the GP", why: "A specialist option after psychological treatment has not worked.", errorType: "sequencing" },
        { text: "Advice to gamble only at weekends", why: "Controlled gambling is unlikely when control is the function that is impaired.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Psychological treatment comes first; medicines are for comorbidity or specialist use.",
      rule: "CBT first for gambling disorder.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 41-year-old man has spent his savings in casinos over two weeks. He is sleeping three hours a night, talking fast and has plans to open his own casino.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Manic episode", why: "Correct. Gambling confined to a period of elated mood, reduced need for sleep and grandiosity is part of mania." },
        { text: "Gambling disorder", why: "Requires a persistent pattern that is not explained by a manic episode.", errorType: "discrimination" },
        { text: "Antisocial personality disorder", why: "A lifelong pattern, not a two-week change.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Does not cause grandiosity or reduced need for sleep.", errorType: "knowledge" },
        { text: "Normal recreational gambling", why: "The scale and associated symptoms are not normal.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Always check mood state before diagnosing gambling disorder.",
      rule: "Gambling plus elation: think mania.",
    },
    q5: {
      kind: "management",
      stem: "A man with gambling disorder tells you his partner found the loan letters yesterday and that he cannot see a way out.",
      lead: "What is the most important next step?",
      options: [
        { text: "Ask directly about suicidal thoughts and plans", why: "Correct. Discovery and debt are high-risk moments; asking does not increase risk.", },
        { text: "Give a debt advice leaflet and review in a month", why: "Useful, but only after risk has been assessed.", errorType: "sequencing" },
        { text: "Complete the PGSI", why: "Measures severity, not immediate risk.", errorType: "sequencing" },
        { text: "Tell him to explain everything to his employer", why: "Not a clinical priority and may worsen his situation.", errorType: "application" },
        { text: "Avoid the subject of suicide in case it puts the idea in his head", why: "A common misconception; direct questions are safe and necessary.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hopelessness after discovery calls for an immediate risk assessment and safety plan.",
      rule: "Debt plus hopelessness: ask about suicide.",
      safetyCritical: true,
    },
  },
  levels: {
    "Predisposing: young male, family history, impulsivity, adversity, other mental illness": { beginner: "Some people are more vulnerable" },
    "Precipitating: easy access, an early big win, stress, dopaminergic medicines": { beginner: "Easy access, an early win, stress or certain medicines" },
    "Unpredictable wins strongly reinforce play": { beginner: "Random wins are gripping" },
    "Distorted beliefs: a win is due, skill controls chance": { beginner: "Believing a win is due" },
    "Impaired control over starting, stopping and stakes": { beginner: "Cannot stop or set limits" },
    "Preoccupation, craving, rising stakes, secrecy, irritability when cutting down": { beginner: "Thinking about it all the time and hiding it" },
    "Positive screening questionnaire (PGSI)": { beginner: "A questionnaire shows the harm" },
    "Debt, relationship breakdown, job loss, crime": { beginner: "Debt and damaged relationships" },
    "Chasing losses and gambling to escape low mood": { beginner: "Betting more to win it back" },
    "Depression, substance misuse, self-harm and suicide": { beginner: "Low mood and risk of suicide" },
  },
  enquiry: {
    opening: "No drug enters the body, yet gambling disorder is classified alongside the addictions.",
    questions: [
      {
        question: "Can a behaviour be an addiction in the same sense as dependence on alcohol or opioids?",
        status: "emerging",
        answer: {
          beginner: "It looks very like one: craving, loss of control, needing more and relapse. Scientists are still working out whether the brain changes are the same.",
          student: "ICD-11 and the American Diagnostic and Statistical Manual (DSM-5) both group gambling disorder with addictive disorders because of shared features, family overlap with substance use disorders and response to similar psychological treatments. Whether the neuroadaptations match those of substance dependence is less clear.",
          advanced: "Imaging studies report both blunted and exaggerated striatal responses to reward in gambling disorder, depending on the task and the stage of anticipation. Without a pharmacological insult, gambling may be the cleanest model of addiction as learning, but longitudinal data that separate vulnerability from consequence are sparse.",
        },
        discriminate: "Following young people before they ever gamble would show whether reward-circuit differences come first or follow years of play.",
        limits: "Most studies are small, cross-sectional and in men who have sought treatment.",
        claims: ["PSY-GAM-010"],
      },
    ],
  },
  sources: [S.ng248, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-GAM-010", text: "Risk factors for gambling disorder, variable-ratio reinforcement and dopamine signalling, cognitive distortions, diagnostic features in ICD-11, the PGSI and its threshold, dopamine agonist and aripiprazole impulse control disorders, harms including raised suicide risk, and the classification debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-GAM-001", text: "NICE NG248: ask directly about gambling in people with mental health problems (especially suicidal thoughts), on medicines affecting impulse control (dopamine agonists, aripiprazole), with alcohol or drug dependence, homelessness, financial worries, safeguarding concerns or a family history, and in the criminal justice system; consider asking everyone alongside smoking and alcohol questions. Gambling can be a dominant risk factor for suicide even without other risks: ask directly, put a safety plan in place, mobilise support and refer urgently if risk is immediate. Discuss practical self-exclusion (blocking software, marketing blocks, venue self-exclusion, bank gambling blocks, a family member controlling finances) and advice on debt, housing, legal issues and domestic abuse. Consider referral via an NHS triage service (self-referral or the national helpline is also possible) and referral of affected others. Treatment services may use a validated tool such as the Problem Gambling Severity Index; consider motivational interviewing; offer group CBT as soon as possible, or individual CBT if group is unsuitable. Consider naltrexone, started by a specialist, if psychological therapy has not worked or relapses repeat (off-label; check renal and liver function and no opioid use).", source: "nice-ng248", locator: "Recommendations 1.1.2 to 1.1.20 and 1.5.12 to 1.5.19", review: "unreviewed" },
    { id: "PSY-GAM-020", text: "Safeguarding of children and dependants; treating comorbid depression, anxiety and substance use; relapse prevention and peer support groups. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
