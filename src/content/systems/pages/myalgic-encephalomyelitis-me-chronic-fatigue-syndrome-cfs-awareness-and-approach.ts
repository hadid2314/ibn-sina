import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Myalgic encephalomyelitis / chronic fatigue syndrome (awareness and approach). Fast-pass teaching draft, not clinically reviewed.
 * The cause is unknown. Mechanism shows proposed biological processes and psychosocial influences, with uncertain links marked.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const myalgicEncephalomyelitisMeChronicFatigueSyndromeCfsAwarenessAndApproach: TopicPage = {
  slug: "myalgic-encephalomyelitis-me-chronic-fatigue-syndrome-cfs-awareness-and-approach",
  vignette: {
    text:
      "A 29-year-old nurse had glandular fever eight months ago and has never recovered. She is exhausted in a way that sleep does not fix. After a short shopping trip she is fine on the day but the next day is bedbound for three days with aching muscles, a sore throat and difficulty finding words. Standing in a queue makes her dizzy and her heart race. She has had to stop work. Her examination and blood tests, including thyroid function, are normal.",
    question: "Why does a modest effort make her much worse a day later, and why might 'pushing through' be the wrong advice?",
    reveal:
      "Myalgic encephalomyelitis / chronic fatigue syndrome (ME/CFS). The hallmark is post-exertional malaise: a delayed worsening of symptoms after physical, mental or emotional effort that is out of proportion to the effort. The cause is not known. Diagnosis is clinical after excluding other conditions; management centres on belief and validation, energy management within individual limits, symptom control and support, not fixed increases in exercise.",
  },
  summary: {
    beginner:
      "ME/CFS is a long-term illness that causes severe tiredness which rest does not cure, and a crash after doing more than the body can manage, often the next day. People also have poor sleep, problems thinking and concentrating, and often pain and dizziness. The cause is not yet known. There is no cure, but learning to manage energy and getting the right support can help.",
    student:
      "ME/CFS is a chronic, fluctuating condition characterised by debilitating fatigue not relieved by rest, post-exertional malaise (PEM), unrefreshing sleep and cognitive difficulty ('brain fog'), often with orthostatic intolerance, pain and sensitivity to light, sound or touch. Severity ranges from mild to very severe (bedbound, dependent on others). It often follows an infection. Diagnosis is clinical, made when core symptoms persist for at least 3 months and are not explained by another condition, after a limited set of tests to exclude alternatives. Current UK teaching: believe and validate the person; energy management (pacing) within their limits; do not offer graded exercise therapy based on fixed incremental increases; cognitive behavioural therapy (CBT) may be offered to help manage symptoms and distress but is not a cure; manage sleep, pain and orthostatic symptoms; specialist ME/CFS service involvement; tailored care for severe disease.",
    advanced:
      "No biomarker exists. Studies report immune, autonomic, endocrine and cellular energy metabolism differences, but findings are inconsistent and causality is unproven. Historically the condition was framed by some as mainly perpetuated by beliefs and deconditioning; this view and the trials behind graded exercise are disputed, and patient groups report harm from exercise programmes that ignore PEM. Overlap with long COVID has renewed research. Psychosocial factors influence coping and disability, as in any chronic illness, without implying the illness is psychological.",
  },
  normal: {
    beginner: "Normally, after effort we feel tired, rest, and recover by the next day, with more stamina over time if we keep active.",
    student:
      "Exercise raises demand for ATP; aerobic metabolism, autonomic adjustments of heart rate and blood pressure, and immune responses return to baseline after rest. Training increases capacity.",
    advanced: "Recovery after exertion involves restoration of muscle energy stores, clearance of metabolites and resolution of exercise-induced inflammatory signalling.",
  },
  keyPoints: [
    "Hallmark: post-exertional malaise, a delayed and disproportionate worsening after effort.",
    "Core features: fatigue not relieved by rest, PEM, unrefreshing sleep, cognitive difficulty; persisting at least 3 months for diagnosis.",
    "Cause unknown; often follows infection. Exclude other conditions with a limited set of tests.",
    "Energy management (pacing) within individual limits; no fixed incremental graded exercise.",
    "Believe the person; severe ME needs tailored care, often at home.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Infection or other stressor in a susceptible person",
      why: {
        beginner: "It often starts after an infection such as glandular fever or COVID-19, sometimes after other stresses.",
        student: "Onset frequently follows viral infection (Epstein-Barr virus, enteroviruses, SARS-CoV-2); genetic susceptibility is suggested by family clustering. Many people have no clear trigger.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "biology",
      kind: "process",
      label: "Persistent immune and autonomic changes (proposed)",
      from: [{ id: "trigger", verb: "may set off", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Scientists think the immune and automatic nervous systems may not settle after the trigger, but this is not proven.",
        student: "Reported findings include altered immune cell function, autoantibodies and autonomic dysfunction; results vary between studies and no single process is established.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "energy",
      kind: "process",
      label: "Impaired recovery after exertion (mechanism debated)",
      from: [{ id: "biology", verb: "may lead to", type: "causes" }],
      uncertain: true,
      predict: "If recovery from effort is impaired, when would you expect symptoms to be worst: during the effort or a day later?",
      why: {
        beginner: "The body seems unable to recover normally after effort, but why is not known.",
        student: "Altered cellular energy metabolism and reduced performance on repeated exercise testing have been reported; how these relate to symptoms is unclear.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "pem",
      kind: "symptom",
      label: "Post-exertional malaise",
      from: [{ id: "energy", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A crash in symptoms after doing too much, often starting hours to a day later and lasting days or longer.",
        student: "Delayed, disproportionate worsening after physical, cognitive or emotional effort, with slow recovery; the defining feature that separates ME/CFS from other fatigue.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "core",
      kind: "symptom",
      label: "Fatigue, unrefreshing sleep and cognitive difficulty",
      from: [{ id: "biology", verb: "is associated with", type: "causes" }],
      why: {
        beginner: "Deep tiredness that rest does not fix, waking unrefreshed and 'brain fog'.",
        student: "Fatigue that limits activity well below previous levels; sleep disturbance; slowed thinking, poor memory and word-finding; pain, sore throat and tender nodes are common.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "orthostatic",
      kind: "sign",
      label: "Orthostatic intolerance",
      from: [{ id: "biology", verb: "may show as", type: "causes" }],
      uncertain: true,
      why: "Dizziness, palpitations or worse symptoms on standing; some people meet criteria for postural tachycardia. An active stand test can show a heart rate rise.",
      claims: ["GM-CFS-010", "GM-CFS-001", "GM-CFS-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Routine tests normal",
      from: [{ id: "biology", verb: "is not detected by", type: "reveals" }],
      why: {
        beginner: "Standard blood tests are normal; they are done to look for other illnesses.",
        student: "No diagnostic test; abnormal results suggest an alternative or additional diagnosis.",
      },
      claims: ["GM-CFS-001", "GM-CFS-020"],
    },
    {
      id: "pushcrash",
      kind: "process",
      label: "Push-crash cycles, distress and isolation",
      from: [{ id: "pem", verb: "when limits are exceeded drives", type: "worsens" }],
      uncertain: true,
      why: {
        beginner: "Doing too much on good days leads to crashes, and the illness can cause low mood and loneliness.",
        student: "Overexertion followed by prolonged crashes; disbelief, loss of work and isolation cause distress. Psychological factors affect coping, as in any long-term illness; their role in maintaining ME/CFS is debated.",
      },
      claims: ["GM-CFS-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Severe ME: housebound or bedbound",
      from: [{ id: "pushcrash", verb: "can progress to", type: "risk" }],
      why: "Severe and very severe ME bring dependence for daily care, extreme sensory sensitivity, difficulty eating and swallowing, pressure damage and contractures, and risk of nutritional deficiency.",
      claims: ["GM-CFS-020"],
    },
  ],
  mindMap: [
    { label: "Core features", items: ["Debilitating fatigue", "Post-exertional malaise", "Unrefreshing sleep", "Cognitive difficulty"] },
    { label: "Other common", items: ["Orthostatic intolerance", "Pain", "Sensory sensitivity", "Sore throat", "Temperature intolerance"] },
    { label: "Exclude", items: ["Anaemia", "Hypothyroidism", "Diabetes", "Coeliac disease", "Depression", "Sleep apnoea", "Inflammatory disease"] },
    { label: "Approach", items: ["Believe and validate", "Energy management", "Symptom control", "CBT for coping", "Specialist service"] },
    { label: "Avoid", items: ["Fixed incremental graded exercise", "Telling the person to push through", "Disbelief"] },
  ],
  presentation: {
    symptoms: [
      { text: "Debilitating fatigue not relieved by rest", node: "core", presents: ["fatigue"], claims: ["GM-CFS-010"] },
      { text: "Delayed crash after activity (post-exertional malaise)", node: "pem", claims: ["GM-CFS-010"] },
      { text: "Unrefreshing sleep", node: "core", presents: ["sleep-problems"] },
      { text: "Brain fog: poor concentration, memory and word-finding", node: "core", presents: ["memory-loss"] },
      { text: "Muscle and joint pain, headache, sore throat", node: "core", presents: ["muscle-pain-myalgia", "sore-throat"] },
      { text: "Dizziness and palpitations on standing", node: "orthostatic", presents: ["dizziness", "palpitations"] },
    ],
    signs: [
      { text: "Usually a normal examination", node: "tests" },
      { text: "Heart rate rise on standing in some people", node: "orthostatic" },
    ],
    labs: [
      { text: "FBC, inflammatory markers, renal, liver and thyroid function, glucose, calcium, CK, coeliac serology all normal", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history (pattern of PEM, sleep, cognition, function, mood) and examination including lying and standing blood pressure and heart rate",
        shows: {
          beginner: "The diagnosis rests mainly on the story, especially the crash after effort.",
          student: "Establishes core features and severity, identifies orthostatic intolerance, and looks for red flags or features of another condition.",
        },
        node: "pem",
        claims: ["GM-CFS-001"],
      },
      { test: "Urinalysis, FBC, urea and electrolytes, liver and thyroid function, ESR or plasma viscosity, CRP, calcium and phosphate, HbA1c, ferritin, coeliac screen and creatine kinase", shows: "Excludes anaemia, inflammation, endocrine, metabolic and muscle disease.", node: "tests", claims: ["GM-CFS-001"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis when core symptoms persist for at least 3 months and are not better explained by another condition", shows: "Confirms the pattern; suspect earlier and give interim advice to manage activity.", node: "core", claims: ["GM-CFS-001"] },
    ],
    definitive: [
      { test: "Targeted tests only for specific features (for example sleep studies for suspected sleep apnoea)", shows: "Identifies alternative or coexisting conditions without a broad search.", node: "tests", claims: ["GM-CFS-001", "GM-CFS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Believe and validate the person; explain that the condition is recognised and the cause is not yet known; while awaiting diagnosis advise managing activity within limits rather than pushing through", claims: ["GM-CFS-001"] },
    ],
    firstLine: [
      { action: "Energy management (pacing): identify a sustainable activity level including cognitive load, plan rest, avoid boom-and-bust; adjust over time with flexibility", claims: ["GM-CFS-001"] },
      { action: "Symptom management: sleep advice, pain management, orthostatic intolerance measures, attention to diet and hydration; treat coexisting depression or anxiety", claims: ["GM-CFS-001", "GM-CFS-020"] },
    ],
    definitive: [
      { action: "Specialist ME/CFS team care plan; CBT may be offered to support coping and reduce distress, not as a cure; do not offer graded exercise therapy based on fixed incremental increases", claims: ["GM-CFS-001"] },
      { action: "Support with work, education and benefits; reasonable adjustments", claims: ["GM-CFS-001", "GM-CFS-020"] },
    ],
    escalation: [
      { action: "Severe or very severe ME: home-based care, adjustments for light and sound sensitivity, nutrition and swallowing support, pressure area care; plan hospital admissions to reduce harm", claims: ["GM-CFS-001", "GM-CFS-020"] },
    ],
  },
  reasoning: [
    { answer: "After effort the body recovers with rest, and regular activity builds capacity." },
    { answer: "The cause is unknown; immune, autonomic and energy metabolism changes after a trigger such as infection are proposed but unproven." },
    { answer: "Recovery after exertion is impaired, so effort beyond limits triggers delayed crashes and limits function." },
    { answer: "Fatigue not relieved by rest, post-exertional malaise, unrefreshing sleep and cognitive difficulty, often with orthostatic intolerance and pain." },
    { answer: "Anaemia, hypothyroidism, diabetes, coeliac disease, sleep apnoea, depression, autoimmune or inflammatory disease, malignancy, and medication effects." },
    { answer: "Weight loss, fever, night sweats, focal neurology, joint swelling, abnormal blood tests, and severe disease with poor intake or suicidal thoughts." },
    { answer: "Exclude alternatives, validate, help the person stay within their energy limits, treat symptoms and coordinate support." },
    { answer: "Severity (home-based care for severe ME), children and young people (school and safeguarding considerations), coexisting depression or orthostatic intolerance." },
  ],
  twist: {
    change: "A 45-year-old with persistent fatigue also has low mood, loss of interest in previously enjoyed activities and early morning waking; activity improves rather than worsens her symptoms.",
    consequence: "Without post-exertional malaise and with anhedonia and a depressive sleep pattern, depression is more likely; treat it and reassess.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why fixed, steadily increasing exercise programmes may harm some people with ME/CFS.",
      prompt: "Focus on what happens after effort.",
      keyPoints: ["Post-exertional malaise is a delayed, disproportionate worsening", "Fixed increases ignore day-to-day limits", "Exceeding limits triggers crashes", "The underlying mechanism is unknown, so recovery cannot be assumed to follow training"],
      model: "In ME/CFS effort beyond the person's current limit triggers post-exertional malaise, a delayed and prolonged worsening. A programme that increases activity on a fixed schedule ignores these limits and can repeatedly provoke crashes. Because the mechanism is not understood, the normal training response cannot be assumed.",
      rule: "Respect the envelope; effort has a delayed cost.",
    },
    q2: {
      kind: "recognition",
      stem: "A student has had 5 months of exhausting fatigue since a viral illness. Each time she studies for a full day she is bedbound for two days afterwards. She sleeps long hours but wakes unrefreshed. Examination and screening bloods are normal.",
      prompt: "What is the likely diagnosis and the key management principle?",
      keyPoints: ["Fatigue persisting since infection", "Post-exertional malaise", "Unrefreshing sleep", "Normal tests; energy management within limits"],
      model: "ME/CFS. The core management principle is energy management: identify a sustainable level of physical and cognitive activity and avoid boom-and-bust, with validation and specialist support.",
      answerLabel: "ME/CFS; energy management",
      rule: "Crash after effort: think ME/CFS.",
    },
    q3: {
      kind: "management",
      stem: "A man is diagnosed with ME/CFS. He asks what will help.",
      lead: "Which approach reflects current UK teaching?",
      options: [
        { text: "Energy management within his individual limits", why: "Correct. Pacing to avoid post-exertional malaise is central." },
        { text: "Graded exercise therapy with fixed weekly increases", why: "No longer offered as a treatment; fixed increments risk harm.", errorType: "knowledge" },
        { text: "CBT presented as a cure", why: "CBT may help coping and distress but is not a cure.", errorType: "knowledge" },
        { text: "Complete bed rest indefinitely", why: "Prolonged inactivity causes deconditioning and is not advised unless needed in severe disease.", errorType: "application" },
        { text: "Long-term antiviral therapy", why: "No evidence of benefit for ME/CFS.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Validation, energy management, symptom control and support; CBT only as supportive therapy.",
      rule: "Pace, don't push.",
    },
    q4: {
      kind: "investigation",
      stem: "A 35-year-old has 4 months of fatigue with post-exertional malaise. Examination is normal.",
      lead: "Which is the most appropriate approach to investigation?",
      options: [
        { text: "A limited set of blood tests and urinalysis to exclude other causes", why: "Correct. FBC, inflammatory markers, renal, liver and thyroid function, glucose, calcium, CK, coeliac serology." },
        { text: "Muscle biopsy", why: "Not indicated without objective weakness or raised CK.", errorType: "application" },
        { text: "MRI brain and spine", why: "Not indicated without neurological signs.", errorType: "application" },
        { text: "No tests: diagnose on history alone", why: "Other conditions must be excluded.", errorType: "sequencing" },
        { text: "Repeated Epstein-Barr virus serology", why: "Does not diagnose ME/CFS or change management.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "There is no diagnostic test; investigations exclude alternatives.",
      rule: "Test to exclude, not to confirm.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most helps distinguish ME/CFS from depression in a patient with fatigue?",
      lead: "Choose one.",
      options: [
        { text: "Post-exertional malaise", why: "Correct. A delayed worsening after effort is characteristic of ME/CFS." },
        { text: "Poor concentration", why: "Common to both.", errorType: "discrimination" },
        { text: "Sleep disturbance", why: "Common to both.", errorType: "discrimination" },
        { text: "Normal blood tests", why: "Normal in both.", errorType: "reading" },
        { text: "Feeling low about being unwell", why: "Common in any chronic illness.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In depression activity often improves mood and energy and anhedonia is prominent; in ME/CFS effort triggers delayed crashes. The two can coexist.",
      rule: "Worse a day after effort: think PEM.",
    },
  },
  levels: {
    "Infection or other stressor in a susceptible person": { beginner: "Often starts after an infection" },
    "Persistent immune and autonomic changes (proposed)": { beginner: "Body systems may not settle (unproven)" },
    "Impaired recovery after exertion (mechanism debated)": { beginner: "Recovery after effort is poor" },
    "Post-exertional malaise": { beginner: "A crash after doing too much" },
    "Fatigue, unrefreshing sleep and cognitive difficulty": { beginner: "Exhaustion, poor sleep, brain fog" },
    "Orthostatic intolerance": { beginner: "Dizzy on standing" },
    "Routine tests normal": { beginner: "Blood tests are normal" },
    "Push-crash cycles, distress and isolation": { beginner: "Crashes, worry and loneliness" },
    "Severe ME: housebound or bedbound": { beginner: "Some people become bedbound" },
  },
  enquiry: {
    opening: "Post-exertional malaise defines ME/CFS, yet no one knows what happens in the body during the day after effort.",
    questions: [
      {
        question: "What biological process causes post-exertional malaise?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows yet. Scientists are studying the immune system, nerves controlling blood flow, and how cells make energy.",
          student: "Proposed explanations include immune activation after exertion, autonomic and blood flow abnormalities, and impaired cellular energy metabolism. Each has some supporting findings; none is established as the cause.",
          advanced: "Some studies report reduced performance on a second exercise test 24 hours after the first, which would be an objective marker of PEM, but results are mixed and studies are small. Psychological models that attribute PEM mainly to fear of activity are disputed and do not explain the reported physiological changes. Long COVID cohorts with similar symptoms may allow earlier, prospective study.",
        },
        discriminate: "Do people with ME/CFS show a reproducible fall in exercise capacity on repeat testing a day later that healthy and deconditioned controls do not?",
        limits: "Small studies, varied case definitions, and difficulty including people with severe ME in research.",
        claims: ["GM-CFS-010"],
      },
    ],
  },
  sources: [S.ng206, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-CFS-010", text: "ME/CFS features (fatigue not relieved by rest, post-exertional malaise, unrefreshing sleep, cognitive difficulty, orthostatic intolerance, pain, sensory sensitivity); frequent post-infectious onset; proposed but unproven immune, autonomic and energy metabolism mechanisms; debated role of psychological factors; the dispute over graded exercise; overlap with long COVID; and research on repeat exercise testing. Cause unknown. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-CFS-001", text: "NICE NG206: suspect ME/CFS when the core symptoms (debilitating fatigue, post-exertional malaise, unrefreshing sleep, cognitive difficulties) have persisted for 6 weeks in adults or 4 weeks in children; assess, examine and exclude other diagnoses with urinalysis, FBC, urea and electrolytes, liver and thyroid function, ESR or plasma viscosity, CRP, calcium and phosphate, HbA1c, ferritin, coeliac screen and creatine kinase; while suspected, advise not to push through symptoms and to rest as needed; diagnose when symptoms have persisted for 3 months and are not explained by another condition, and refer to an ME/CFS specialist team; energy management is a self-management strategy, not a cure; do not offer exercise as a cure, generalised exercise programmes or graded exercise therapy with fixed increments, nor the Lightning Process or any medicine or supplement to cure ME/CFS; offer CBT only if the person wants it to support symptom management, explaining it is not curative; orthostatic intolerance medicines only under specialist oversight; assess severe ME/CFS for pressure ulcers, thrombosis and contractures.", source: "nice-ng206", locator: "Recommendations 1.2.2-1.2.6, 1.3.1, 1.4.1-1.4.4, 1.10.1, 1.11.1-1.11.14, 1.12.6-1.12.34", review: "unreviewed" },
    { id: "GM-CFS-020", text: "Targeted investigations such as sleep studies, symptom management detail (sleep, pain, diet), work and education adjustments, and specific care in severe or very severe ME/CFS. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
