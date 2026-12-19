import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fibromyalgia. Fast-pass teaching draft, not clinically reviewed.
 * Mechanism built on a biopsychosocial model; uncertain links are marked.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const fibromyalgia: TopicPage = {
  slug: "fibromyalgia",
  vignette: {
    text:
      "A 42-year-old woman has had pain all over her body for more than a year: neck, back, both arms and both legs. She wakes unrefreshed however long she sleeps, struggles to concentrate at work and feels exhausted. Light pressure on many places hurts. Her joints are not swollen, her strength is normal and her blood tests, including inflammatory markers and thyroid function, are normal. The pain began after a stressful divorce and a bout of flu.",
    question: "Why can she feel widespread pain when her joints and muscles show no damage?",
    reveal:
      "Fibromyalgia. The pain-processing system in the spinal cord and brain has become more sensitive (central sensitisation), so ordinary signals are felt as pain, with fatigue, poor sleep and cognitive symptoms. Diagnosis is clinical after excluding other causes. Management centres on explanation, graded exercise and psychological approaches, with selected medicines; long-term opioids are avoided.",
  },
  summary: {
    beginner:
      "Fibromyalgia is long-lasting pain across much of the body, with tiredness, poor sleep and trouble concentrating. The muscles and joints are not damaged; instead, the nervous system turns the volume of pain signals up. The pain is real. Understanding the condition, gentle regular exercise and help with sleep, stress and mood are the main treatments.",
    student:
      "Fibromyalgia: chronic widespread pain for at least three months with fatigue, unrefreshing sleep and cognitive difficulty ('fibro fog'), not better explained by another condition. Mechanism is central sensitisation (amplified central pain processing) within a biopsychosocial model. Examination shows tenderness without synovitis or weakness; full blood count (FBC), erythrocyte sedimentation rate (ESR), C-reactive protein (CRP), thyroid function, calcium, creatine kinase (CK) and vitamin D are used to exclude mimics, without repeated testing. Management: validation and education, graded aerobic exercise, psychological therapy (cognitive behavioural therapy or acceptance and commitment therapy), sleep hygiene, and consideration of an antidepressant such as amitriptyline or duloxetine. Avoid starting opioids.",
    advanced:
      "Fibromyalgia is now framed as nociplastic pain: altered nociception without evidence of tissue or nerve damage. Functional imaging and quantitative sensory testing show augmented processing and reduced descending inhibition, but no biomarker exists. It coexists with inflammatory arthritis, lupus and other conditions, in which it inflates disease activity scores and can lead to overtreatment. Small fibre neuropathy has been found in a subset, and its significance is debated.",
  },
  normal: {
    beginner: "Pain is an alarm. Normally it goes off only when something is being damaged, and the brain can turn it down.",
    student:
      "Nociceptor signals pass through the dorsal horn to the thalamus and cortex. Descending pathways from the brainstem (serotonin and noradrenaline) inhibit dorsal horn transmission, so the felt intensity of pain depends on central modulation as well as the stimulus.",
    advanced: "Pain perception is shaped by attention, mood, expectation and sleep; slow-wave sleep deprivation alone can lower pain thresholds in healthy volunteers.",
  },
  keyPoints: [
    "Chronic widespread pain with fatigue, unrefreshing sleep and poor concentration, with normal tests: think fibromyalgia.",
    "The pain is real: the nervous system amplifies pain signals (central sensitisation).",
    "Exclude mimics once (inflammatory markers, thyroid, CK, calcium), then avoid repeated investigation.",
    "Explanation, graded exercise and psychological therapy are the core of management.",
    "Do not start opioids, gabapentinoids, NSAIDs or paracetamol; consider an antidepressant such as amitriptyline or duloxetine.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Predisposition plus physical or emotional stressors",
      why: {
        beginner: "Genes, past hard experiences, illness, injury or stress can set it off.",
        student: "Female sex, family history, childhood adversity, other chronic pain, infection, trauma and psychosocial stress are associated; none is necessary.",
      },
      claims: ["MSK-FM-010"],
    },
    {
      id: "stress-axis",
      kind: "process",
      label: "Altered stress response and disturbed sleep",
      from: [{ id: "trigger", verb: "dysregulate", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The body's stress system and sleep get out of balance.",
        student: "Altered hypothalamic-pituitary-adrenal and autonomic responses and loss of restorative deep sleep are described; whether they cause or follow the pain is uncertain.",
      },
      claims: ["MSK-FM-010"],
    },
    {
      id: "sensitisation",
      kind: "process",
      label: "Central sensitisation and weaker descending inhibition",
      from: [
        { id: "trigger", verb: "persistent input drives", type: "causes" },
        { id: "stress-axis", verb: "amplifies", type: "worsens" },
      ],
      predict: "If the brain's pain brakes are weaker, how would light pressure on the skin feel?",
      why: {
        beginner: "The nervous system turns up the volume on pain and loses some of its ability to turn it down.",
        student: "Dorsal horn and brain pain networks become hyperexcitable; descending serotonergic and noradrenergic inhibition is reduced. This is the basis for using drugs that boost these transmitters.",
      },
      claims: ["MSK-FM-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Chronic widespread pain and tenderness",
      from: [{ id: "sensitisation", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Pain in many parts of the body, and pressing on the skin or muscles hurts more than it should.",
        student: "Widespread pain lasting at least three months, with hyperalgesia and allodynia; diffuse tenderness on examination with no synovitis.",
      },
      claims: ["MSK-FM-010"],
    },
    {
      id: "fatigue",
      kind: "symptom",
      label: "Fatigue, unrefreshing sleep, cognitive difficulty",
      from: [{ id: "stress-axis", verb: "shows as", type: "causes" }],
      why: "Exhaustion, waking unrefreshed and problems with memory and concentration are often as disabling as the pain.",
      claims: ["MSK-FM-010"],
    },
    {
      id: "normal-tests",
      kind: "lab",
      label: "Normal inflammatory markers, CK and thyroid function",
      from: [{ id: "sensitisation", verb: "is not shown by tissue tests, so", type: "reveals" }],
      why: {
        beginner: "Blood tests are normal because the joints and muscles are not inflamed or damaged.",
        student: "Normal ESR, CRP, CK, calcium and TSH; abnormal results point to another or additional diagnosis.",
      },
      claims: ["MSK-FM-010", "MSK-FM-020"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Fear-avoidance, deconditioning and low mood",
      from: [{ id: "pain", verb: "leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Pain makes people move less and worry more, which makes the body weaker and the pain worse.",
        student: "Avoidance of activity, catastrophising, anxiety and depression feed back to amplify pain; the strength of each link varies between people.",
      },
      claims: ["MSK-FM-010"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Disability, work loss and harm from medicines",
      from: [
        { id: "cycle", verb: "results in", type: "risk" },
        { id: "fatigue", verb: "adds to", type: "worsens" },
      ],
      why: "Loss of work and social roles, and dependence or adverse effects from opioids and gabapentinoids, which offer little benefit in this condition.",
      claims: ["MSK-FM-020"],
    },
  ],
  mindMap: [
    { label: "Core features", items: ["Widespread pain", "Fatigue", "Unrefreshing sleep", "Cognitive difficulty", "Tenderness"] },
    { label: "Associated", items: ["Irritable bowel syndrome", "Headache", "Anxiety and depression", "Bladder pain", "Temporomandibular pain"] },
    { label: "Exclude", items: ["Hypothyroidism", "Inflammatory arthritis", "Polymyalgia rheumatica", "Myositis", "Vitamin D deficiency", "Hypercalcaemia"] },
    { label: "Non-drug treatment", items: ["Education", "Graded exercise", "CBT or ACT", "Sleep hygiene", "Pacing"] },
    { label: "Medicines", items: ["Amitriptyline", "Duloxetine", "Avoid starting opioids"] },
  ],
  presentation: {
    symptoms: [
      { text: "Widespread pain on both sides, above and below the waist, for at least three months", node: "pain", presents: ["muscle-pain-myalgia", "pain-management-acute-and-chronic"], claims: ["MSK-FM-010"] },
      { text: "Fatigue and unrefreshing sleep", node: "fatigue", presents: ["fatigue", "sleep-problems"] },
      { text: "Poor memory and concentration; low mood or anxiety", node: "cycle", presents: ["altered-mood"] },
      { text: "Other persistent bodily symptoms such as bowel upset or headache", node: "stress-axis", presents: ["medically-unexplained-symptoms-presentation"] },
    ],
    signs: [
      { text: "Diffuse tenderness to light pressure", node: "pain" },
      { text: "No joint swelling, normal strength and normal neurological examination", node: "normal-tests" },
    ],
    labs: [
      { text: "Normal FBC, ESR, CRP, CK, calcium and TSH", node: "normal-tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the pain pattern, sleep, mood and function, and a full examination",
        shows: {
          beginner: "The diagnosis comes mainly from the story and examination.",
          student: "Widespread pain with fatigue and sleep disturbance; look for synovitis, rash, weakness or neurological signs that suggest another diagnosis. Screen for depression and anxiety.",
        },
        node: "pain",
        claims: ["MSK-FM-001"],
      },
      { test: "FBC, ESR, CRP, renal and liver function, calcium, CK, TSH, vitamin D", shows: "Excludes inflammatory, metabolic and muscle disease. Avoid repeated or extensive testing once normal.", node: "normal-tests", claims: ["MSK-FM-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis using a widespread pain and symptom severity assessment", shows: "Confirms the pattern; tender point counting is no longer required.", node: "pain", claims: ["MSK-FM-020"] },
    ],
    definitive: [
      { test: "Targeted tests only for red flags or abnormal findings (for example autoantibodies with a rash or synovitis)", shows: "Detects a coexisting or alternative diagnosis.", node: "normal-tests", claims: ["MSK-FM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Give a clear diagnosis and explanation that the pain is real and caused by sensitised pain processing, not damage; agree shared goals", claims: ["MSK-FM-001"] },
    ],
    firstLine: [
      { action: "A supervised group exercise programme and staying physically active, with pacing; sleep hygiene", claims: ["MSK-FM-001", "MSK-FM-020"] },
      { action: "Psychological therapy such as cognitive behavioural therapy or acceptance and commitment therapy; treat coexisting depression or anxiety", claims: ["MSK-FM-001", "MSK-FM-020"] },
    ],
    definitive: [
      { action: "Consider an antidepressant (for example amitriptyline at night or duloxetine) after discussing benefits and harms; review effect", claims: ["MSK-FM-001"] },
    ],
    escalation: [
      { action: "Do not start opioids, gabapentinoids or other antiepileptics, NSAIDs, paracetamol, benzodiazepines, antipsychotics or trigger point injections; plan careful reduction if already taking them. Refer to a multidisciplinary pain service if function remains poor", claims: ["MSK-FM-001", "MSK-FM-020"] },
    ],
  },
  reasoning: [
    { answer: "Pain signals are modulated by the spinal cord and brain, which can turn them up or down." },
    { answer: "Central sensitisation with weaker descending inhibition amplifies pain, influenced by stress, sleep and mood." },
    { answer: "Widespread pain, fatigue, poor sleep and cognitive difficulty, sustained by avoidance and low mood." },
    { answer: "Chronic widespread pain and tenderness with normal examination and tests." },
    { answer: "Hypothyroidism, polymyalgia rheumatica, inflammatory arthritis, lupus, myositis or statin myopathy, vitamin D deficiency, depression, malignancy." },
    { answer: "Weight loss, fever, joint swelling, rash, true weakness, raised markers or abnormal neurology suggest another diagnosis." },
    { answer: "Explain, move, address sleep and mood, and use medicines sparingly; the aim is function, not zero pain." },
    { answer: "A new objective finding needs investigation; coexisting depression needs its own treatment; failure of primary care measures warrants a pain service." },
  ],
  twist: {
    change: "A 68-year-old with new widespread aching has marked morning stiffness of the shoulders and hips and a raised ESR.",
    consequence: "Raised inflammatory markers and age over 50 point to polymyalgia rheumatica, not fibromyalgia. Fibromyalgia is diagnosed only when tests are normal and no other condition explains the symptoms.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a person can feel widespread pain when the tissues are not damaged.",
      prompt: "Think about the volume control for pain.",
      keyPoints: ["Pain depends on central processing, not only on tissue input", "Dorsal horn and brain become hyperexcitable", "Descending inhibition is reduced", "Ordinary input is felt as pain: hyperalgesia and allodynia"],
      model: "In central sensitisation the spinal cord and brain amplify incoming signals and the descending pathways that normally dampen pain are weaker. Ordinary touch and pressure are then felt as painful, so pain spreads widely without tissue damage.",
      rule: "The alarm is too sensitive, not the house on fire.",
    },
    q2: {
      kind: "recognition",
      stem: "A 38-year-old has 18 months of pain all over, exhaustion, unrefreshing sleep and poor concentration. Examination shows widespread tenderness only. FBC, ESR, CRP, CK and TSH are normal.",
      prompt: "What is the diagnosis and the first step in management?",
      keyPoints: ["Chronic widespread pain", "Fatigue, sleep and cognitive symptoms", "Normal examination and tests", "Explain the diagnosis and start exercise"],
      model: "Fibromyalgia. Give a clear explanation that validates the pain, then start graded exercise with support for sleep and mood.",
      answerLabel: "Fibromyalgia; explain and exercise",
      rule: "Name it, explain it, move.",
    },
    q3: {
      kind: "management",
      stem: "A woman with fibromyalgia asks for something stronger for her pain. She is already doing a graded exercise programme.",
      lead: "Which medicine is most appropriate to consider?",
      options: [
        { text: "An antidepressant such as amitriptyline or duloxetine", why: "Correct. Acts on descending inhibition and can help pain and sleep in some people." },
        { text: "Modified-release morphine", why: "Opioids offer little benefit and cause dependence and harm in this condition.", errorType: "knowledge" },
        { text: "Oral prednisolone", why: "There is no inflammation to suppress.", errorType: "mechanism" },
        { text: "Regular high-dose naproxen", why: "NSAIDs target peripheral inflammation, which is absent; harms outweigh benefit long term.", errorType: "mechanism" },
        { text: "Methotrexate", why: "A disease-modifying drug for inflammatory arthritis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Medicines are an adjunct to education, exercise and psychological therapy.",
      rule: "Fibromyalgia: no steroids, no opioids.",
    },
    q4: {
      kind: "investigation",
      stem: "A patient with suspected fibromyalgia has had normal FBC, ESR, CRP, CK, calcium and TSH. She asks for MRI of her whole spine and more blood tests.",
      lead: "What is the best approach?",
      options: [
        { text: "Explain the diagnosis and avoid further tests unless new features appear", why: "Correct. Repeated testing reinforces illness worry and finds incidental abnormalities." },
        { text: "Arrange whole-spine MRI", why: "No red flags; incidental findings cause harm.", errorType: "application" },
        { text: "Repeat all blood tests monthly", why: "No value without new features.", errorType: "application" },
        { text: "Check an antinuclear antibody without symptoms of connective tissue disease", why: "Low-titre positives are common and mislead.", errorType: "reading" },
        { text: "Refer for muscle biopsy", why: "Muscle is normal; CK is normal.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Investigate once to exclude mimics, then focus on management; reassess if objective features develop.",
      rule: "Test once, then treat.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which finding in a patient with widespread pain makes fibromyalgia the least likely sole explanation?",
      lead: "Choose one.",
      options: [
        { text: "Swelling of several small joints of the hands", why: "Correct. Synovitis is objective evidence of inflammatory arthritis." },
        { text: "Unrefreshing sleep", why: "Typical of fibromyalgia.", errorType: "discrimination" },
        { text: "Tenderness to light pressure at many sites", why: "Typical of fibromyalgia.", errorType: "discrimination" },
        { text: "Coexisting irritable bowel syndrome", why: "Commonly associated.", errorType: "knowledge" },
        { text: "Difficulty concentrating", why: "Common in fibromyalgia.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Objective signs (synovitis, weakness, rash, raised markers) point to another or additional diagnosis.",
      rule: "Signs mean look further.",
    },
  },
  levels: {
    "Predisposition plus physical or emotional stressors": { beginner: "Genes, stress or illness set it off" },
    "Altered stress response and disturbed sleep": { beginner: "Stress system and sleep go out of balance" },
    "Central sensitisation and weaker descending inhibition": { beginner: "The nervous system turns pain up" },
    "Chronic widespread pain and tenderness": { beginner: "Pain all over" },
    "Fatigue, unrefreshing sleep, cognitive difficulty": { beginner: "Tiredness, poor sleep, foggy thinking" },
    "Normal inflammatory markers, CK and thyroid function": { beginner: "Blood tests are normal" },
    "Fear-avoidance, deconditioning and low mood": { beginner: "Moving less and feeling low" },
    "Disability, work loss and harm from medicines": { beginner: "Life and work are affected" },
  },
  enquiry: {
    opening: "Fibromyalgia has no blood test or scan, which has led some to doubt it. Research is looking for a biological marker.",
    questions: [
      {
        question: "Is small fibre neuropathy part of the cause of fibromyalgia?",
        status: "debated",
        answer: {
          beginner: "Some people with fibromyalgia have fewer tiny nerve endings in their skin. Scientists do not yet know whether this causes the pain.",
          student: "Skin biopsies show reduced small nerve fibre density in a proportion of people with fibromyalgia; it may mark a subgroup with a peripheral contribution.",
          advanced: "Findings vary between studies and the reduction is not specific; it could be a consequence of the condition or an overlapping disorder. It does not yet change diagnosis or treatment.",
        },
        discriminate: "Do patients with reduced fibre density respond differently to treatments than those without?",
        limits: "Small studies, inconsistent methods and lack of matched controls with other chronic pain conditions.",
        claims: ["MSK-FM-010"],
      },
    ],
  },
  sources: [S.ng193, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-FM-010", text: "Biopsychosocial model of fibromyalgia: predisposing and precipitating factors, altered stress response and sleep (uncertain causal direction), central sensitisation and reduced descending serotonergic and noradrenergic inhibition, nociplastic pain, fear-avoidance and mood links (variable), clinical features and differentials, and research on small fibre neuropathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-FM-001", text: "NICE NG193 (chronic primary pain, pain for more than 3 months): offer a person-centred assessment of how the pain affects life and how life affects the pain, and agree a care and support plan; be sensitive when giving normal results. Offer a supervised group exercise programme and encourage staying active; consider acceptance and commitment therapy or CBT for pain; consider a single course of acupuncture in set conditions; do not offer biofeedback, TENS, ultrasound or interferential therapy. Consider an antidepressant (amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine or sertraline) in adults after discussing benefits and harms. Do not start antiepileptics including gabapentinoids, antipsychotics, benzodiazepines, corticosteroid or local anaesthetic trigger point injections, ketamine, NSAIDs, opioids or paracetamol; if already taking them, review and agree a plan to continue or reduce safely.", source: "nice-ng193", locator: "Recommendations 1.1.1 to 1.1.23 and 1.2.1 to 1.2.11", review: "unreviewed" },
    { id: "MSK-FM-020", text: "Diagnostic criteria for fibromyalgia and the limited set of tests to exclude mimics (FBC, ESR, CRP, renal and liver function, calcium, CK, TSH, vitamin D); sleep hygiene; treatment of coexisting depression or anxiety; multidisciplinary pain service referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
