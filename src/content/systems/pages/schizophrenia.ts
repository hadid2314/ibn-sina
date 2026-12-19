import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Schizophrenia. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 * The general approach to a first episode of psychosis is on the psychotic disorder page.
 */
export const schizophrenia: TopicPage = {
  slug: "schizophrenia",
  vignette: {
    text:
      "A 24-year-old man is seen with his mother. Over a year he has dropped out of an apprenticeship, stopped seeing friends and spends most days in his room. For three months he has heard two voices discussing him and describing his actions as he does them, and he believes his thoughts are broadcast so that strangers can hear them. He speaks little, shows little expression and does not think he is ill. He does not use drugs. Physical examination and blood tests are normal.",
    question: "Which of these experiences are most characteristic of this illness, and why do the quieter features matter as much as the voices?",
    reveal:
      "Schizophrenia. Third-person and running-commentary voices and thought broadcast are first-rank symptoms, present for more than a month in clear consciousness with no drug or organic cause. The withdrawal, poverty of speech and blunted affect are negative symptoms; they respond less well to medicine and drive much of the long-term disability. He needs an early intervention service, an antipsychotic, psychological and family therapy and attention to physical health.",
  },
  summary: {
    beginner:
      "Schizophrenia is a long-term mental illness that usually starts in early adult life. People may hear voices, hold unshakeable false beliefs and have muddled thinking, and they may also lose motivation, emotional expression and interest in other people. It does not mean a split personality. Medicine, talking therapy, family support and good physical health care help most people.",
    student:
      "Schizophrenia has a lifetime risk of about 1%, with onset typically from the late teens to the thirties and earlier in men. Positive symptoms: delusions, hallucinations (classically third-person or running-commentary voices), thought interference (insertion, withdrawal, broadcast), passivity and formal thought disorder. Negative symptoms: blunted affect, alogia, avolition, anhedonia and social withdrawal. Cognitive impairment is common. Diagnosis is clinical after excluding substance and organic causes, with symptoms lasting at least one month. Treat with an oral antipsychotic plus cognitive behavioural therapy for psychosis (CBTp) and family intervention; offer clozapine when two antipsychotics have failed. Monitor weight, glucose, lipids, prolactin and the ECG. Life expectancy is reduced, largely through cardiovascular disease, and suicide risk is raised.",
    advanced:
      "The dopamine hypothesis (mesolimbic excess for positive symptoms, mesocortical deficit for negative and cognitive symptoms) is a useful map of drug effects, but the primary abnormality may lie upstream in glutamatergic and GABAergic circuits and in synaptic pruning during adolescence. Around a third of people respond poorly to dopamine antagonists, and clozapine's superior efficacy is not explained by D2 blockade. Genetic risk is highly polygenic and overlaps with bipolar disorder.",
  },
  normal: {
    beginner: "The brain normally recognises its own thoughts as its own, filters out what does not matter and keeps up drive and emotional expression.",
    student: "Four dopamine pathways matter clinically: mesolimbic (salience and reward), mesocortical (motivation and executive function), nigrostriatal (movement) and tuberoinfundibular (dopamine inhibits prolactin release).",
    advanced: "Cortical circuits are refined by synaptic pruning through adolescence; glutamatergic input and GABAergic interneurons regulate the firing of midbrain dopamine neurons.",
  },
  keyPoints: [
    "First-rank symptoms: third-person voices, running commentary, thought interference, passivity, delusional perception.",
    "Negative symptoms and cognitive impairment cause much of the long-term disability.",
    "Exclude drugs and organic disease; the diagnosis is clinical.",
    "Antipsychotic plus CBT for psychosis and family intervention.",
    "Clozapine after two antipsychotics have failed; it needs mandatory blood monitoring.",
    "Monitor and treat cardiometabolic risk: it is the main cause of early death.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: genetic liability, obstetric complications, childhood adversity",
      why: { beginner: "Risk runs in families and is raised by problems around birth and by a difficult childhood.", student: "High heritability with many genes of small effect; a first-degree relative raises risk about tenfold. Obstetric complications, winter birth, urban upbringing, migration and childhood trauma add risk." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "development",
      kind: "process",
      label: "Altered brain development and connectivity",
      from: [{ id: "predisposing", verb: "are thought to cause", type: "causes" }],
      uncertain: true,
      why: { beginner: "The wiring of the brain may develop slightly differently from early life, long before any symptoms. This is a leading theory, not a proven fact.", student: "The neurodevelopmental hypothesis: early insults and excessive adolescent synaptic pruning leave cortical networks vulnerable. Group studies show enlarged ventricles and reduced grey matter, but no finding is diagnostic." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: cannabis, stress, life transitions",
      why: { beginner: "Cannabis, major stress or leaving home can bring on the first episode in someone already at risk.", student: "Cannabis and stimulant use, life events and the demands of early adulthood commonly precede the first episode and relapses." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "mesolimbic",
      kind: "process",
      label: "Excess mesolimbic dopamine activity",
      from: [{ id: "development", verb: "leaves a vulnerability to", type: "risk" }, { id: "precipitating", verb: "triggers", type: "causes" }],
      predict: "Antipsychotics block D2 receptors everywhere. What happens in the movement and prolactin pathways?",
      why: { beginner: "Too much dopamine activity in one brain pathway makes ordinary things feel significant and lets inner thoughts seem to come from outside.", student: "Increased presynaptic dopamine in the associative striatum produces aberrant salience. D2 antagonists reduce positive symptoms, but also cause extrapyramidal effects (nigrostriatal) and raised prolactin (tuberoinfundibular)." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "positive",
      kind: "symptom",
      label: "Positive symptoms: voices, delusions, thought interference, passivity",
      from: [{ id: "mesolimbic", verb: "produces", type: "causes" }],
      why: { beginner: "Hearing voices talk about you, believing thoughts are put in or taken out of your head, and feeling controlled from outside.", student: "First-rank symptoms: third-person and running-commentary auditory hallucinations, thought echo, thought insertion, withdrawal and broadcast, passivity of action, impulse or feeling, and delusional perception." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "negative",
      kind: "symptom",
      label: "Negative and cognitive symptoms",
      from: [{ id: "development", verb: "with reduced mesocortical dopamine is thought to cause", type: "causes" }],
      uncertain: true,
      why: { beginner: "Loss of drive, flat emotions, few words and trouble with attention and planning. These are part of the illness, not laziness.", student: "Blunted affect, alogia, avolition, anhedonia, asociality, and impaired attention, working memory and executive function. Attributed to mesocortical hypofunction; distinguish from depression, sedation and drug-induced parkinsonism." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Mental state: blunted affect, thought disorder, no insight",
      from: [{ id: "positive", verb: "and negative symptoms appear as", type: "reveals" }, { id: "negative", verb: "appear as", type: "reveals" }],
      why: { beginner: "On assessment the person may show little emotion, speak in a way that is hard to follow and not believe they are ill.", student: "Self-neglect, reduced eye contact, poverty of speech, loosening of associations, neologisms, incongruous or flat affect, hallucinatory behaviour, clear consciousness and absent insight." },
      claims: ["PSY-SCZ-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal drug and organic screen; no diagnostic test",
      from: [{ id: "mse", verb: "is supported by", type: "reveals" }],
      why: { beginner: "There is no blood test or scan for schizophrenia. Tests are done to rule out drugs and physical illness.", student: "Investigations exclude other causes and give a baseline for antipsychotic monitoring. Rating scales such as the PANSS measure severity in research and some services." },
      claims: ["PSY-SCZ-020"],
    },
    {
      id: "outcome",
      kind: "complication",
      label: "Relapse, disability, suicide and early cardiovascular death",
      from: [{ id: "positive", verb: "when untreated or relapsing lead to", type: "risk" }, { id: "negative", verb: "drive", type: "risk" }],
      why: { beginner: "Without treatment and support the illness tends to return, makes work and relationships hard, and shortens life, mainly through heart disease.", student: "Perpetuating factors are non-adherence, substance use, high expressed emotion and isolation. Suicide risk is highest early on. Smoking, antipsychotic weight gain, diabetes and poor access to health care shorten life by many years." },
      claims: ["PSY-SCZ-010"],
    },
  ],
  mindMap: [
    { label: "Positive symptoms", items: ["Third-person voices", "Running commentary", "Thought insertion, withdrawal, broadcast", "Passivity", "Delusional perception", "Formal thought disorder"] },
    { label: "Negative symptoms", items: ["Blunted affect", "Alogia", "Avolition", "Anhedonia", "Social withdrawal"] },
    { label: "Poor prognosis", items: ["Insidious onset", "Prominent negative symptoms", "Long untreated illness", "Substance use", "Poor adherence"] },
    { label: "Antipsychotic harms", items: ["Acute dystonia", "Parkinsonism", "Akathisia", "Tardive dyskinesia", "Raised prolactin", "Weight gain and diabetes", "QT prolongation", "Neuroleptic malignant syndrome"] },
    { label: "Clozapine", items: ["After two antipsychotics fail", "Agranulocytosis", "Myocarditis", "Severe constipation", "Hypersalivation", "Seizures"] },
  ],
  presentation: {
    symptoms: [
      { text: "Voices discussing the person or commenting on their actions", node: "positive", presents: ["hallucinations"] },
      { text: "Persecutory or bizarre beliefs; thoughts felt to be inserted, removed or broadcast", node: "positive", presents: ["delusions"] },
      { text: "Loss of motivation and withdrawal from friends, study and work", node: "negative", presents: ["behaviour-personality-change", "struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Poor concentration and memory", node: "negative" },
    ],
    signs: [
      { text: "Speech that loses its thread, new words, poverty of speech", node: "mse", presents: ["thought-disorder"] },
      { text: "Blunted or incongruous affect, little eye contact", node: "mse" },
      { text: "Self-neglect", node: "outcome", presents: ["self-neglect"] },
      { text: "Absent insight", node: "mse", presents: ["mental-capacity-concerns"] },
    ],
    labs: [
      { text: "Urine drug screen and routine bloods normal", node: "tests" },
      { text: "On treatment: watch weight, HbA1c, lipids and prolactin", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      { test: "History, collateral history, mental state examination and risk assessment", shows: { beginner: "The diagnosis comes from what the person describes and how they appear over time.", student: "Characteristic symptoms for at least a month in clear consciousness, functional decline, and risk to self, to others and from neglect." }, node: "mse", claims: ["PSY-SCZ-020"] },
      { test: "Physical examination, urine drug screen and bloods (full blood count, urea and electrolytes, liver and thyroid function, HbA1c, lipids, prolactin)", shows: "Exclude substance and organic causes and record a baseline.", node: "tests", claims: ["PSY-SCZ-020"] },
    ],
    confirmatory: [
      { test: "Before an antipsychotic: weight, waist, pulse, blood pressure, fasting glucose or HbA1c, lipids, prolactin, movement disorders and diet; ECG if the drug's product information asks for one, or there is cardiovascular risk, known cardiovascular disease or an inpatient admission", shows: "A recorded baseline for metabolic, hormonal, movement and cardiac adverse effects.", node: "tests", claims: ["PSY-SCZ-001"] },
    ],
    definitive: [
      { test: "Brain imaging or EEG when the presentation is atypical", shows: "Not routine; used when neurological signs, seizures, late onset or a rapid course suggest another cause.", node: "tests", claims: ["PSY-SCZ-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess risk; for an acute episode with serious risk and refusal of care, arrange a Mental Health Act assessment; involve crisis or early intervention services", claims: ["PSY-SCZ-020"] },
    ],
    firstLine: [
      { action: "Oral antipsychotic chosen jointly after discussing likely side effects, started at the low end of the licensed range and given a trial at optimum dose for 4 to 6 weeks", claims: ["PSY-SCZ-001"] },
      { action: "Offer CBT for psychosis (one to one, at least 16 planned sessions) and family intervention (at least 10 planned sessions over 3 months to 1 year) alongside medicine; both can start in the acute phase, including on a ward", claims: ["PSY-SCZ-001"] },
      { action: "Physical health: stop-smoking support, diet and activity advice, and weight weekly for 6 weeks, then at 12 weeks, 1 year and yearly; pulse, blood pressure, glucose and lipids at 12 weeks, 1 year and yearly; waist yearly", claims: ["PSY-SCZ-001", "PSY-SCZ-020"] },
    ],
    definitive: [
      { action: "Maintenance treatment to prevent relapse, a care plan with a named coordinator, support with housing, employment and carers; consider a depot (long-acting injectable) antipsychotic if the person prefers it after an acute episode, or if avoiding hidden non-adherence is a clinical priority; do not use intermittent dosing only when relapse threatens routinely", claims: ["PSY-SCZ-001", "PSY-SCZ-020"] },
    ],
    escalation: [
      { action: "No adequate response to at least 2 antipsychotics in sequence at adequate dose and duration, at least one of them a non-clozapine second-generation drug: offer clozapine, with mandatory full blood count monitoring", detail: "Warn about infection symptoms, constipation and chest symptoms; stopping smoking raises clozapine levels.", claims: ["PSY-SCZ-001", "PSY-SCZ-020"] },
      { action: "Recognise antipsychotic emergencies: acute dystonia (treat with an antimuscarinic such as procyclidine) and neuroleptic malignant syndrome (stop the antipsychotic and arrange urgent medical care)", claims: ["PSY-SCZ-020"] },
    ],
  },
  reasoning: [
    { answer: "Dopamine pathways regulate salience, motivation, movement and prolactin; the brain tags its own thoughts as self-generated." },
    { answer: "A developmentally vulnerable brain develops excess mesolimbic dopamine activity, with reduced frontal function." },
    { answer: "Positive symptoms with loss of insight, negative and cognitive symptoms with loss of function, and a relapsing course." },
    { answer: "A young adult with months of withdrawal, then voices, delusions and thought interference in clear consciousness." },
    { answer: "Substance-induced psychosis, mania or depression with psychosis, schizoaffective disorder, delusional disorder, organic psychosis." },
    { answer: "Suicidal ideas, command hallucinations, threats to others, severe self-neglect; fever and rigidity on an antipsychotic." },
    { answer: "Block D2 receptors to reduce positive symptoms, add psychological and family work for relapse and function, and protect physical health." },
    { answer: "Two failed antipsychotics lead to clozapine; poor adherence leads to a long-acting injection; prominent mood episodes question the diagnosis." },
  ],
  twist: {
    change: "Two weeks after starting an antipsychotic the same man develops a high temperature, severe muscle stiffness, a fluctuating pulse and blood pressure, and confusion.",
    consequence: "This is neuroleptic malignant syndrome until proven otherwise: the antipsychotic is stopped and he needs emergency medical admission, where creatine kinase is typically very high.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Use the four dopamine pathways to explain both the benefits and the main adverse effects of a D2-blocking antipsychotic.",
      prompt: "Take each pathway in turn.",
      keyPoints: ["Mesolimbic: fewer positive symptoms", "Mesocortical: negative symptoms not helped, may worsen", "Nigrostriatal: extrapyramidal effects", "Tuberoinfundibular: raised prolactin"],
      model: "Blocking D2 receptors in the mesolimbic pathway reduces positive symptoms. In the mesocortical pathway, where activity is already low, blockade does not help and may worsen negative symptoms. In the nigrostriatal pathway it causes dystonia, parkinsonism, akathisia and later tardive dyskinesia. In the tuberoinfundibular pathway it removes dopamine's inhibition of prolactin, causing galactorrhoea, amenorrhoea and sexual dysfunction.",
      rule: "One receptor, four pathways.",
    },
    q2: {
      kind: "recognition",
      stem: "A patient says: 'My thoughts are taken out of my head by a machine, and when I lift my arm it is not me doing it.'",
      prompt: "Name the two phenomena and their significance.",
      keyPoints: ["Thought withdrawal", "Passivity of action (made actions)", "Both are first-rank symptoms", "Suggest schizophrenia once organic and drug causes are excluded"],
      model: "Thought withdrawal and passivity of action. Both are first-rank symptoms, which in the absence of organic disease or substance use are strongly suggestive of schizophrenia, though not unique to it.",
      answerLabel: "Thought withdrawal and passivity",
      rule: "Loss of ownership of thought or action: first rank.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old with schizophrenia remains unwell after adequate trials of two different antipsychotics, taken reliably. He does not use drugs.",
      lead: "What is the most appropriate next treatment?",
      options: [
        { text: "Clozapine", why: "Correct. The treatment of choice for treatment-resistant schizophrenia." },
        { text: "Add a second antipsychotic to the current one", why: "Combination comes after clozapine has been tried, not before.", errorType: "sequencing" },
        { text: "Switch to a third standard antipsychotic", why: "Delays the one treatment with better evidence in resistance.", errorType: "sequencing" },
        { text: "Add a benzodiazepine long term", why: "Does not treat psychosis and risks dependence.", errorType: "mechanism" },
        { text: "Stop all medicine and offer therapy alone", why: "High risk of relapse.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Inadequate response to two antipsychotics defines treatment resistance, for which clozapine is offered.",
      rule: "Two failures, then clozapine.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman taking clozapine reports a sore throat and fever.",
      lead: "Which test is most urgent?",
      options: [
        { text: "Full blood count", why: "Correct. Clozapine can cause neutropenia and agranulocytosis." },
        { text: "Serum prolactin", why: "Clozapine has little effect on prolactin and this is not urgent.", errorType: "knowledge" },
        { text: "Thyroid function", why: "Not the concern here.", errorType: "guessing" },
        { text: "HbA1c", why: "Relevant to long-term monitoring, not to this presentation.", errorType: "application" },
        { text: "Throat swab alone, with review in a week", why: "Misses a potentially life-threatening neutropenia.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Symptoms of infection on clozapine need an urgent neutrophil count.",
      rule: "Clozapine plus infection: count the neutrophils.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Hours after a first dose of an antipsychotic, a young man develops painful spasm of the neck muscles and his eyes are forced upwards. He is alert with a normal temperature.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Acute dystonia", why: "Correct. Early, painful sustained muscle contraction including oculogyric crisis; treated with an antimuscarinic." },
        { text: "Tardive dyskinesia", why: "A late effect with repetitive orofacial movements.", errorType: "discrimination" },
        { text: "Akathisia", why: "Inner restlessness and inability to sit still, not spasm.", errorType: "discrimination" },
        { text: "Neuroleptic malignant syndrome", why: "Would have fever, rigidity, autonomic instability and confusion.", errorType: "discrimination" },
        { text: "Catatonia", why: "Stupor, posturing and mutism as part of the illness, not an acute drug reaction.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Acute dystonia occurs within hours to days of starting or increasing a dopamine antagonist, most often in young men.",
      rule: "Early spasm after an antipsychotic: dystonia.",
    },
  },
  levels: {
    "Predisposing: genetic liability, obstetric complications, childhood adversity": { beginner: "A higher starting risk" },
    "Altered brain development and connectivity": { beginner: "Brain wiring develops differently" },
    "Precipitating: cannabis, stress, life transitions": { beginner: "Drugs or stress set it off" },
    "Excess mesolimbic dopamine activity": { beginner: "Too much dopamine in one pathway" },
    "Positive symptoms: voices, delusions, thought interference, passivity": { beginner: "Voices and false beliefs" },
    "Negative and cognitive symptoms": { beginner: "Loss of drive, emotion and focus" },
    "Mental state: blunted affect, thought disorder, no insight": { beginner: "Flat, hard to follow, unaware of illness" },
    "Normal drug and organic screen; no diagnostic test": { beginner: "Tests rule out other causes" },
    "Relapse, disability, suicide and early cardiovascular death": { beginner: "Relapses and poorer health" },
  },
  enquiry: {
    opening: "Every licensed antipsychotic acts on dopamine, yet about a third of people get little benefit from them.",
    questions: [
      {
        question: "If schizophrenia were simply too much dopamine, why does blocking dopamine fail in so many people and do so little for negative symptoms?",
        status: "debated",
        answer: {
          beginner: "Dopamine seems to be the last step in a longer chain. In some people the main problem is probably elsewhere in the brain, so a dopamine blocker cannot fix it.",
          student: "Imaging suggests that people who respond to antipsychotics have raised striatal dopamine synthesis, whereas many with treatment-resistant illness do not; glutamate abnormalities have been proposed for this group. Negative symptoms relate to cortical rather than striatal dysfunction.",
          advanced: "This supports the view that schizophrenia is biologically heterogeneous. Clozapine's efficacy in resistance, despite weak D2 occupancy, and newer agents acting on muscarinic receptors both point to mechanisms beyond direct dopamine antagonism, but no biomarker yet guides treatment for an individual.",
        },
        discriminate: "Would a measure of dopamine synthesis at first presentation predict who needs clozapine early?",
        limits: "Imaging studies are small and compare group averages; they are not clinical tests.",
        claims: ["PSY-SCZ-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-SCZ-010", text: "Epidemiology and risk factors of schizophrenia, the neurodevelopmental and dopamine hypotheses and their limits, the four dopamine pathways, first-rank, negative and cognitive symptoms, mental state findings, prognostic factors, suicide risk and reduced life expectancy from cardiovascular disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-SCZ-001", text: "First episode: offer an oral antipsychotic with family intervention and individual CBT; antipsychotic choice made jointly; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement disorders, with ECG in set circumstances; a 4 to 6 week trial at optimum dose; monitoring schedule; CBT of at least 16 sessions and family intervention of at least 10 sessions over 3 months to 1 year; depot antipsychotics when preferred or when avoiding covert non-adherence is a priority; clozapine after at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.3.4.1, 1.3.5.1, 1.3.6.1 to 1.3.6.5, 1.3.7.1, 1.3.7.2, 1.4.4.1, 1.4.4.2, 1.5.5.2, 1.5.5.3, 1.5.7.2", review: "unreviewed" },
    { id: "PSY-SCZ-020", text: "Exclusion of substance and organic causes, which bloods and when to image, use of the Mental Health Act, the clozapine blood monitoring scheme and its warnings, and recognition and treatment of acute dystonia and neuroleptic malignant syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
