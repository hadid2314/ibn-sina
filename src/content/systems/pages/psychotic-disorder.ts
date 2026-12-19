import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Psychotic disorder: the approach to a first episode of psychosis and its causes. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 * Schizophrenia, schizoaffective disorder and postpartum psychosis have their own pages.
 */
export const psychoticDisorder: TopicPage = {
  slug: "psychotic-disorder",
  vignette: {
    text:
      "A 20-year-old student is brought by his flatmates. Over three weeks he has stopped going to lectures, covered his windows and unplugged his router because he believes a neighbour is monitoring him through it. He hears the neighbour commenting on what he does. He has smoked cannabis most days for two years and slept little during recent exams. He is alert and orientated, and physical examination is normal.",
    question: "What kind of problem is this, and what has to be worked out before it is given a name?",
    reveal:
      "A first episode of psychosis: delusions and hallucinations with loss of insight. Psychosis is a syndrome, not a diagnosis. The cause may be a primary psychotic disorder, a mood disorder, substances or a physical illness, and time and assessment are needed to tell them apart. He needs a risk assessment, a screen for organic and drug causes, and urgent referral to an early intervention in psychosis service.",
  },
  summary: {
    beginner:
      "Psychosis means losing touch with reality: believing things that are not true (delusions), hearing or seeing things that are not there (hallucinations), or thinking and speaking in a muddled way. It can be caused by mental illnesses such as schizophrenia, by severe mood problems, by drugs or by physical illness. Getting specialist help early improves recovery.",
    student:
      "Psychosis is a syndrome of delusions, hallucinations and formal thought disorder with impaired insight. Causes: primary psychotic disorders (schizophrenia, schizoaffective disorder, delusional disorder, acute and transient psychotic disorder), mood disorders with psychotic features, substance-induced psychosis, and organic causes (delirium, epilepsy, encephalitis, endocrine and metabolic disease, medicines such as corticosteroids and dopamine agonists, dementia). Assess risk to self and others, take a collateral history, examine physically and screen with bloods and a urine drug test. Refer a first episode urgently to early intervention in psychosis (EIP) services. Treatment is an oral antipsychotic with cognitive behavioural therapy for psychosis (CBTp) and family intervention, plus baseline and ongoing physical health monitoring.",
    advanced:
      "The dopamine model describes a final common pathway (excess presynaptic striatal dopamine giving abnormal salience to neutral events) rather than a cause, and it accounts poorly for negative and cognitive symptoms. Diagnostic categories are unstable in the first years: a substantial minority of people given a substance-induced or brief psychotic diagnosis are later rediagnosed with schizophrenia or bipolar disorder, which is why early services treat the syndrome and follow the course.",
  },
  normal: {
    beginner: "The brain constantly decides which sights, sounds and thoughts matter and checks beliefs against evidence. Normally we can tell our own thoughts from outside voices.",
    student: "Dopamine signalling in the mesolimbic pathway marks events as significant (salience); frontal and temporal networks test beliefs against reality and tag inner speech as self-generated.",
    advanced: "Glutamatergic (NMDA receptor) and GABAergic interneuron function shape dopamine release, which is why NMDA antagonists and anti-NMDA receptor antibodies can produce psychosis.",
  },
  keyPoints: [
    "Psychosis is a syndrome: delusions, hallucinations, thought disorder, loss of insight.",
    "Always consider organic and substance causes, especially with visual hallucinations, confusion or late onset.",
    "Assess risk to self, to others and from self-neglect at first contact.",
    "First episode: urgent referral to early intervention in psychosis services.",
    "Antipsychotic plus psychological and family intervention, with physical health monitoring.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history, early adversity, neurodevelopment",
      why: { beginner: "Some people carry a higher risk from their genes, problems around birth or a difficult childhood.", student: "Genetic liability, obstetric complications, childhood trauma, urban upbringing and migration raise risk; they act long before the first episode." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: cannabis and stimulants, stress, sleep loss, illness",
      why: { beginner: "Drugs such as strong cannabis, big life stresses, lack of sleep or a physical illness can bring an episode on.", student: "Cannabis (especially high potency and early use), stimulants, life events, sleep deprivation, childbirth, and medical causes such as encephalitis, epilepsy, steroids or delirium." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "dopamine",
      kind: "process",
      label: "Excess striatal dopamine gives ordinary events false significance",
      from: [{ id: "predisposing", verb: "sensitises", type: "risk" }, { id: "precipitating", verb: "triggers", type: "causes" }],
      predict: "If neutral events suddenly feel personally significant, what will the mind do to explain them?",
      why: { beginner: "A brain chemical that flags things as important fires at the wrong times, so chance events feel loaded with meaning.", student: "Increased presynaptic dopamine synthesis and release in the striatum attaches aberrant salience to neutral stimuli and inner experiences. Antipsychotics act by blocking D2 receptors." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "appraisal",
      kind: "process",
      label: "Threat-based explanations and reasoning biases",
      from: [{ id: "dopamine", verb: "demands an explanation, shaped by", type: "causes" }],
      uncertain: true,
      why: { beginner: "The person tries to make sense of these strange experiences and may settle on a frightening explanation, such as being watched.", student: "Cognitive models propose that anomalous experiences are interpreted through earlier beliefs about threat, with jumping to conclusions and difficulty considering alternatives. The strength of these links varies between people." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "positive",
      kind: "symptom",
      label: "Delusions, hallucinations and disorganised thinking",
      from: [{ id: "dopamine", verb: "produces", type: "causes" }, { id: "appraisal", verb: "fixes the content of", type: "causes" }],
      why: { beginner: "False beliefs that cannot be shaken, voices that others cannot hear, and speech that is hard to follow.", student: "Delusions (fixed, false, out of keeping with culture), hallucinations (most often auditory in primary psychosis) and formal thought disorder. Visual hallucinations suggest an organic or drug cause." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Mental state: guarded, distracted, impaired insight",
      from: [{ id: "positive", verb: "are observed as", type: "reveals" }],
      why: { beginner: "The person may seem wary, appear to listen to something, and not accept that they are unwell.", student: "Appearance and behaviour (self-neglect, responding to unseen stimuli), speech, mood, thought form and content, perception, cognition and insight. Clear consciousness and orientation separate primary psychosis from delirium." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Urine drug screen and organic screen",
      from: [{ id: "precipitating", verb: "are looked for with", type: "reveals" }],
      why: { beginner: "Blood and urine tests look for drugs or a physical illness that could explain the symptoms.", student: "A positive drug screen supports but does not prove a substance-induced psychosis; bloods and selective imaging look for metabolic, endocrine, infective and structural causes." },
      claims: ["PSY-PSD-020"],
    },
    {
      id: "perpetuating",
      kind: "process",
      label: "Perpetuating: untreated illness, ongoing drug use, isolation, poor adherence",
      from: [{ id: "positive", verb: "lead to withdrawal and", type: "causes" }],
      why: { beginner: "Hiding away, carrying on with drugs and not getting or taking treatment keep the illness going.", student: "A long duration of untreated psychosis, continued substance use, social isolation, critical or over-involved family environments and stopping medicine predict poorer outcome and relapse." },
      claims: ["PSY-PSD-010"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Suicide, self-neglect, harm to others, loss of education and work",
      from: [{ id: "positive", verb: "with loss of insight risk", type: "risk" }, { id: "perpetuating", verb: "increases", type: "worsens" }],
      why: { beginner: "People in a first episode are at higher risk of harming themselves, neglecting themselves and losing their place in study or work.", student: "Suicide risk is highest early in the illness. Risk to others is uncommon but rises with persecutory delusions, command hallucinations and substance use. Functional decline can outlast the symptoms." },
      claims: ["PSY-PSD-010"],
    },
  ],
  mindMap: [
    { label: "Primary psychosis", items: ["Schizophrenia", "Schizoaffective disorder", "Delusional disorder", "Acute and transient psychotic disorder"] },
    { label: "Mood disorders", items: ["Mania with psychosis", "Psychotic depression", "Postpartum psychosis"] },
    { label: "Substances and medicines", items: ["Cannabis", "Stimulants", "Alcohol withdrawal", "Corticosteroids", "Dopamine agonists"] },
    { label: "Organic", items: ["Delirium", "Temporal lobe epilepsy", "Encephalitis", "Thyroid and adrenal disease", "Dementia", "Brain tumour"] },
    { label: "Treatment", items: ["Early intervention service", "Antipsychotic", "CBT for psychosis", "Family intervention", "Physical health monitoring"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fixed false beliefs, often persecutory", node: "positive", presents: ["delusions"] },
      { text: "Voices commenting or talking about the person", node: "positive", presents: ["hallucinations"] },
      { text: "Muddled speech that is hard to follow", node: "positive", presents: ["thought-disorder"] },
      { text: "Withdrawal, falling behind at study or work, change noticed by others", node: "perpetuating", presents: ["behaviour-personality-change"] },
      { text: "Regular cannabis or stimulant use", node: "precipitating", presents: ["substance-misuse"] },
    ],
    signs: [
      { text: "Guarded, distracted, responding to unseen stimuli; clear consciousness", node: "mse" },
      { text: "Impaired insight and capacity for some decisions", node: "mse", presents: ["mental-capacity-concerns"] },
      { text: "Self-neglect", node: "risk", presents: ["self-neglect"] },
      { text: "Agitation or expressed intent to harm", node: "risk", presents: ["agitation", "thoughts-or-threats-to-harm-others"] },
    ],
    labs: [
      { text: "Urine drug screen may be positive", node: "screen" },
      { text: "Bloods usually normal in primary psychosis", node: "screen" },
    ],
  },
  investigations: {
    initial: [
      { test: "Full psychiatric history, collateral history, mental state examination and risk assessment", shows: { beginner: "Shows what the person is experiencing, how long for, and whether anyone is at risk.", student: "Defines the symptoms, their duration, mood symptoms, substance use, family history and risk to self and others. The diagnosis of psychosis is clinical." }, node: "mse", claims: ["PSY-PSD-020"] },
      { test: "Physical and neurological examination with observations", shows: "Fever, clouded consciousness, focal signs or abnormal movements point to an organic cause.", node: "screen", claims: ["PSY-PSD-020"] },
    ],
    confirmatory: [
      { test: "Urine drug screen; bloods (full blood count, urea and electrolytes, liver and thyroid function, glucose or HbA1c, calcium, lipids, prolactin)", shows: "Screens for substances and medical causes and gives a baseline before an antipsychotic.", node: "screen", claims: ["PSY-PSD-020"] },
      { test: "Weight, waist, pulse, blood pressure and ECG before treatment", shows: "Baseline cardiometabolic measures, because antipsychotics can cause weight gain, diabetes, dyslipidaemia and QT prolongation.", node: "screen", claims: ["PSY-PSD-001"] },
    ],
    definitive: [
      { test: "Brain imaging, EEG, lumbar puncture or antibody tests when the picture is atypical", shows: "Considered with neurological signs, seizures, confusion, very rapid onset or late age of onset, to exclude structural, epileptic or autoimmune causes.", node: "screen", claims: ["PSY-PSD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and manage risk; if there is serious risk and the person will not accept help, arrange a Mental Health Act assessment; use de-escalation before any medicine for acute disturbance", claims: ["PSY-PSD-001", "PSY-PSD-020"] },
      { action: "Treat any organic or substance cause found", claims: ["PSY-PSD-020"] },
    ],
    firstLine: [
      { action: "Refer a first episode to an early intervention in psychosis service, which should assess without delay (crisis team if urgent help is needed)", claims: ["PSY-PSD-001"] },
      { action: "Oral antipsychotic chosen with the person after discussing side effects, together with CBT for psychosis and family intervention", detail: "Side effects to discuss: metabolic (weight gain, diabetes), extrapyramidal, raised prolactin, sedation and cardiac (QT prolongation).", claims: ["PSY-PSD-001"] },
    ],
    definitive: [
      { action: "Continue treatment after recovery to prevent relapse, with regular physical health checks, help to stop cannabis and other drugs, and support with education, work and housing", claims: ["PSY-PSD-001", "PSY-PSD-020"] },
    ],
    escalation: [
      { action: "Poor response: check the diagnosis, adherence and substance use, try a different antipsychotic, then consider clozapine if two have failed; consider a long-acting injectable when adherence is the problem", claims: ["PSY-PSD-001", "PSY-PSD-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain flags what matters and checks beliefs against reality." },
    { answer: "Dysregulated dopamine gives ordinary events false significance, in a brain made vulnerable by genes, development and triggers such as cannabis." },
    { answer: "The person builds fixed explanations and hears voices, loses insight, withdraws and is at risk." },
    { answer: "Delusions, hallucinations and disordered thinking in clear consciousness, often after a period of gradual withdrawal." },
    { answer: "Schizophrenia, mood disorder with psychosis, substance-induced psychosis, delirium and other organic causes, delusional disorder." },
    { answer: "Suicidal ideas, command hallucinations, threats to others, severe self-neglect, or confusion and physical signs that suggest an organic cause." },
    { answer: "Make safe, exclude physical and drug causes, refer early, treat with an antipsychotic plus psychological and family work, and monitor physical health." },
    { answer: "Symptoms that clear quickly once a drug is stopped, prominent mood symptoms, or an organic finding each change the diagnosis and the treatment." },
  ],
  twist: {
    change: "The patient is instead a 74-year-old woman on a medical ward who has seen children in the room for two days, is disorientated and is worse at night.",
    consequence: "Acute onset, visual hallucinations, disorientation and fluctuation in an older person indicate delirium: look for and treat the medical cause, and do not label it a primary psychotic disorder.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how excess dopamine activity could lead to a persecutory delusion.",
      prompt: "Link salience, the search for an explanation and the final belief.",
      keyPoints: ["Dopamine marks events as significant", "Excess release gives neutral events false salience", "The person seeks an explanation", "Earlier beliefs and reasoning biases shape a threat-based belief"],
      model: "Dopamine normally signals that something matters. When striatal dopamine release is excessive, neutral events feel personally significant. The person searches for an explanation, and earlier experiences of threat together with a tendency to jump to conclusions lead to a fixed belief of being watched or targeted. Blocking D2 receptors dampens the false salience.",
      rule: "False salience, then explanation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 23-year-old becomes paranoid and hears voices over a weekend of heavy stimulant use. Three days after stopping he is back to normal, with full insight.",
      prompt: "What is the most likely diagnosis and what follow-up matters?",
      keyPoints: ["Onset during intoxication", "Resolves within days of stopping", "Substance-induced psychosis", "Advise on drug use and review, as some later develop a primary disorder"],
      model: "Substance-induced psychosis. The symptoms began with drug use and cleared quickly once it stopped. He needs advice and support to stop, and review, because a proportion of such episodes are later followed by a primary psychotic disorder.",
      answerLabel: "Substance-induced psychosis",
      rule: "Clears quickly off the drug: substance-induced.",
    },
    q3: {
      kind: "management",
      stem: "A GP sees a 19-year-old with a month of persecutory delusions and voices. He is not suicidal, is eating and drinking and agrees to be seen by services.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to an early intervention in psychosis service", why: "Correct. A first episode needs prompt specialist assessment and treatment." },
        { text: "Start an antidepressant and review in six weeks", why: "Does not treat psychosis and delays specialist care.", errorType: "mechanism" },
        { text: "Routine counselling referral", why: "Not sufficient or prompt enough for psychosis.", errorType: "threshold" },
        { text: "Advise him to stop cannabis and return if no better in three months", why: "Lengthens untreated psychosis, which worsens outcome.", errorType: "sequencing" },
        { text: "Detain under the Mental Health Act", why: "Not indicated when he accepts help and the risk is low.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Shortening the duration of untreated psychosis improves outcome; early intervention teams provide medicine, psychological and family work.",
      rule: "First episode: early intervention, urgently.",
    },
    q4: {
      kind: "investigation",
      stem: "Before starting an antipsychotic in a young adult with a first episode of psychosis, which set of baseline measures is most important?",
      lead: "Choose one.",
      options: [
        { text: "Weight, blood pressure, glucose or HbA1c, lipids, prolactin and an ECG", why: "Correct. Antipsychotics have metabolic, endocrine and cardiac effects." },
        { text: "Serum lithium level", why: "Relevant to lithium, not to antipsychotics.", errorType: "knowledge" },
        { text: "Chest radiograph", why: "No routine role.", errorType: "guessing" },
        { text: "Bone density scan", why: "Not a baseline test.", errorType: "application" },
        { text: "Urinary catecholamines", why: "No routine role.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Cardiometabolic disease is the main cause of early death in people with psychosis, so baseline and repeat monitoring are part of treatment.",
      rule: "Measure before you medicate.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most strongly suggests an organic cause of psychosis rather than a primary psychotic disorder?",
      lead: "Choose one.",
      options: [
        { text: "Visual hallucinations with fluctuating consciousness", why: "Correct. Typical of delirium and other organic states." },
        { text: "Voices discussing the person in the third person", why: "Characteristic of schizophrenia.", errorType: "discrimination" },
        { text: "Persecutory delusions", why: "Common in primary psychosis.", errorType: "discrimination" },
        { text: "Onset in the early twenties", why: "The typical age for a primary psychotic disorder.", errorType: "threshold" },
        { text: "A family history of schizophrenia", why: "Supports a primary disorder.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Clouded or fluctuating consciousness, visual hallucinations, neurological signs and late onset point to an organic cause.",
      rule: "Visual and confused: think organic.",
    },
  },
  levels: {
    "Predisposing: family history, early adversity, neurodevelopment": { beginner: "A higher starting risk" },
    "Precipitating: cannabis and stimulants, stress, sleep loss, illness": { beginner: "Drugs, stress or illness set it off" },
    "Excess striatal dopamine gives ordinary events false significance": { beginner: "Ordinary things feel loaded with meaning" },
    "Threat-based explanations and reasoning biases": { beginner: "A frightening explanation takes hold" },
    "Delusions, hallucinations and disorganised thinking": { beginner: "False beliefs, voices, muddled thinking" },
    "Mental state: guarded, distracted, impaired insight": { beginner: "Wary and unaware of being unwell" },
    "Urine drug screen and organic screen": { beginner: "Tests for drugs and physical illness" },
    "Perpetuating: untreated illness, ongoing drug use, isolation, poor adherence": { beginner: "Things that keep it going" },
    "Suicide, self-neglect, harm to others, loss of education and work": { beginner: "Risks to safety and to daily life" },
  },
  enquiry: {
    opening: "Two people can have the same first episode, and three years later one has schizophrenia and the other has been well since stopping cannabis.",
    questions: [
      {
        question: "Does cannabis cause psychotic illness, or do people who are becoming unwell use more cannabis?",
        status: "debated",
        answer: {
          beginner: "Heavy use of strong cannabis, especially from the early teens, is linked with a higher chance of psychosis. Most users never develop it, so cannabis seems to add to an existing risk.",
          student: "Cohort studies show a dose-related association, stronger with high-potency products and early use, and cannabis use after a first episode is linked with relapse. Shared genetic liability and use as self-medication explain part of the association, so the size of the causal effect is debated.",
          advanced: "Evidence compatible with causation includes temporal order, dose-response and experimental induction of transient psychotic symptoms by THC. Against a simple causal account are genetic overlap between liability to schizophrenia and to cannabis use, and uncertain population trends. A component-cause model fits best.",
        },
        discriminate: "Do people who stop cannabis after a first episode relapse less than matched people who continue, when adherence to medicine is the same?",
        limits: "Randomised exposure is impossible, measures of dose and potency are crude and confounding cannot be fully removed.",
        claims: ["PSY-PSD-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PSD-010", text: "Definition of psychosis, its primary, affective, substance-induced and organic causes, risk factors, the dopamine and aberrant salience model, cognitive models of delusion formation, mental state findings, features that suggest an organic cause, factors that maintain illness, and the association between cannabis and psychosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PSD-001", text: "NICE CG178 (adults with onset before 60; psychosis here includes schizophrenia, schizoaffective, schizophreniform and delusional disorder): early intervention in psychosis services for anyone with a first episode, assessed without delay, with crisis resolution and home treatment if urgent help is needed; first episode: offer an oral antipsychotic chosen jointly, with individual CBT and family intervention; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement assessment, with an ECG if the product requires it, there is cardiovascular risk or history, or on admission; secondary care monitors physical health for at least 12 months, then primary care at least annually; help to stop smoking; rapid tranquillisation follows the violence and aggression guideline; clozapine after adequate trials of at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.2.3, 1.3.1.1-1.3.1.4, 1.3.3.5, 1.3.4.1-1.3.7.2, 1.4.1.1, 1.4.5.1-1.4.6.5, 1.5.1.1, 1.5.3.2, 1.5.7.2 and Context", review: "unreviewed" },
    { id: "PSY-PSD-020", text: "Psychiatric and collateral history, physical and neurological examination, urine drug screen and bloods, brain imaging, EEG, lumbar puncture or antibody tests for atypical presentations, Mental Health Act use and treating organic or substance causes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
