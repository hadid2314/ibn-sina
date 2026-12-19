import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Altered mood: how mood is regulated and how depressive and manic episodes, medical and drug causes, and normal
 * reactions such as grief alter it, with suicide risk assessment at the centre. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance.
 */
export const alteredMood: TopicPage = {
  slug: "altered-mood",
  vignette: {
    text:
      "A 34-year-old teacher sees her GP. For two months she has felt flat and tearful most days, no longer enjoys running or seeing friends, wakes at 4 am and cannot get back to sleep, and finds it hard to concentrate at work. She has lost some weight without trying. She says she feels a burden to her family and sometimes thinks they would be better off without her, but has no plans. Five years ago she had a week when she barely slept, spent heavily and felt 'on top of the world'.",
    question: "What is the most likely cause of her altered mood, and what must be assessed first?",
    reveal:
      "A moderate to severe depressive episode, with core features (low mood, loss of interest) and biological features (early waking, weight loss, poor concentration). The earlier week of elation, reduced need for sleep and overspending suggests a past hypomanic or manic episode, so this may be bipolar depression, which changes treatment: an antidepressant alone could trigger mania. The first priority is a careful suicide risk assessment, followed by a physical screen (thyroid function, full blood count, glucose, calcium) and a plan agreed with her, including safety-netting and specialist mental health input.",
  },
  summary: {
    beginner:
      "Everyone's mood goes up and down. Mood becomes a medical problem when it stays very low or very high for weeks, stops a person living normally, or puts them at risk. Low mood with loss of enjoyment is depression; a very high or irritable mood with little need for sleep is mania. Some body illnesses and medicines can also change mood. The most important thing to ask about is whether the person has thoughts of harming themselves.",
    student:
      "Low mood: depressive episode (core: low mood, anhedonia; plus fatigue, sleep and appetite change, poor concentration, guilt, hopelessness, psychomotor change, suicidal thoughts), bipolar depression, dysthymia, adjustment disorder and grief. Elevated or irritable mood: hypomania and mania (reduced need for sleep, pressured speech, grandiosity, disinhibition, overspending, psychotic features in mania). Organic and drug causes: hypothyroidism, hyperthyroidism, Cushing syndrome, steroids, alcohol and drugs, Parkinson disease, stroke, multiple sclerosis, dementia, cancer. Assess suicide risk, ask about past highs before starting an antidepressant, screen physically, and grade severity (for example with PHQ-9). Treatment is psychological therapy for less severe depression, therapy plus an antidepressant for more severe depression, and urgent specialist care for mania, psychosis or high risk.",
    advanced:
      "The monoamine hypothesis explains drug targets but not the delay in response; current models emphasise stress-related changes in the hypothalamic-pituitary-adrenal axis, inflammation, neuroplasticity and negative cognitive biases. No biomarker diagnoses depression. In bipolar disorder, depressive episodes are commoner and longer than manic ones and are often treated first as unipolar depression.",
  },
  normal: {
    beginner: "Mood normally rises and falls with what happens to us and settles back again within days.",
    student:
      "Mood is regulated by limbic and prefrontal circuits modulated by serotonin, noradrenaline and dopamine, by the stress (hypothalamic-pituitary-adrenal) axis, and by sleep and circadian rhythms. Healthy mood responds to events and recovers.",
    advanced:
      "Prefrontal regions regulate amygdala responses to negative stimuli; in depression this top-down regulation is weaker, and reward circuits respond less to positive events, which matches anhedonia.",
  },
  keyPoints: [
    "Ask about suicidal thoughts, plans, intent and protective factors in everyone with altered mood.",
    "Ask about past episodes of elevated mood before starting an antidepressant: bipolar depression needs different treatment.",
    "Screen for physical and drug causes: thyroid disease, steroids, alcohol, neurological illness.",
    "Grade severity; offer psychological therapy for less severe depression and add an antidepressant for more severe depression.",
    "Mania with psychosis, high suicide risk or inability to care for self needs urgent specialist care.",
  ],
  mechanism: [
    {
      id: "regulation",
      kind: "trigger",
      label: "Mood regulated by limbic circuits, monoamines, stress hormones and sleep",
      why: {
        beginner: "Brain chemistry, stress, sleep and life events together keep mood in balance; when they go wrong, mood can drop or soar.",
        student: "Genetic vulnerability, early adversity, personality and current stressors act on mood-regulating circuits, monoamine systems, the HPA axis and circadian rhythms.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "depression",
      kind: "process",
      label: "Stress and vulnerability tip into a depressive episode",
      from: [{ id: "regulation", verb: "fails when", type: "causes" }],
      uncertain: true,
      predict: "Why might a long period of stress make depression more likely, rather than a single bad day?",
      why: {
        beginner: "Long-term stress, loss or loneliness, on top of a vulnerable brain, can push mood down and keep it there.",
        student: "Chronic stress raises cortisol, impairs hippocampal neuroplasticity and alters monoamine signalling; negative cognitive biases and withdrawal from rewarding activity maintain low mood. The weight of each factor varies between people.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "mania",
      kind: "process",
      label: "Dysregulated mood swings up into hypomania or mania (bipolar disorder)",
      from: [{ id: "regulation", verb: "swings when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "In some people the mood system swings too high, with lots of energy, little sleep and big ideas.",
        student: "Bipolar disorder is strongly heritable. Episodes are triggered by sleep loss, stress, antidepressants, stimulants and the postpartum period. Dopaminergic overactivity is implicated in mania.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "organic",
      kind: "process",
      label: "Medical illness, medicines or substances alter mood",
      from: [{ id: "regulation", verb: "is disturbed by", type: "causes" }],
      why: {
        beginner: "Thyroid problems, steroids, alcohol, drugs and brain illnesses can all change mood.",
        student: "Hypothyroidism and Cushing syndrome cause low mood; hyperthyroidism and corticosteroids can cause elevation; alcohol and drug use and withdrawal, Parkinson disease, stroke, multiple sclerosis, dementia, cancer and chronic pain cause depression.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "reaction",
      kind: "process",
      label: "Grief and adjustment: understandable reactions to loss or change",
      from: [{ id: "regulation", verb: "responds to", type: "causes" }],
      why: {
        beginner: "Sadness after a death or a big change is normal and usually eases with time and support.",
        student: "Grief comes in waves linked to reminders, with self-esteem preserved; adjustment disorder is distress out of proportion to a stressor, beginning soon after it. Persistent, pervasive symptoms suggest a depressive episode.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "lowsym",
      kind: "symptom",
      label: "Low mood, anhedonia, fatigue, early waking, guilt and hopelessness",
      from: [{ id: "depression", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Feeling low most days, losing interest, tiredness, waking early and feeling worthless or hopeless.",
        student: "Core features for at least two weeks, with biological features (sleep, appetite, energy, libido, psychomotor change) and cognitive features (guilt, hopelessness, poor concentration). Severe cases may have mood-congruent delusions or hallucinations.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "highsign",
      kind: "sign",
      label: "Elevated or irritable mood, pressured speech, reduced need for sleep, grandiosity",
      from: [{ id: "mania", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Talking fast, hardly sleeping, feeling unstoppable, spending or taking risks.",
        student: "Hypomania is milder without psychosis or major impairment; mania impairs function and may include grandiose delusions. Insight is often lost.",
      },
      claims: ["PSP-MOO-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Abnormal thyroid function, calcium, glucose or blood count",
      from: [{ id: "organic", verb: "is found by", type: "reveals" }],
      why: {
        beginner: "Blood tests can find body illnesses that change mood.",
        student: "Thyroid function, calcium, glucose, full blood count, renal and liver function, and others guided by the history (for example cortisol, B12, HIV, syphilis serology, drug screen).",
      },
      claims: ["PSP-MOO-020"],
    },
    {
      id: "suicide",
      kind: "complication",
      label: "Suicide, self-neglect and risky behaviour",
      from: [
        { id: "lowsym", verb: "can lead to", type: "risk" },
        { id: "highsign", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "Very low mood can lead to thoughts of ending life; very high mood can lead to dangerous decisions.",
        student: "Suicide risk is raised by hopelessness, previous attempts, psychotic features, substance misuse, recent loss, isolation, male sex and recent discharge. Severe depression can lead to not eating or drinking; mania to financial, sexual and physical risk.",
      },
      claims: ["PSP-MOO-010"],
    },
  ],
  mindMap: [
    { label: "Low mood", items: ["Depressive episode", "Bipolar depression", "Dysthymia", "Adjustment disorder", "Grief", "Postnatal depression"] },
    { label: "Elevated mood", items: ["Hypomania", "Mania", "Mixed affective state", "Schizoaffective disorder"] },
    { label: "Organic and drugs", items: ["Hypothyroidism", "Hyperthyroidism", "Cushing syndrome", "Corticosteroids", "Alcohol and drugs", "Parkinson disease, stroke, multiple sclerosis", "Dementia"] },
    { label: "Red flags", items: ["Suicidal plans or intent", "Psychotic features", "Not eating or drinking", "Mania with risky behaviour", "Postpartum onset", "Safeguarding concerns"] },
    { label: "Key tests", items: ["Suicide risk assessment", "PHQ-9", "Thyroid function", "Full blood count, glucose, calcium", "Drug and alcohol history"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low mood and loss of enjoyment most days for at least two weeks", node: "lowsym" },
      { text: "Early waking, poor appetite or weight change, low energy", node: "lowsym", presents: ["sleep-problems", "appetite-change", "fatigue"] },
      { text: "Thoughts of death, self-harm or suicide", node: "suicide", presents: ["suicidal-thoughts", "self-harm-presentation"] },
      { text: "Past or current periods of elation, little sleep, overspending", node: "mania", presents: ["pressure-of-speech"] },
      { text: "Weight gain and cold intolerance, recent steroids, alcohol or drug use", node: "organic", presents: ["weight-gain", "substance-misuse"] },
      { text: "Recent bereavement or major life change", node: "reaction" },
    ],
    signs: [
      { text: "Flat affect, psychomotor slowing, poor eye contact, tearfulness", node: "lowsym" },
      { text: "Pressured speech, flight of ideas, overactivity, disinhibition, grandiosity", node: "highsign", presents: ["agitation"] },
      { text: "Mood-congruent delusions or hallucinations", node: "highsign", presents: ["delusions", "hallucinations"] },
      { text: "Self-neglect, weight loss, dehydration", node: "suicide", presents: ["self-neglect"] },
    ],
    labs: [
      { text: "Raised TSH (hypothyroidism) or suppressed TSH (hyperthyroidism)", node: "screen", claims: ["PSP-MOO-020"] },
      { text: "Hypercalcaemia, hyperglycaemia or anaemia", node: "screen", claims: ["PSP-MOO-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Suicide and self-harm risk assessment, with safeguarding questions",
        shows: {
          beginner: "Finds out whether the person is safe right now.",
          student: "Ask directly about thoughts, plans, intent, preparations, previous attempts, protective factors and dependants. Asking does not increase risk. Use the assessment to plan care, not to predict.",
        },
        node: "suicide",
        claims: ["PSP-MOO-001", "PSP-MOO-020"],
      },
      { test: "Mood history including past highs, a severity measure such as PHQ-9, and collateral history", shows: "Grades depression and screens for bipolar disorder.", node: "lowsym", claims: ["PSP-MOO-001", "PSP-MOO-020"] },
      { test: "Thyroid function, full blood count, glucose, calcium, renal and liver function", shows: "Medical causes of altered mood and a baseline before medication.", node: "screen", claims: ["PSP-MOO-020"] },
    ],
    confirmatory: [
      { test: "Medication, alcohol and drug review", shows: "Steroids, other mood-altering drugs, substance use and withdrawal.", node: "organic", claims: ["PSP-MOO-020"] },
      { test: "Neurological examination and further tests when the history suggests it", shows: "Neurological disease or dementia presenting with mood change.", node: "organic", claims: ["PSP-MOO-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment", shows: "Confirms the type and severity of mood disorder, psychotic features, risk and the right setting for care.", node: "mania", claims: ["PSP-MOO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "High suicide risk, psychotic features, mania with risk, or not eating or drinking: urgent same-day referral to the crisis or liaison psychiatry team; do not leave the person alone if risk is immediate", claims: ["PSP-MOO-001", "PSP-MOO-020"] },
      { action: "Agree a safety plan and give crisis contacts; involve family or carers with consent; consider safeguarding of dependants", claims: ["PSP-MOO-020"] },
    ],
    firstLine: [
      { action: "Less severe depression: guided self-help, behavioural activation, CBT or group therapy, exercise; active monitoring", claims: ["PSP-MOO-001"] },
      { action: "More severe depression: psychological therapy combined with an antidepressant (usually an SSRI first); review early, especially in young people, because agitation and suicidal thoughts can increase at the start", claims: ["PSP-MOO-001"] },
    ],
    definitive: [
      { action: "Mania or hypomania: stop any antidepressant, urgent psychiatric referral, antipsychotic for acute mania, long-term mood stabiliser such as lithium under specialist care", claims: ["PSP-MOO-002", "PSP-MOO-020"] },
      { action: "Treat medical and drug causes; support grief and adjustment without medicalising them", claims: ["PSP-MOO-020"] },
    ],
    escalation: [
      { action: "Home treatment or admission when risk is high; electroconvulsive therapy considered for severe, life-threatening or treatment-resistant depression; mental health law assessment if the person lacks insight and is at serious risk", claims: ["PSP-MOO-001", "PSP-MOO-020"] },
    ],
  },
  reasoning: [
    { answer: "Limbic and prefrontal circuits, monoamines, the stress axis and sleep keep mood responsive to events and self-correcting." },
    { answer: "Vulnerability plus stress pushes mood into a depressive or manic episode; medical illness, drugs or loss can also alter mood." },
    { answer: "Mood change affects sleep, appetite, energy, thinking and behaviour, and can lead to suicide or dangerous decisions." },
    { answer: "Low mood with anhedonia and biological features; or elevation with pressured speech and reduced need for sleep; with or without psychosis." },
    { answer: "Most likely: depressive episode, adjustment disorder, grief. Do not miss: bipolar disorder, psychotic depression, hypothyroidism, drug or alcohol causes, neurological disease." },
    { answer: "Suicidal plans or intent, psychotic features, not eating or drinking, mania with risk, postpartum onset, dependants at risk." },
    { answer: "Assess risk, exclude organic causes, grade severity, then match treatment to severity and type: therapy, antidepressant, or antimanic treatment." },
    { answer: "A history of mania changes antidepressant use; high risk changes the setting; a medical cause changes the treatment." },
  ],
  twist: {
    change: "Three weeks after starting an SSRI, the same woman has barely slept for four nights, talks rapidly, has spent her savings and says she has been chosen for a special mission.",
    consequence: "This is a manic episode with psychotic features, unmasking bipolar disorder. Stop the antidepressant and arrange urgent psychiatric assessment; she may need an antipsychotic and admission.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain, using the biopsychosocial model, how a long period of stress can lead to a depressive episode.",
      prompt: "Consider biological, psychological and social links.",
      keyPoints: ["Vulnerability: genes, early adversity", "Chronic stress activates the HPA axis", "Raised cortisol impairs neuroplasticity", "Negative thinking and withdrawal from reward", "Loss of social support maintains low mood"],
      model: "Biological and developmental vulnerability sets the threshold. Chronic stress keeps the HPA axis active; raised cortisol and inflammation impair neuroplasticity and monoamine signalling. Psychologically, negative cognitive biases and withdrawal from rewarding activities reduce positive experiences, and social isolation removes support, so low mood is maintained.",
      rule: "Vulnerability plus persistent stress, kept going by withdrawal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old man has stopped eating and drinking. He believes his insides are rotting and that he deserves to die for his sins. He has lost a lot of weight and barely speaks.",
      prompt: "What is the diagnosis and how urgent is it?",
      keyPoints: ["Severe low mood", "Nihilistic and guilty delusions", "Refusing food and fluids", "High suicide and physical risk", "Psychotic depression needing urgent admission"],
      model: "Severe depressive episode with psychotic features. It is an emergency because of suicide risk and dehydration. He needs urgent psychiatric assessment and admission, physical care for dehydration, and treatment with an antidepressant and antipsychotic; electroconvulsive therapy is considered when life is threatened.",
      answerLabel: "Severe depression with psychotic features",
      rule: "Not eating, nihilistic beliefs: psychotic depression.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 52-year-old woman has felt low and slowed down for four months. She has gained weight, feels cold, is constipated and her skin is dry. Pulse 54 per minute.",
      lead: "Which is the most likely cause of her low mood?",
      options: [
        { text: "Hypothyroidism", why: "Correct. Low mood with weight gain, cold intolerance, constipation, dry skin and bradycardia." },
        { text: "Depressive episode", why: "Possible, but the physical features point to an organic cause to exclude first.", errorType: "discrimination" },
        { text: "Cushing syndrome", why: "Weight gain, but with hypertension, bruising and proximal weakness rather than cold intolerance.", errorType: "discrimination" },
        { text: "Adjustment disorder", why: "Needs an identifiable stressor and does not explain the physical signs.", errorType: "knowledge" },
        { text: "Dysthymia", why: "A chronic low-grade disorder lasting years, not four months with physical signs.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Check thyroid function in anyone with low mood, especially with physical features of hypothyroidism.",
      rule: "Low, slow, cold and heavy: check the thyroid.",
    },
    q4: {
      kind: "investigation",
      stem: "A 29-year-old man tells his GP he has felt hopeless for weeks and 'can't see the point any more'.",
      lead: "What is the most important first assessment?",
      options: [
        { text: "Direct questions about suicidal thoughts, plans, intent and protective factors", why: "Correct. Safety comes first and asking does not increase risk." },
        { text: "Thyroid function tests", why: "Useful, but risk must be assessed first.", errorType: "sequencing" },
        { text: "PHQ-9 questionnaire alone", why: "Grades severity but does not assess risk well.", errorType: "application" },
        { text: "Referral for CBT", why: "Treatment comes after assessing risk.", errorType: "sequencing" },
        { text: "Avoid asking about suicide in case it plants the idea", why: "Asking does not increase risk; avoiding it misses danger.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hopelessness is a major risk factor; ask directly and plan care from the answers.",
      rule: "Hopeless? Ask about suicide.",
    },
    q5: {
      kind: "management",
      stem: "A 41-year-old woman with a past episode of mania now has a moderate depressive episode. She is not suicidal.",
      lead: "What is the most appropriate step?",
      options: [
        { text: "Refer to specialist mental health services for treatment of bipolar depression", why: "Correct. Bipolar depression needs specialist treatment, usually with a mood stabiliser or antipsychotic." },
        { text: "Start an SSRI alone and review in six weeks", why: "An antidepressant alone can trigger mania and the review is too late.", errorType: "knowledge" },
        { text: "Guided self-help only", why: "Under-treats bipolar depression and misses the specialist need.", errorType: "threshold" },
        { text: "Start a benzodiazepine", why: "Not a treatment for depression and risks dependence.", errorType: "application" },
        { text: "No action until she becomes suicidal", why: "Waiting increases risk and suffering.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A history of mania changes depression treatment: avoid antidepressant monotherapy and involve specialists.",
      rule: "Past high, now low: think bipolar, refer.",
      safetyCritical: true,
    },
  },
  levels: {
    "Mood regulated by limbic circuits, monoamines, stress hormones and sleep": { beginner: "Brain, stress and sleep set mood" },
    "Stress and vulnerability tip into a depressive episode": { beginner: "Stress pushes mood down" },
    "Dysregulated mood swings up into hypomania or mania (bipolar disorder)": { beginner: "Mood swings too high" },
    "Medical illness, medicines or substances alter mood": { beginner: "Body illness or drugs change mood" },
    "Grief and adjustment: understandable reactions to loss or change": { beginner: "Normal sadness after loss" },
    "Low mood, anhedonia, fatigue, early waking, guilt and hopelessness": { beginner: "Low, no enjoyment, tired" },
    "Elevated or irritable mood, pressured speech, reduced need for sleep, grandiosity": { beginner: "High, fast-talking, little sleep" },
    "Abnormal thyroid function, calcium, glucose or blood count": { beginner: "Blood tests find body causes" },
    "Suicide, self-neglect and risky behaviour": { beginner: "Danger to life and safety" },
  },
  enquiry: {
    opening: "Antidepressants raise serotonin levels within hours, yet people usually take weeks to feel better.",
    questions: [
      {
        question: "Why do antidepressants take weeks to work when their chemical effect is almost immediate?",
        status: "debated",
        answer: {
          beginner: "The medicines may work by slowly helping the brain rewire and see things more positively, rather than by simply topping up a chemical.",
          student: "Explanations include gradual receptor adaptation, increased neuroplasticity and neurogenesis, and early shifts in emotional processing towards positive information that take time to change mood.",
          advanced: "The cognitive neuropsychological account proposes that antidepressants change emotional bias early and mood follows through experience; neuroplasticity accounts focus on growth factor signalling. These are not exclusive and neither is proven as the main mechanism.",
        },
        discriminate: "Does an early change in emotional bias predict who will respond weeks later?",
        limits: "Placebo response is large; measures of mood and bias are indirect.",
        claims: ["PSP-MOO-010"],
      },
    ],
  },
  sources: [S.cg185, S.ng222, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-MOO-010", text: "Regulation of mood by limbic and prefrontal circuits, monoamines, the HPA axis and sleep; biopsychosocial model of depression; features of depressive, hypomanic and manic episodes and psychotic features; bipolar disorder triggers; medical and drug causes of mood change; grief and adjustment disorder; suicide risk factors and complications; theories of delayed antidepressant response. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-MOO-001", text: "Ask directly about suicidal ideation; urgent specialist referral for considerable immediate risk; PHQ-9 below 16 less severe, 16 or more more severe; less severe: least intensive first (guided self-help), no routine antidepressant unless the person prefers; more severe: shared choice, CBT plus antidepressant first in the table, SSRIs first choice for most; review usually within 2 weeks, at 1 week if aged 18 to 25 or suicide concern; at least 6 months of treatment; no response after 4 weeks at therapeutic dose prompts dose increase, switch or combination; augmentation options in specialist care; ECT criteria.", source: "nice-ng222", locator: "Recommendations 1.2.8 to 1.2.12, 1.4.3, 1.5.1 to 1.5.3 and table 1, 1.6.1 and table 2, 1.9.1 to 1.9.6, 1.13.1; terms used (less and more severe depression)", review: "unreviewed" },
    { id: "PSP-MOO-002", text: "Mania: calm low-stimulation setting, consider stopping antidepressants, offer haloperidol, olanzapine, quetiapine or risperidone, then an alternative, then add lithium or valproate; no lamotrigine for mania; ECT for prolonged or severe mania. Bipolar depression: fluoxetine with olanzapine or quetiapine, alternatives olanzapine or lamotrigine, plus psychological therapy. Long term: lithium first line, then an antipsychotic, then valproate combinations under MHRA measures. Lithium baseline tests, level targets and monitoring intervals.", source: "nice-cg185", locator: "Recommendations 1.5.1 to 1.5.13, 1.6.1, 1.6.3, 1.7.5, 1.7.7 to 1.7.10, box 1, 1.10.14 to 1.10.21, 1.10.24", review: "unreviewed" },
    { id: "PSP-MOO-020", text: "Suicide risk assessment with safeguarding; mood history, past highs and PHQ-9; thyroid function, blood count, glucose, calcium, renal and liver function; medication and substance review; neurological assessment; specialist assessment; urgent crisis referral and safety planning; guided self-help, behavioural activation and CBT for less severe depression; therapy plus an SSRI for more severe depression with early review; stopping antidepressants and urgent referral in mania, antipsychotics and lithium under specialist care; treating organic causes; home treatment, admission, ECT and mental health law. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
