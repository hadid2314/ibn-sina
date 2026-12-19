import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Schizoaffective disorder. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 */
export const schizoaffectiveDisorder: TopicPage = {
  slug: "schizoaffective-disorder",
  vignette: {
    text:
      "A 34-year-old woman is admitted after a fortnight of sleeping two hours a night, spending freely and talking so fast that she is hard to interrupt. She believes a transmitter in her flat inserts thoughts into her head and hears two voices discussing her. Her sister says that the voices and the belief about the transmitter were present for weeks before her mood rose, and persisted for a month after her last high settled. She has had two similar admissions and one episode of severe depression with the same voices.",
    question: "Why does neither bipolar disorder nor schizophrenia describe this illness fully?",
    reveal:
      "Schizoaffective disorder, manic type. Symptoms characteristic of schizophrenia and a full mood episode are both prominent in the same episode of illness, and the psychotic symptoms have also been present when her mood was normal. In bipolar disorder psychosis is confined to mood episodes; in schizophrenia mood symptoms are brief or minor. Treatment combines an antipsychotic with a mood stabiliser.",
  },
  summary: {
    beginner:
      "Schizoaffective disorder has features of two illnesses at once. The person has symptoms seen in schizophrenia, such as voices and false beliefs, together with marked episodes of very high or very low mood. Treatment usually combines medicine for psychosis with medicine for mood, plus talking therapy and support.",
    student:
      "Schizoaffective disorder is diagnosed when symptoms that meet the requirements for schizophrenia and for a mood episode (manic, depressive or mixed) are both prominent within the same episode of illness, at the same time or within a few days of each other, and are not due to substances or organic disease. Some classifications also require a period of psychosis without mood symptoms. Subtypes are manic (bipolar) and depressive. Differentials are schizophrenia with depressive symptoms, bipolar disorder or depression with psychotic features, and substance-induced or organic states. Treat with an antipsychotic, adding a mood stabiliser for the manic type or an antidepressant for the depressive type, with psychological and family interventions; clozapine is used in treatment resistance. Outcome is in general intermediate between schizophrenia and bipolar disorder.",
    advanced:
      "The diagnosis has low reliability between clinicians and is often revised over time, usually to schizophrenia or bipolar disorder. Genetic studies show substantial overlap between the risks for schizophrenia and bipolar disorder, which supports a continuum of psychotic and affective illness rather than a sharp boundary; schizoaffective disorder may be the middle of that continuum and not a separate disease.",
  },
  normal: {
    beginner: "Mood normally rises and falls within limits and stays connected to what is happening. The brain separately keeps track of what is real and which thoughts are its own.",
    student: "Mood regulation depends on limbic and prefrontal circuits and monoamine signalling; reality testing depends on dopamine-mediated salience and frontotemporal networks. The two systems interact but can be disturbed separately.",
    advanced: "Circadian rhythm and sleep stabilise mood; dopamine release is increased in both mania and acute psychosis, a shared mechanism that may explain the overlap.",
  },
  keyPoints: [
    "Schizophrenia-type symptoms and a full mood episode, both prominent in the same episode.",
    "Psychosis only during mood episodes suggests bipolar disorder or psychotic depression instead.",
    "Brief or minor mood symptoms in a chronic psychosis suggest schizophrenia instead.",
    "Antipsychotic plus a mood stabiliser (manic type) or antidepressant (depressive type).",
    "Suicide risk is raised: assess it in every episode.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history of schizophrenia or bipolar disorder, adversity",
      why: { beginner: "The illness is more likely when psychotic or mood illness runs in the family, or after a hard childhood.", student: "Relatives have raised rates of schizophrenia, bipolar disorder and schizoaffective disorder; inherited risk for psychotic and mood disorders overlaps. Childhood adversity adds risk." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: stress, sleep loss, substances, stopping medicine",
      why: { beginner: "Episodes often follow stress, nights without sleep, drug or alcohol use, or stopping treatment.", student: "Life events, sleep deprivation, cannabis, stimulants and alcohol, childbirth, and non-adherence commonly precede episodes. An antidepressant given alone can provoke mania in the bipolar type." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "dopamine",
      kind: "process",
      label: "Dysregulated dopamine signalling",
      from: [{ id: "predisposing", verb: "sensitises", type: "risk" }, { id: "precipitating", verb: "triggers", type: "causes" }],
      why: { beginner: "A brain chemical that marks things as important becomes overactive, so that thoughts and events feel strange or loaded with meaning.", student: "Excess striatal dopamine underlies positive psychotic symptoms, as in schizophrenia, and dopamine activity is also raised in mania." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "mooddys",
      kind: "process",
      label: "Dysregulated mood and circadian systems",
      from: [{ id: "predisposing", verb: "sensitises", type: "risk" }, { id: "precipitating", verb: "destabilises", type: "causes" }],
      uncertain: true,
      why: { beginner: "The systems that keep mood and sleep steady also become unstable. Why both go wrong together is not well understood.", student: "Monoamine, stress-axis and circadian disturbance are proposed for the mood component. Whether this is a second process or one shared disturbance expressed in two ways is unresolved." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "psychotic",
      kind: "symptom",
      label: "Schizophrenia-type symptoms, also present outside mood episodes",
      from: [{ id: "dopamine", verb: "produces", type: "causes" }],
      predict: "If the voices disappeared every time her mood returned to normal, which diagnosis would fit better?",
      why: { beginner: "Voices, false beliefs and a sense that thoughts are interfered with. They are not just a reflection of the high or low mood.", student: "Delusions, hallucinations, thought interference, passivity and thought disorder; their presence when mood is normal, or content unrelated to mood, separates the condition from a mood disorder with psychotic features." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "affective",
      kind: "symptom",
      label: "Full manic, depressive or mixed episode",
      from: [{ id: "mooddys", verb: "produces", type: "causes" }],
      why: { beginner: "Clear spells of being very high and overactive, or deeply low, that last for days to weeks.", student: "Mania (elation or irritability, reduced need for sleep, pressured speech, grandiosity, disinhibition) or depression (low mood, anhedonia, biological symptoms, hopelessness), meeting full criteria and not just brief reactions." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "timeline",
      kind: "lab",
      label: "Symptom timeline and mood charting; normal drug and organic screen",
      from: [{ id: "psychotic", verb: "and mood symptoms are mapped by", type: "reveals" }, { id: "affective", verb: "is mapped by", type: "reveals" }],
      why: { beginner: "The diagnosis rests on a careful timeline of when the voices and the mood changes happened. Tests are done to rule out drugs and physical illness.", student: "A longitudinal history from records and relatives, sometimes with mood charts and rating scales, establishes the overlap. Drug screen and bloods exclude substance and organic causes and give a baseline for treatment." },
      claims: ["PSY-SZA-020"],
    },
    {
      id: "perpetuating",
      kind: "process",
      label: "Perpetuating: non-adherence, substance use, sleep disruption, isolation",
      from: [{ id: "psychotic", verb: "with loss of insight lead to", type: "causes" }, { id: "affective", verb: "disrupts sleep and routine, adding", type: "causes" }],
      why: { beginner: "Stopping medicine, using drugs or alcohol, poor sleep and losing contact with people keep episodes coming back.", student: "Poor insight and adverse effects reduce adherence; substance use, irregular sleep and social isolation raise relapse risk and are targets for psychological work." },
      claims: ["PSY-SZA-010"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Suicide, risky behaviour when manic, relapse and disability",
      from: [{ id: "affective", verb: "carries a risk of", type: "risk" }, { id: "perpetuating", verb: "increases", type: "worsens" }],
      why: { beginner: "Low phases bring a risk of suicide, high phases bring reckless decisions, and repeated episodes make work and relationships hard.", student: "Suicide risk is raised, particularly in depressive and mixed states. Mania brings financial, sexual and driving risks. Cardiometabolic disease from medicine and lifestyle adds to long-term harm." },
      claims: ["PSY-SZA-010"],
    },
  ],
  mindMap: [
    { label: "Psychotic features", items: ["Delusions", "Hallucinations", "Thought interference", "Passivity", "Thought disorder"] },
    { label: "Mood features", items: ["Mania", "Depression", "Mixed state"] },
    { label: "Tell apart", items: ["Schizophrenia", "Bipolar disorder with psychosis", "Psychotic depression", "Substance-induced psychosis", "Organic psychosis"] },
    { label: "Treatment", items: ["Antipsychotic", "Lithium", "Antidepressant with care", "CBT and family intervention", "Clozapine", "Electroconvulsive therapy"] },
    { label: "Monitoring", items: ["Weight and waist", "HbA1c and lipids", "Prolactin", "ECG", "Lithium level, renal and thyroid function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Voices and delusions, including when mood is normal", node: "psychotic", presents: ["hallucinations", "delusions"] },
      { text: "Episodes of elation, overactivity and little sleep, or of persistent low mood", node: "affective", presents: ["altered-mood", "sleep-problems"] },
      { text: "Suicidal thoughts in low or mixed phases", node: "risk", presents: ["suicidal-thoughts"] },
      { text: "Relapses after stopping medicine or using substances", node: "perpetuating", presents: ["substance-misuse"] },
    ],
    signs: [
      { text: "Mental state when manic: pressured speech, flight of ideas, grandiosity", node: "affective", presents: ["pressure-of-speech"] },
      { text: "Thought disorder, hallucinatory behaviour, impaired insight", node: "psychotic", presents: ["thought-disorder"] },
      { text: "Disinhibited or reckless behaviour", node: "risk", presents: ["behaviour-personality-change"] },
    ],
    labs: [
      { text: "Urine drug screen and routine bloods normal", node: "timeline" },
      { text: "Timeline shows psychosis and mood episode together, and psychosis without mood symptoms", node: "timeline" },
    ],
  },
  investigations: {
    initial: [
      { test: "Longitudinal history with collateral and past records, mental state examination and risk assessment", shows: { beginner: "A timeline shows whether the voices and beliefs come only with mood changes or also by themselves.", student: "Establishes which symptoms were present, when, and for how long relative to each other. This is the basis of the diagnosis." }, node: "timeline", claims: ["PSY-SZA-020"] },
      { test: "Physical examination, urine drug screen and bloods (full blood count, urea and electrolytes, liver and thyroid function, calcium, HbA1c, lipids, prolactin)", shows: "Exclude substance and organic causes; baseline before an antipsychotic or lithium.", node: "timeline", claims: ["PSY-SZA-020"] },
    ],
    confirmatory: [
      { test: "Weight, blood pressure and ECG before treatment; renal and thyroid function before lithium", shows: "Baselines for the adverse effects of antipsychotics and mood stabilisers.", node: "timeline", claims: ["PSY-SZA-001", "PSY-SZA-020"] },
    ],
    definitive: [
      { test: "Review of the diagnosis over time", shows: "The label is often revised as the course becomes clear; brain imaging or EEG only when an organic cause is suspected.", node: "timeline", claims: ["PSY-SZA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess risk of suicide, self-neglect, exploitation and harm to others; arrange crisis team support or admission, using the Mental Health Act if serious risk is combined with refusal of care", claims: ["PSY-SZA-020"] },
    ],
    firstLine: [
      { action: "Antipsychotic medicine for psychotic and manic symptoms", claims: ["PSY-SZA-001", "PSY-SZA-020"] },
      { action: "Manic type: add a mood stabiliser such as lithium; stop any antidepressant during mania", detail: "Valproate is avoided in women and girls who could become pregnant.", claims: ["PSY-SZA-020"] },
      { action: "Depressive type: add an antidepressant to the antipsychotic, watching for a switch to mania", claims: ["PSY-SZA-020"] },
    ],
    definitive: [
      { action: "Maintenance medicine, CBT and family intervention, relapse-prevention planning based on early warning signs, help with substance use, and regular physical health and medicine monitoring", claims: ["PSY-SZA-001", "PSY-SZA-020"] },
    ],
    escalation: [
      { action: "Treatment resistance: clozapine; severe depression, catatonia or life-threatening mania not responding to medicine: electroconvulsive therapy", claims: ["PSY-SZA-001", "PSY-SZA-020"] },
    ],
  },
  reasoning: [
    { answer: "Mood stays within limits and reality testing is intact; the two systems are linked but separable." },
    { answer: "In a person with overlapping inherited risk, dopamine and mood regulation are both disturbed in the same episode." },
    { answer: "Psychosis with loss of insight plus mania or depression, leading to relapse, risk-taking and suicide risk." },
    { answer: "Schizophrenia-type symptoms and a full mood episode together, with psychosis also seen when mood is normal." },
    { answer: "Schizophrenia with depression, bipolar disorder or depression with psychotic features, substance-induced and organic psychosis." },
    { answer: "Suicidal intent, severe mania with exhaustion or dehydration, command hallucinations and refusal of food or fluids." },
    { answer: "Treat both components: an antipsychotic for psychosis and a mood stabiliser or antidepressant for the mood pole, with psychological and family work." },
    { answer: "Psychosis only during mood episodes points to bipolar disorder; persistent psychosis with trivial mood symptoms points to schizophrenia; each changes maintenance treatment." },
  ],
  twist: {
    change: "Her sister instead reports that the voices and delusions have only ever appeared at the height of each manic episode and vanish completely as her mood settles.",
    consequence: "Psychosis confined to mood episodes is bipolar disorder with psychotic features, and long-term treatment centres on a mood stabiliser.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why schizoaffective disorder is thought to lie on a continuum between schizophrenia and bipolar disorder.",
      prompt: "Use family, genetic and treatment observations.",
      keyPoints: ["Relatives have raised rates of both disorders", "Genetic risk for schizophrenia and bipolar disorder overlaps", "Dopamine excess in both psychosis and mania", "Antipsychotics treat both; outcome is intermediate"],
      model: "Families of people with schizoaffective disorder show more schizophrenia and more bipolar disorder, and inherited risk for the two overlaps. Dopamine activity is raised in both acute psychosis and mania, antipsychotics treat both, and prognosis falls between the two. These observations fit a spectrum of psychotic and affective illness.",
      rule: "A spectrum, not a wall.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with a ten-year history of persistent voices and persecutory beliefs has felt low for a few days after losing his tenancy. He is sleeping and eating normally.",
      prompt: "Is this schizoaffective disorder?",
      keyPoints: ["Chronic psychosis", "Mood symptoms brief and understandable", "No full mood episode", "Schizophrenia, not schizoaffective disorder"],
      model: "No. Brief low mood that does not amount to a depressive episode, against a background of continuous psychosis, is schizophrenia. Schizoaffective disorder requires a full mood episode that is prominent alongside the psychosis.",
      answerLabel: "Schizophrenia",
      rule: "A full mood episode is required.",
    },
    q3: {
      kind: "management",
      stem: "A woman with schizoaffective disorder, manic type, is elated, sleepless and deluded. She takes an antipsychotic and an antidepressant started three months ago.",
      lead: "Which change is most appropriate?",
      options: [
        { text: "Stop the antidepressant and optimise antimanic treatment", why: "Correct. An antidepressant can drive or maintain mania." },
        { text: "Increase the antidepressant", why: "Likely to worsen the manic state.", errorType: "mechanism" },
        { text: "Stop the antipsychotic", why: "It treats both psychosis and mania.", errorType: "mechanism" },
        { text: "Add a stimulant for concentration", why: "Would worsen mania and psychosis.", errorType: "knowledge" },
        { text: "Make no change and review in three months", why: "Leaves an acute episode untreated.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In mania, antidepressants are stopped and treatment relies on an antipsychotic with or without a mood stabiliser.",
      rule: "Manic: stop the antidepressant.",
    },
    q4: {
      kind: "investigation",
      stem: "Lithium is to be started for a man with schizoaffective disorder, manic type.",
      lead: "Which baseline tests are essential for lithium?",
      options: [
        { text: "Renal function and thyroid function", why: "Correct. Lithium is renally excreted and can cause hypothyroidism and renal impairment." },
        { text: "Liver ultrasound", why: "Lithium is not hepatotoxic.", errorType: "knowledge" },
        { text: "Serum amylase", why: "Not relevant to lithium.", errorType: "guessing" },
        { text: "Chest radiograph", why: "No role.", errorType: "guessing" },
        { text: "Coagulation screen", why: "Not relevant to lithium.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Before lithium, check renal and thyroid function (with calcium, weight and an ECG where indicated), then monitor lithium levels.",
      rule: "Lithium: kidneys and thyroid.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which history best supports schizoaffective disorder over bipolar disorder with psychotic features?",
      lead: "Choose one.",
      options: [
        { text: "Hallucinations and delusions persisting for weeks while mood is normal", why: "Correct. Psychosis independent of mood episodes." },
        { text: "Grandiose delusions only at the peak of mania", why: "Mood-congruent psychosis within a mood episode: bipolar disorder.", errorType: "discrimination" },
        { text: "Reduced need for sleep", why: "A feature of mania in either diagnosis.", errorType: "discrimination" },
        { text: "A family history of bipolar disorder", why: "Seen in both.", errorType: "reading" },
        { text: "Good recovery between episodes", why: "More typical of bipolar disorder.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Psychotic symptoms outside mood episodes separate schizoaffective disorder from a mood disorder with psychotic features.",
      rule: "Psychosis without mood: not just bipolar.",
    },
  },
  levels: {
    "Predisposing: family history of schizophrenia or bipolar disorder, adversity": { beginner: "A higher starting risk" },
    "Precipitating: stress, sleep loss, substances, stopping medicine": { beginner: "Stress, no sleep, drugs or stopping treatment" },
    "Dysregulated dopamine signalling": { beginner: "Overactive dopamine" },
    "Dysregulated mood and circadian systems": { beginner: "Mood and sleep become unstable" },
    "Schizophrenia-type symptoms, also present outside mood episodes": { beginner: "Voices and false beliefs" },
    "Full manic, depressive or mixed episode": { beginner: "Very high or very low mood" },
    "Symptom timeline and mood charting; normal drug and organic screen": { beginner: "A timeline makes the diagnosis" },
    "Perpetuating: non-adherence, substance use, sleep disruption, isolation": { beginner: "Things that keep it going" },
    "Suicide, risky behaviour when manic, relapse and disability": { beginner: "Risks to safety and daily life" },
  },
  enquiry: {
    opening: "Two psychiatrists who see the same patient agree on this diagnosis less often than on almost any other.",
    questions: [
      {
        question: "Is schizoaffective disorder a separate illness, or the place where schizophrenia and bipolar disorder meet?",
        status: "debated",
        answer: {
          beginner: "Many experts think that psychotic illness and mood illness are not two separate boxes but shade into each other, and that this diagnosis describes people in the middle.",
          student: "The diagnosis is made unreliably and often changes during follow-up. Family and genetic studies show shared liability between schizophrenia and bipolar disorder. Both observations favour a dimensional view, though the category remains useful for choosing combined treatment.",
          advanced: "Competing models treat it as a subtype of schizophrenia, a subtype of mood disorder, a comorbidity of two disorders, or a midpoint on a continuum. Different classification systems draw the boundary differently, especially on how long psychosis must persist without mood symptoms, so studies are hard to compare.",
        },
        discriminate: "Do long-term outcome and treatment response in people with this diagnosis cluster as a distinct group, or spread evenly between those of schizophrenia and bipolar disorder?",
        limits: "Definitions differ between classifications and over time, and most treatment evidence is borrowed from trials in schizophrenia and bipolar disorder.",
        claims: ["PSY-SZA-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-SZA-010", text: "Definition and subtypes of schizoaffective disorder, its distinction from schizophrenia and from mood disorders with psychotic features, overlapping familial and genetic risk, proposed dopamine and mood-regulation mechanisms, precipitating and perpetuating factors, risks, intermediate prognosis and diagnostic instability. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-SZA-001", text: "NICE CG178 (adults with onset before 60; psychosis here includes schizophrenia, schizoaffective, schizophreniform and delusional disorder): early intervention in psychosis services for anyone with a first episode, assessed without delay, with crisis resolution and home treatment if urgent help is needed; first episode: offer an oral antipsychotic chosen jointly, with individual CBT and family intervention; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement assessment, with an ECG if the product requires it, there is cardiovascular risk or history, or on admission; secondary care monitors physical health for at least 12 months, then primary care at least annually; help to stop smoking; rapid tranquillisation follows the violence and aggression guideline; clozapine after adequate trials of at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.2.3, 1.3.1.1-1.3.1.4, 1.3.3.5, 1.3.4.1-1.3.7.2, 1.4.1.1, 1.4.5.1-1.4.6.5, 1.5.1.1, 1.5.3.2, 1.5.7.2 and Context", review: "unreviewed" },
    { id: "PSY-SZA-020", text: "Longitudinal diagnosis and review, risk assessment and Mental Health Act use, mood stabilisers (lithium) for the manic type and antidepressants for the depressive type (see the bipolar and depression guidelines), and electroconvulsive therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
