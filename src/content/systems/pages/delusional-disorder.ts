import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Delusional disorder. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const delusionalDisorder: TopicPage = {
  slug: "delusional-disorder",
  vignette: {
    text:
      "A 58-year-old man is persuaded by his wife to see his GP. For a year he has been certain that she is having an affair with a neighbour. He checks her phone and clothing, has fitted a tracker to her car and questions her for hours each night. No evidence or reassurance changes his mind. He works as usual, is neatly dressed and speaks coherently. He hears no voices, his mood is not low and he drinks little alcohol.",
    question: "What is unusual about how well he functions, and why is this presentation taken seriously?",
    reveal:
      "Delusional disorder, jealous type. A single fixed false belief has persisted for months without hallucinations, disordered thinking or decline in general functioning, which separates it from schizophrenia. Delusional jealousy carries a recognised risk of violence towards the partner, so the first tasks are a risk assessment and the partner's safety. Organic causes and substances are excluded, and he is referred to mental health services for engagement, an antipsychotic and psychological therapy, with the Mental Health Act considered if risk is high and he refuses.",
  },
  summary: {
    beginner:
      "A person with delusional disorder holds one firm belief that is not true and cannot be shaken by evidence, for example that a partner is unfaithful, that neighbours are plotting, or that their body is infested. Apart from this belief they usually think, talk and manage daily life normally. Treatment is hard because the person does not feel ill, but trust, medicine and talking therapy can help, and safety always comes first.",
    student:
      "Delusional disorder is one delusion, or a set of related delusions, persisting for months (at least three in the International Classification of Diseases) without the other features of schizophrenia: no prominent hallucinations, formal thought disorder or negative symptoms, and functioning is largely preserved outside the delusional theme. Types: persecutory, jealous (Othello syndrome), erotomanic (de Clérambault syndrome), grandiose, somatic (including delusional infestation) and querulant. Onset is usually in middle or later life. Exclude organic causes, substances, mood disorder with psychotic features and schizophrenia. Management: careful engagement, risk assessment (to others as well as to self), an antipsychotic, cognitive behavioural therapy, and the Mental Health Act where risk requires.",
    advanced:
      "The boundary with strongly held overvalued ideas, with obsessional doubt and with culturally sanctioned beliefs is not sharp, and conviction lies on a continuum in the general population. Evidence for treatment is limited to small studies and case series because few patients agree to take part in trials. Cognitive models (jumping to conclusions, externalising attribution) describe group tendencies and do not explain why one theme is chosen or why the rest of reasoning is spared.",
  },
  normal: {
    beginner: "We form beliefs from experience and change them when the evidence changes. Other people's views help to keep our ideas in check.",
    student:
      "Belief formation combines perception, the salience given to events, reasoning about causes and checking with others. Dopamine signals which events matter; the prefrontal cortex evaluates and revises explanations.",
    advanced: "On predictive-processing accounts, beliefs are updated in proportion to prediction error; abnormal weighting of prediction errors could fix a false explanation in place.",
  },
  keyPoints: [
    "A fixed false belief held with conviction, out of keeping with the person's culture, lasting months.",
    "No prominent hallucinations, thought disorder or negative symptoms; functioning otherwise preserved.",
    "Exclude organic disease, substances, mood disorder and schizophrenia.",
    "Assess risk to others: delusional jealousy, erotomania and persecutory beliefs can lead to violence or stalking.",
    "Do not argue with or collude with the delusion; build trust, then offer an antipsychotic and psychological therapy.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Isolation, hearing loss, migration, family history, suspicious personality",
      why: {
        beginner: "People who are cut off from others, hard of hearing or naturally mistrustful are more at risk.",
        student: "Predisposing: social isolation, sensory impairment, older age, migration, a family history of psychosis or paranoid personality traits, and low self-esteem.",
      },
      claims: ["PSY-DEL-010"],
    },
    {
      id: "precipitant",
      kind: "trigger",
      label: "Stressful event or puzzling experience",
      why: "Precipitating: a humiliation, loss, dispute, physical symptom or ambiguous event that demands an explanation.",
      claims: ["PSY-DEL-010"],
    },
    {
      id: "salience",
      kind: "process",
      label: "Ordinary events take on undue personal significance",
      from: [{ id: "predisposing", verb: "primes", type: "causes" }, { id: "precipitant", verb: "sets off", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Small things, a glance or a missed call, start to feel loaded with meaning.",
        student: "The aberrant salience hypothesis: dysregulated dopamine signalling attaches importance to neutral events. Supported mainly by the effect of antipsychotics and by studies in schizophrenia; direct evidence in delusional disorder is sparse.",
      },
      claims: ["PSY-DEL-010"],
    },
    {
      id: "bias",
      kind: "process",
      label: "Reasoning biases: jumping to conclusions, blaming others",
      from: [{ id: "salience", verb: "is explained through", type: "causes" }],
      why: {
        beginner: "The person settles on an explanation quickly and tends to see others as the cause.",
        student: "Deciding on little evidence, an externalising attributional style and difficulty considering alternatives turn a puzzling experience into a threatening explanation.",
      },
      claims: ["PSY-DEL-010"],
    },
    {
      id: "delusion",
      kind: "process",
      label: "A fixed false belief forms",
      from: [{ id: "bias", verb: "crystallises into", type: "causes" }],
      predict: "The belief is now held with certainty. What will the person do with evidence that contradicts it?",
      why: "A delusion: held with conviction despite evidence, not shared by the person's culture, and usually on one plausible-sounding theme.",
      claims: ["PSY-DEL-010"],
    },
    {
      id: "maintain",
      kind: "process",
      label: "Checking, avoidance and selective evidence keep it going",
      from: [{ id: "delusion", verb: "is then kept going by", type: "worsens" }],
      why: {
        beginner: "The person looks only for proof, avoids anything that might disprove the belief, and drifts further from other people.",
        student: "Perpetuating: confirmation bias, safety behaviours, surveillance, withdrawal from people who disagree, and hostile reactions from others that seem to confirm the belief.",
      },
      claims: ["PSY-DEL-010"],
    },
    {
      id: "behaviour",
      kind: "symptom",
      label: "Preoccupation, complaints, accusations, repeated consultations",
      from: [{ id: "maintain", verb: "shows as", type: "causes" }],
      why: "The person rarely complains of mental symptoms. They present through relatives, the police, courts, or to dermatologists, surgeons and other specialists with the consequences of the belief.",
      claims: ["PSY-DEL-010"],
    },
    {
      id: "mse",
      kind: "lab",
      label: "Mental state: single-theme delusion, no hallucinations or thought disorder, no insight; organic screen normal",
      from: [{ id: "delusion", verb: "is found on examination as", type: "reveals" }],
      why: {
        beginner: "On careful questioning there is one unshakeable false belief, with otherwise clear thinking, and tests find no physical cause.",
        student: "Appearance, speech and cognition are normal; affect fits the belief; hallucinations are absent or minor and related to the theme; insight is absent. Bloods, drug screen and, where indicated, brain imaging are normal.",
      },
      claims: ["PSY-DEL-010", "PSY-DEL-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Harm to others, stalking, litigation, self-neglect, depression and suicide",
      from: [{ id: "behaviour", verb: "can escalate to", type: "risk" }, { id: "maintain", verb: "leads to", type: "risk" }],
      why: {
        beginner: "Acting on the belief can put a partner or neighbour in danger, and the strain can make the person low or hopeless.",
        student: "Violence towards a partner in delusional jealousy, stalking in erotomania, pre-emptive attack in persecutory delusions, unnecessary procedures in somatic delusions, and depression with suicide risk.",
      },
      claims: ["PSY-DEL-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Persecutory", "Jealous (Othello syndrome)", "Erotomanic (de Clérambault syndrome)", "Grandiose", "Somatic, including delusional infestation", "Querulant"] },
    { label: "Against schizophrenia", items: ["No prominent hallucinations", "No thought disorder", "No negative symptoms", "Functioning preserved", "Later onset"] },
    { label: "Exclude", items: ["Dementia", "Delirium", "Alcohol and stimulants", "Dopaminergic medicines and corticosteroids", "Depression with psychosis", "Brain lesion"] },
    { label: "Risk", items: ["To partner or named person", "Weapons, threats, stalking", "Children in the home", "Self-harm", "Self-neglect"] },
    { label: "Management", items: ["Engagement", "Antipsychotic", "Cognitive behavioural therapy", "Treat depression", "Mental Health Act"] },
  ],
  presentation: {
    symptoms: [
      { text: "An unshakeable belief on one theme: persecution, infidelity, being loved, illness or infestation", node: "delusion", presents: ["delusions"] },
      { text: "Checking, following, repeated complaints to police, councils or doctors", node: "behaviour", presents: ["behaviour-personality-change"] },
      { text: "Threats or anger towards the person thought responsible", node: "risk", presents: ["thoughts-or-threats-to-harm-others"] },
      { text: "Low mood or hopelessness secondary to the belief", node: "risk", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Well kept, coherent and cognitively intact, but guarded or irritable when the theme is raised", node: "mse" },
      { text: "Skin excoriation or a container of supposed parasites in delusional infestation", node: "behaviour" },
    ],
    labs: [
      { text: "Mental state examination: delusion without hallucinations or thought disorder; insight absent", node: "mse" },
      { text: "Bloods, drug screen and cognitive testing normal", node: "mse" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History with a collateral account, mental state examination and risk assessment",
        shows: {
          beginner: "Relatives often give the clearest account. Careful questions show how fixed the belief is and whether anyone is in danger.",
          student: "Defines the content, conviction, duration and behaviour that follows from the belief; screens for hallucinations, mood disorder and cognitive decline; assesses risk to named people, to children and to self, including access to weapons and previous violence.",
        },
        node: "mse",
        claims: ["PSY-DEL-020"],
      },
      { test: "Physical examination, cognitive screen, hearing and vision check", shows: "Looks for delirium, dementia, neurological signs and sensory impairment.", node: "predisposing", claims: ["PSY-DEL-020"] },
    ],
    confirmatory: [
      { test: "Bloods (full blood count, urea and electrolytes, liver and thyroid function, calcium, glucose, vitamin B12 and folate) and urine drug screen", shows: "Excludes metabolic, endocrine and substance-related causes of psychosis.", node: "mse", claims: ["PSY-DEL-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment; brain imaging if onset is late, cognition is impaired or there are neurological signs", shows: "Confirms a persistent delusion without features of schizophrenia or an organic cause.", node: "delusion", claims: ["PSY-DEL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess risk to others and to self; where a specific person is at risk, act to protect them, follow safeguarding procedures and seek senior advice on sharing information", claims: ["PSY-DEL-020"] },
      { action: "High risk with refusal of assessment or treatment: consider assessment under the Mental Health Act", claims: ["PSY-DEL-020"] },
    ],
    firstLine: [
      { action: "Build a trusting relationship: listen, acknowledge the distress, neither argue with nor agree with the belief, and find shared goals such as better sleep or less stress", claims: ["PSY-DEL-020"] },
      { action: "Refer to secondary care mental health services; offer an antipsychotic, started at a low dose, with monitoring for metabolic and movement side effects", claims: ["PSY-DEL-001", "PSY-DEL-020"] },
    ],
    definitive: [
      { action: "Cognitive behavioural therapy for psychosis, aimed at distress, preoccupation and safety behaviours as much as at conviction", claims: ["PSY-DEL-001", "PSY-DEL-020"] },
      { action: "Treat coexisting depression and anxiety; correct hearing or visual impairment; reduce isolation and alcohol use; support the family", claims: ["PSY-DEL-020"] },
    ],
    escalation: [
      { action: "Poor response or non-adherence: review the diagnosis, consider a different antipsychotic or a long-acting injection under specialist care", claims: ["PSY-DEL-001", "PSY-DEL-020"] },
      { action: "Escalating threats, stalking or violence: urgent multi-agency risk management including the police where necessary", claims: ["PSY-DEL-020"] },
    ],
  },
  reasoning: [
    { answer: "Beliefs are built from experience, weighted by salience, tested by reasoning and corrected by evidence and by other people." },
    { answer: "In a vulnerable person, events acquire undue significance and biased reasoning fixes a false explanation that evidence cannot shift." },
    { answer: "Behaviour organised around the belief: checking, complaints and accusations, with isolation and risk to others or self." },
    { answer: "Middle-aged or older, outwardly well, brought by others or presenting to non-psychiatric services, with one unshakeable theme." },
    { answer: "Schizophrenia, depression or mania with psychotic features, dementia, delirium, substance-induced psychosis, obsessive-compulsive disorder, body dysmorphic disorder, paranoid personality disorder, a true situation." },
    { answer: "Threats towards a named person, access to weapons, stalking, stated intent to act on the belief, children at home, hopelessness or suicidal thoughts." },
    { answer: "Safety first, then engagement, then an antipsychotic and psychological therapy, while treating anything that predisposes or perpetuates." },
    { answer: "Prominent hallucinations or thought disorder point to schizophrenia; cognitive decline or late onset points to an organic cause; high risk with refusal brings in the Mental Health Act." },
  ],
  twist: {
    change: "The same man also hears a voice commenting on his actions throughout the day, believes his thoughts are broadcast, and has stopped working and washing.",
    consequence: "Prominent auditory hallucinations, passivity-type experiences and functional decline are not features of delusional disorder. The diagnosis becomes schizophrenia, with an early intervention in psychosis pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a delusion, once formed, is maintained despite contrary evidence.",
      prompt: "Think about what the person looks for, avoids and how others react.",
      keyPoints: ["Confirmation bias: only supporting evidence is noticed", "Checking and safety behaviours prevent disconfirmation", "Withdrawal from people who disagree", "Others' hostile or evasive reactions seem to confirm the belief"],
      model: "The person attends selectively to events that fit the belief and discounts those that do not. Checking and safety behaviours mean the feared outcome is never tested, isolation removes corrective views, and the irritated or evasive responses of others are taken as further proof. Each loop strengthens conviction.",
      rule: "A delusion collects its own evidence.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old retired teacher has believed for eight months that her upstairs neighbours pump gas into her flat. She has written to the council many times. She is otherwise well, with clear thinking, no hallucinations and normal cognition and blood tests.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Single persistent persecutory delusion", "Duration of months", "No hallucinations or thought disorder", "Functioning and cognition preserved; organic causes excluded"],
      model: "Delusional disorder, persecutory type: a persistent single-theme delusion with otherwise preserved mental state and function, after exclusion of organic causes.",
      answerLabel: "Delusional disorder, persecutory type",
      rule: "One fixed belief, everything else intact.",
    },
    q3: {
      kind: "management",
      stem: "A man is convinced his wife is unfaithful, despite no evidence. He follows her, searches her belongings and last week told her she would regret it. She is frightened.",
      lead: "What is the priority?",
      options: [
        { text: "Assess the risk to his wife and take steps to protect her", why: "Correct. Delusional jealousy carries a recognised risk of violence to the partner." },
        { text: "Arrange couple counselling", why: "Does not address a delusion and may increase risk.", errorType: "application" },
        { text: "Reassure him that his wife is faithful", why: "Reassurance does not shift a delusion.", errorType: "mechanism" },
        { text: "Prescribe a hypnotic and review in a month", why: "Ignores an immediate threat.", errorType: "sequencing" },
        { text: "Advise his wife to prove where she has been each day", why: "Feeds the checking and does not reduce risk.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Risk assessment and the partner's safety come before treatment of the belief.",
      rule: "Delusional jealousy: protect the partner first.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 45-year-old woman is certain that a well-known television presenter is in love with her and sends her coded messages during broadcasts. She has written to him many times. Her mental state is otherwise normal.",
      lead: "What is this type of delusion called?",
      options: [
        { text: "Erotomanic", why: "Correct. The belief that another person, often of higher status, is in love with the patient." },
        { text: "Grandiose", why: "A belief in special powers, wealth or identity.", errorType: "discrimination" },
        { text: "Jealous", why: "A belief that a partner is unfaithful.", errorType: "discrimination" },
        { text: "Nihilistic", why: "A belief that oneself or part of the body is dead or does not exist, typical of severe depression.", errorType: "discrimination" },
        { text: "Persecutory", why: "A belief of being harmed or conspired against.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Erotomania (de Clérambault syndrome) may lead to stalking and needs a risk assessment.",
      rule: "Loved from afar by someone important: erotomania.",
    },
    q5: {
      kind: "investigation",
      stem: "A 76-year-old man with no psychiatric history has become convinced over three months that carers are stealing from him. His daughter says he now repeats questions and got lost driving home.",
      lead: "Which assessment is most important next?",
      options: [
        { text: "Cognitive assessment and investigation for dementia", why: "Correct. New delusions with memory and navigation problems in later life suggest an organic cause." },
        { text: "Start an antipsychotic and review in six weeks", why: "Treats a symptom before finding the cause, and antipsychotics carry extra risk in dementia.", errorType: "sequencing" },
        { text: "Refer for cognitive behavioural therapy for psychosis", why: "Premature before excluding dementia.", errorType: "sequencing" },
        { text: "Report the carers to the police", why: "Safeguarding should be considered, but the history points to cognitive decline.", errorType: "reading" },
        { text: "No action: suspiciousness is normal in older age", why: "New delusions are never normal ageing.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Late-onset delusions demand a search for dementia, delirium and sensory impairment.",
      rule: "Late first psychosis: look for an organic cause.",
    },
  },
  levels: {
    "Isolation, hearing loss, migration, family history, suspicious personality": { beginner: "Being cut off, hard of hearing or mistrustful" },
    "Stressful event or puzzling experience": { beginner: "A stressful or puzzling event" },
    "Ordinary events take on undue personal significance": { beginner: "Small things start to feel meaningful" },
    "Reasoning biases: jumping to conclusions, blaming others": { beginner: "Quick conclusions that blame others" },
    "A fixed false belief forms": { beginner: "An unshakeable false belief forms" },
    "Checking, avoidance and selective evidence keep it going": { beginner: "Checking and one-sided proof keep it going" },
    "Preoccupation, complaints, accusations, repeated consultations": { beginner: "Life starts to revolve around the belief" },
    "Mental state: single-theme delusion, no hallucinations or thought disorder, no insight; organic screen normal": { beginner: "One false belief, otherwise clear thinking, normal tests" },
    "Harm to others, stalking, litigation, self-neglect, depression and suicide": { beginner: "Danger to others or to the person" },
  },
  enquiry: {
    opening: "A person can reason soundly about everything in life except one belief.",
    questions: [
      {
        question: "Why does reasoning fail on a single theme while remaining intact elsewhere?",
        status: "unknown",
        answer: {
          beginner: "It is not known. One idea is that an unusual experience needs explaining, and a second fault stops the person from rejecting an unlikely explanation, but only for that experience.",
          student: "Two-factor accounts propose an abnormal experience or salience signal that supplies the content, plus a failure of belief evaluation that lets an implausible explanation stand. Why the evaluation failure should be confined to one theme is unexplained.",
          advanced: "Alternatives include motivated reasoning that protects self-esteem, and prediction-error models in which one prior becomes so precise that evidence cannot revise it. These accounts make overlapping predictions and have mostly been tested in schizophrenia or in neurological delusions rather than in delusional disorder.",
        },
        discriminate: "Testing whether reasoning biases in people with delusional disorder appear only with material related to the delusional theme, or also with neutral material, would separate a local from a general failure.",
        limits: "The condition is uncommon and people who have it seldom volunteer for research, so samples are small.",
        claims: ["PSY-DEL-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-DEL-010", text: "Definition and types of delusional disorder and its duration criterion, distinction from schizophrenia, predisposing, precipitating and perpetuating factors, aberrant salience and reasoning-bias models, mental state findings, organic and other differential diagnoses, and risks including violence in delusional jealousy and stalking in erotomania. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-DEL-001", text: "NICE CG178 (adults with onset before 60; psychosis here includes schizophrenia, schizoaffective, schizophreniform and delusional disorder): early intervention in psychosis services for anyone with a first episode, assessed without delay, with crisis resolution and home treatment if urgent help is needed; first episode: offer an oral antipsychotic chosen jointly, with individual CBT and family intervention; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement assessment, with an ECG if the product requires it, there is cardiovascular risk or history, or on admission; secondary care monitors physical health for at least 12 months, then primary care at least annually; help to stop smoking; rapid tranquillisation follows the violence and aggression guideline; clozapine after adequate trials of at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.2.3, 1.3.1.1-1.3.1.4, 1.3.3.5, 1.3.4.1-1.3.7.2, 1.4.1.1, 1.4.5.1-1.4.6.5, 1.5.1.1, 1.5.3.2, 1.5.7.2 and Context", review: "unreviewed" },
    { id: "PSY-DEL-020", text: "Collateral history, cognitive screen, hearing and vision checks, blood tests and brain imaging for late onset, risk to named people and safeguarding, engagement without confronting the belief, coexisting depression and anxiety, and multi-agency risk management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
