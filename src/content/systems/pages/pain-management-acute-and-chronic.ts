import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pain management (acute and chronic): how nociceptive, neuropathic and nociplastic pain arise, and how that guides
 * choice of treatment: multimodal analgesia for acute pain, safe opioid use (renal impairment, toxicity, dependence),
 * neuropathic agents, and a biopsychosocial approach to chronic pain. Teaching draft, not clinically reviewed. No doses:
 * check the current UK reference. Management points have not yet been checked against UK guidance.
 */
export const painManagementAcuteAndChronic: TopicPage = {
  slug: "pain-management-acute-and-chronic",
  vignette: {
    text:
      "A 74-year-old man with chronic kidney disease is on day 2 after an open repair of an incisional hernia. Yesterday he was in severe pain and was given a morphine patient-controlled analgesia (PCA) pump alongside regular paracetamol. This morning he is hard to rouse. Respiratory rate 8 per minute, oxygen saturation 89% on air, pupils pinpoint, heart rate 62 per minute, blood pressure 124/70 mmHg. Creatinine has risen since yesterday.",
    question: "What has caused his drowsiness, and what should be done first?",
    reveal:
      "Opioid toxicity: morphine's active metabolites are cleared by the kidneys and have accumulated in his impaired renal function. Stop the PCA, support airway and breathing with oxygen, and give naloxone titrated to restore adequate breathing (check the dose in the current UK reference), then observe closely because naloxone may wear off before the metabolites clear. Once safe, rebuild his analgesia on a multimodal basis: regular paracetamol, local or regional techniques, and if an opioid is still needed, one less dependent on renal clearance at a reduced dose, chosen with the acute pain team.",
  },
  summary: {
    beginner:
      "Pain is the body's alarm system. Short-lived (acute) pain after an injury or operation usually settles as tissues heal and is best treated by combining several medicines and methods. Pain lasting more than about 3 months (chronic pain) works differently: the nervous system itself becomes oversensitive, so strong painkillers often help little and can cause harm, while movement, psychological approaches and some specific medicines help more.",
    student:
      "Classify the pain: nociceptive (tissue injury or inflammation), neuropathic (lesion or disease of the somatosensory system: burning, shooting, allodynia) or nociplastic (altered central processing without clear tissue or nerve damage, as in fibromyalgia and much chronic primary pain). Acute pain: assess with a pain score and function, treat the cause, and use multimodal analgesia (paracetamol, an NSAID if safe, opioids for severe pain with a laxative and antiemetic, local and regional anaesthesia). Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin, topical capsaicin for localised pain. Chronic primary pain: exercise, psychological therapy (for example CBT or acceptance and commitment therapy), and sometimes an antidepressant; standard UK teaching advises against starting opioids, gabapentinoids or NSAIDs for chronic primary pain. Check doses in the current UK reference.",
    advanced:
      "The WHO analgesic ladder was designed for cancer pain and is a poor model for chronic non-cancer pain. Long-term opioids can cause tolerance, dependence, hypogonadism, immunosuppression and opioid-induced hyperalgesia, and rarely give lasting benefit in chronic non-cancer pain. Gabapentinoids are controlled drugs in the UK because of misuse and respiratory depression with opioids. Renal impairment changes opioid choice because morphine and codeine metabolites accumulate.",
  },
  normal: {
    beginner: "Nerve endings detect damage and send signals to the brain, which decides how much it hurts; the brain can also turn the signal down.",
    student:
      "Nociceptors transduce noxious stimuli; A-delta fibres carry fast sharp pain and C fibres slow burning pain to the dorsal horn, then via the spinothalamic tract to the thalamus and cortex. Descending pathways from the periaqueductal grey and rostral ventromedial medulla (opioid, serotonin and noradrenaline) inhibit dorsal horn transmission.",
    advanced:
      "Pain is an experience shaped by attention, expectation, mood and context, not a direct readout of tissue damage; the same input can be amplified or damped at spinal and cortical levels.",
  },
  keyPoints: [
    "Classify the pain first: nociceptive, neuropathic or nociplastic; the type guides the treatment.",
    "Acute pain: treat the cause and use multimodal analgesia; prescribe a laxative and antiemetic with opioids.",
    "Renal impairment: avoid accumulating opioids such as morphine and codeine, or reduce and monitor closely.",
    "Opioid toxicity: reduced consciousness, slow breathing, pinpoint pupils; naloxone titrated to breathing.",
    "Chronic primary pain: movement, psychological therapies and self-management over escalating medicines.",
  ],
  mechanism: [
    {
      id: "noci",
      kind: "trigger",
      label: "Nociceptors signal tissue damage to the spinal cord and brain",
      why: {
        beginner: "Nerve endings sense damage and send a warning to the brain.",
        student: "Mechanical, thermal and chemical stimuli activate nociceptors; signals cross the dorsal horn synapse and ascend to the thalamus and cortex, under descending control.",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Inflammation sensitises nociceptors (nociceptive pain)",
      from: [{ id: "noci", verb: "is amplified when", type: "worsens" }],
      why: {
        beginner: "Injured, inflamed tissue makes nerve endings more sensitive, so the area is sore to touch and movement.",
        student: "Prostaglandins, bradykinin and other mediators lower nociceptor thresholds (peripheral sensitisation). NSAIDs reduce prostaglandin synthesis; local anaesthetics block transmission; opioids act at spinal and supraspinal receptors.",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Nerve injury makes damaged nerves fire abnormally (neuropathic pain)",
      from: [{ id: "noci", verb: "is distorted when", type: "causes" }],
      why: {
        beginner: "When a nerve itself is damaged, it can send false pain messages that burn or shoot.",
        student: "Ectopic discharge, sodium channel changes and loss of inhibition after nerve injury (diabetic neuropathy, post-herpetic neuralgia, radiculopathy). Responds poorly to simple analgesics; treated with antidepressants that enhance descending inhibition or gabapentinoids.",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Central sensitisation keeps pain going without ongoing damage (nociplastic pain)",
      from: [{ id: "noci", verb: "persists when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Sometimes the nervous system stays on high alert after tissues have healed, so pain continues.",
        student: "Increased dorsal horn excitability, reduced descending inhibition and altered cortical processing, influenced by sleep, mood, stress and fear-avoidance. Basis of much chronic primary pain; why simple analgesics and opioids help little.",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "opioid",
      kind: "process",
      label: "Opioids act on mu receptors, and renal impairment lets metabolites accumulate",
      from: [{ id: "inflam", verb: "is treated, for severe pain, with", type: "causes" }],
      predict: "Why might the same morphine dose that was safe yesterday cause toxicity today after surgery?",
      why: {
        beginner: "Strong painkillers work well for severe short-term pain, but if the kidneys slow down they build up.",
        student: "Mu-agonism reduces transmission and perception but also depresses respiration and gut motility. Morphine-6-glucuronide and morphine-3-glucuronide are renally cleared, as are codeine's metabolites, so acute kidney injury causes accumulation.",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "score",
      kind: "symptom",
      label: "Pain described by site, character, severity and effect on function",
      from: [
        { id: "inflam", verb: "is felt as aching pain, described by", type: "reveals" },
        { id: "neuro", verb: "is felt as burning pain, described by", type: "reveals" },
      ],
      why: {
        beginner: "Asking where, what it feels like, how bad and what it stops the person doing shows what type of pain it is.",
        student: "Nociceptive: localised, aching, worse with movement. Neuropathic: burning, shooting, electric, with numbness, allodynia or a dermatomal pattern. Nociplastic: widespread, with fatigue, poor sleep and low mood. Use pain scores alongside function (can they cough, mobilise, sleep).",
      },
      claims: ["PHP-PMG-010"],
    },
    {
      id: "rr",
      kind: "sign",
      label: "Sedation, slow breathing and pinpoint pupils (opioid toxicity)",
      from: [{ id: "opioid", verb: "in excess shows as", type: "reveals" }],
      why: {
        beginner: "Too much opioid makes people sleepy and breathe slowly.",
        student: "Sedation usually precedes respiratory depression, so sedation scores and respiratory rate are monitored with opioid infusions and PCA. Renal function, age and other sedatives raise risk.",
      },
      claims: ["PHP-PMG-010", "PHP-PMG-020"],
    },
    {
      id: "harms",
      kind: "complication",
      label: "Respiratory arrest, delirium, dependence, or disabling chronic pain",
      from: [
        { id: "opioid", verb: "can cause", type: "risk" },
        { id: "central", verb: "can lead to", type: "risk" },
      ],
      why: "Opioid toxicity can cause respiratory arrest and delirium; long-term opioids and gabapentinoids risk dependence, falls and overdose; NSAIDs cause gastrointestinal bleeding and acute kidney injury; poorly controlled acute pain impairs coughing and mobilising and may increase the risk of persistent post-surgical pain.",
      claims: ["PHP-PMG-010"],
    },
  ],
  mindMap: [
    { label: "Nociceptive", items: ["Post-operative pain", "Fractures and soft tissue injury", "Osteoarthritis", "Inflammatory arthritis", "Visceral pain (colic, ischaemia)"] },
    { label: "Neuropathic", items: ["Diabetic neuropathy", "Post-herpetic neuralgia", "Trigeminal neuralgia", "Radiculopathy (sciatica)", "Post-stroke pain"] },
    { label: "Nociplastic and chronic primary", items: ["Fibromyalgia", "Chronic widespread pain", "Chronic primary low back pain", "Irritable bowel syndrome"] },
    { label: "Treatments", items: ["Paracetamol", "NSAIDs (with cautions)", "Opioids (short term, lowest effective)", "Amitriptyline, duloxetine", "Gabapentin, pregabalin", "Local and regional anaesthesia", "Exercise, CBT, pain management programmes"] },
    { label: "Red flags", items: ["Opioid toxicity", "Pain out of proportion (ischaemia, compartment syndrome)", "Cauda equina symptoms", "Weight loss or night pain (cancer)", "Fever with back pain"] },
    { label: "Key checks", items: ["Pain and function scores", "Sedation score and respiratory rate", "Renal function", "Medicines review including over-the-counter", "Mood and sleep"] },
  ],
  presentation: {
    symptoms: [
      { text: "Site, onset, character, radiation, timing, severity and what it stops the person doing", node: "score" },
      { text: "Burning or shooting pain with numbness or pins and needles", node: "neuro", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Widespread pain with fatigue, poor sleep and low mood", node: "central", presents: ["fatigue", "sleep-problems", "altered-mood"] },
      { text: "Current and previous analgesics, over-the-counter use, effect and side effects, misuse", node: "opioid", presents: ["substance-misuse"] },
      { text: "Night pain, weight loss, fever, or new weakness or bladder change", node: "harms", presents: ["back-pain", "weight-loss"], claims: ["PHP-PMG-020"] },
    ],
    signs: [
      { text: "Tenderness, swelling and pain on movement at the injured site", node: "inflam", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Allodynia, sensory loss in a nerve or dermatomal distribution", node: "neuro" },
      { text: "Drowsiness, slow breathing, pinpoint pupils", node: "rr", presents: ["decreased-loss-of-consciousness"] },
      { text: "Confusion in an older person on new analgesics", node: "harms", presents: ["confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Rising creatinine or reduced eGFR (accumulation of opioids, NSAID harm)", node: "opioid", claims: ["PHP-PMG-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pain assessment: score at rest and on movement, function, and pain type",
        shows: {
          beginner: "Measures how bad the pain is and what it stops the person doing.",
          student: "Guides choice and response to treatment; use validated tools in people with cognitive impairment or who cannot self-report.",
        },
        node: "score",
        claims: ["PHP-PMG-001", "PHP-PMG-020"],
      },
      { test: "Sedation score, respiratory rate and oxygen saturation on opioids", shows: "Early warning of opioid toxicity; sedation tends to come before respiratory depression.", node: "rr", claims: ["PHP-PMG-020"] },
      { test: "Renal and liver function", shows: "Determines safe choice and dose of opioids, NSAIDs, gabapentinoids and paracetamol.", node: "opioid", claims: ["PHP-PMG-020"] },
    ],
    confirmatory: [
      { test: "Investigations for the cause where indicated (imaging, inflammatory markers)", shows: "A treatable cause or red flag condition; avoid routine imaging in non-specific chronic pain.", node: "inflam", claims: ["PHP-PMG-001", "PHP-PMG-020"] },
      { test: "Screening tools for neuropathic features; mood and sleep assessment", shows: "Neuropathic components; depression and anxiety that amplify pain.", node: "central", claims: ["PHP-PMG-001", "PHP-PMG-020"] },
    ],
    definitive: [
      { test: "Multidisciplinary pain assessment for persistent pain", shows: "A biopsychosocial formulation and shared management plan.", node: "central", claims: ["PHP-PMG-001", "PHP-PMG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Opioid toxicity: stop the opioid, airway and oxygen, naloxone titrated to breathing (check the dose in the current UK reference), close observation for re-sedation", claims: ["PHP-PMG-020"] },
      { action: "Severe acute pain: treat the cause, give timely analgesia, consider regional or local anaesthetic techniques, and reassess frequently", claims: ["PHP-PMG-020"] },
    ],
    firstLine: [
      { action: "Acute pain: multimodal analgesia with regular paracetamol, an NSAID if no contraindication, and an opioid for severe pain at the lowest effective dose with a laxative and antiemetic; plan a step-down", claims: ["PHP-PMG-020"] },
      { action: "Renal impairment: avoid or reduce morphine and codeine; choose an opioid less dependent on renal clearance with specialist advice; avoid NSAIDs", claims: ["PHP-PMG-020"] },
      { action: "Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin, switching if ineffective; topical capsaicin for localised pain", claims: ["PHP-PMG-002", "PHP-PMG-020"] },
    ],
    definitive: [
      { action: "Chronic primary pain: exercise, psychological therapies, pain management programmes and possibly an antidepressant; avoid starting opioids, gabapentinoids or NSAIDs for it", claims: ["PHP-PMG-001", "PHP-PMG-020"] },
      { action: "Long-term opioids: review benefit and harm regularly, agree goals, and taper gradually with support where harms outweigh benefits", claims: ["PHP-PMG-020"] },
      { action: "Cancer and palliative pain: regular opioids titrated to effect, breakthrough doses, adjuvants and specialist palliative care input", claims: ["PHP-PMG-020"] },
    ],
    escalation: [
      { action: "Uncontrolled acute pain or opioid toxicity: acute pain team or critical care outreach. Persistent complex pain: specialist pain service. Red flag pain: urgent investigation of the cause", claims: ["PHP-PMG-001", "PHP-PMG-020"] },
    ],
  },
  reasoning: [
    { answer: "Nociceptors detect damage; signals ascend via the dorsal horn and spinothalamic tract and are modulated by descending inhibition and by mood and context." },
    { answer: "Inflammation sensitises nociceptors, nerve injury causes abnormal firing, or central sensitisation keeps the system on high alert." },
    { answer: "Untreated acute pain impairs breathing, mobilising and sleep; treatment brings harms of its own (opioid toxicity, dependence, NSAID bleeding and kidney injury); chronic pain disables." },
    { answer: "Site, character and timing distinguish nociceptive, neuropathic and nociplastic pain; function and mood show the impact." },
    { answer: "Common: post-operative, musculoskeletal and osteoarthritic pain, neuropathy. Dangerous: missed ischaemia, compartment syndrome, cauda equina, cancer or infection; and treatment harm such as opioid toxicity." },
    { answer: "Pain out of proportion, new neurology, fever, weight loss, night pain, and sedation or slow breathing on opioids." },
    { answer: "Match treatment to mechanism: multimodal analgesia for acute pain, neuropathic agents for nerve pain, active rehabilitation and psychological approaches for chronic pain." },
    { answer: "Renal and liver function, age, frailty, other sedatives, the expected course of the pain, and the person's goals and risk of misuse." },
  ],
  twist: {
    change: "Instead, a 45-year-old woman has had widespread pain for 2 years with fatigue and poor sleep, normal examination and blood tests, and asks for stronger opioids because codeine no longer helps.",
    consequence: "This is chronic primary (nociplastic) pain. Escalating opioids is unlikely to help and risks harm. Explain the mechanism, agree goals, and offer exercise, psychological therapy and possibly an antidepressant, with a plan to taper codeine.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why neuropathic pain responds poorly to paracetamol and NSAIDs but may respond to amitriptyline or duloxetine.",
      prompt: "Where is the pain signal being generated in neuropathic pain?",
      keyPoints: ["Neuropathic pain arises from damaged nerves, not inflamed tissue", "Ectopic firing and loss of inhibition", "Prostaglandin-mediated sensitisation is not the main driver", "Amitriptyline and duloxetine increase noradrenaline and serotonin", "Enhanced descending inhibition in the dorsal horn"],
      model: "NSAIDs work mainly by reducing prostaglandin-driven sensitisation of nociceptors in inflamed tissue. In neuropathic pain the signal comes from abnormal firing in damaged nerves and loss of spinal inhibition. Amitriptyline and duloxetine increase noradrenaline and serotonin in descending pathways, strengthening inhibition at the dorsal horn.",
      rule: "Burning, shooting nerve pain: treat the nerve, not the inflammation.",
    },
    q2: {
      kind: "recognition",
      stem: "An 82-year-old woman with an eGFR well below normal was started on regular codeine for a hip fracture 3 days ago. She is now drowsy and confused with a respiratory rate of 9 per minute and small pupils.",
      prompt: "What is the most likely cause and the first treatment?",
      keyPoints: ["Older age and renal impairment", "Codeine metabolised to morphine", "Renally cleared metabolites accumulate", "Opioid toxicity", "Stop, support breathing, naloxone titrated"],
      model: "Opioid toxicity from accumulation of codeine's active metabolites in renal impairment. Stop the codeine, support the airway with oxygen, give naloxone titrated to breathing, monitor for re-sedation, and look for other causes of delirium.",
      answerLabel: "Opioid toxicity",
      rule: "Sleepy, slow breathing, small pupils on opioids: toxicity until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old man with diabetes has burning pain and pins and needles in both feet, worse at night, with reduced sensation in a stocking distribution.",
      lead: "Which type of pain is this?",
      options: [
        { text: "Neuropathic pain", why: "Correct. Burning, symmetrical distal pain with sensory loss in diabetes." },
        { text: "Nociceptive inflammatory pain", why: "No inflammation; the sensory loss points to nerve damage.", errorType: "discrimination" },
        { text: "Nociplastic pain", why: "There is a clear lesion of the somatosensory system.", errorType: "discrimination" },
        { text: "Ischaemic rest pain", why: "Ischaemic pain is eased by hanging the legs down and comes with absent pulses.", errorType: "discrimination" },
        { text: "Referred visceral pain", why: "Does not explain sensory loss in the feet.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Burning, shooting pain with sensory change in a nerve distribution is neuropathic.",
      rule: "Pain plus numbness in a nerve pattern: neuropathic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old woman on a morphine PCA after a laparotomy has a respiratory rate of 14 per minute but is difficult to rouse.",
      lead: "Which monitoring finding is the earliest warning of opioid toxicity?",
      options: [
        { text: "Increasing sedation score", why: "Correct. Sedation usually precedes respiratory depression." },
        { text: "Falling oxygen saturation", why: "Can be a late sign, especially on supplemental oxygen.", errorType: "sequencing" },
        { text: "Rising blood pressure", why: "Not a feature of opioid toxicity.", errorType: "knowledge" },
        { text: "Pain score of zero", why: "Good analgesia is not itself a warning sign.", errorType: "reading" },
        { text: "Tachycardia", why: "Opioids tend to slow the heart.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Monitor sedation and respiratory rate on opioid infusions; rising sedation is the early warning.",
      rule: "Sleepy before slow: watch the sedation score.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man is in severe pain on day 1 after a knee replacement. He takes regular paracetamol only. Renal function is normal and he has no history of ulcers or asthma.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Add an NSAID and a short-term opioid as needed, with a laxative and antiemetic", why: "Correct. Multimodal analgesia matched to severity, with prevention of side effects." },
        { text: "Start long-term modified-release opioid", why: "Acute pain needs short-term treatment with a step-down plan.", errorType: "application" },
        { text: "Start pregabalin", why: "Not first-line for acute nociceptive pain.", errorType: "discrimination" },
        { text: "Wait for pain to settle", why: "Uncontrolled pain prevents early mobilisation.", errorType: "threshold" },
        { text: "Double the paracetamol dose", why: "Exceeds safe dosing.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Combine analgesics with different mechanisms, use opioids short term, and prescribe a laxative and antiemetic.",
      rule: "Acute pain: multimodal, short course, plan the step-down.",
      safetyCritical: true,
    },
  },
  levels: {
    "Nociceptors signal tissue damage to the spinal cord and brain": { beginner: "Nerves send a pain warning" },
    "Inflammation sensitises nociceptors (nociceptive pain)": { beginner: "Injured tissue makes nerves sensitive" },
    "Nerve injury makes damaged nerves fire abnormally (neuropathic pain)": { beginner: "Damaged nerves send false signals" },
    "Central sensitisation keeps pain going without ongoing damage (nociplastic pain)": { beginner: "The nervous system stays on high alert" },
    "Opioids act on mu receptors, and renal impairment lets metabolites accumulate": { beginner: "Strong painkillers can build up" },
    "Pain described by site, character, severity and effect on function": { beginner: "Where, what kind and how bad" },
    "Sedation, slow breathing and pinpoint pupils (opioid toxicity)": { beginner: "Too much opioid: sleepy and slow breathing" },
    "Respiratory arrest, delirium, dependence, or disabling chronic pain": { beginner: "Harms of pain and its treatment" },
  },
  enquiry: {
    opening: "Two people have the same operation; one recovers fully and the other still has pain a year later.",
    questions: [
      {
        question: "Why does acute pain become chronic in some people but not others?",
        status: "debated",
        answer: {
          beginner: "It seems to depend on the injury, the person's nervous system, and how worry, mood and sleep affect pain, but no one factor explains it.",
          student: "Associated factors include severe acute pain, nerve injury during surgery, pre-existing pain, anxiety, depression, catastrophising and poor sleep. Central sensitisation is the proposed mechanism linking them.",
          advanced: "Whether better acute pain control prevents chronic pain is not established: trials of perioperative interventions have given mixed results, and causal direction between mood and pain is hard to untangle.",
        },
        discriminate: "Prospective cohorts measuring nerve injury, sensory testing and psychological factors before and after surgery, and trials targeting each, would separate causes from markers.",
        limits: "Definitions of chronic post-surgical pain vary, and many factors are measured only after pain has begun.",
        claims: ["PHP-PMG-010"],
      },
    ],
  },
  sources: [S.cksChronicPain, S.cg173, S.ukGuidance, S.textbook],
  claims: [
    { id: "PHP-PMG-010", text: "Nociception and descending modulation; peripheral sensitisation in inflammation; mechanisms of neuropathic and nociplastic pain and central sensitisation; mu-opioid effects and renal accumulation of morphine and codeine metabolites; features of each pain type; opioid toxicity with sedation preceding respiratory depression; harms of analgesics; factors in the transition from acute to chronic pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PHP-PMG-002", text: "NICE CG173 (adults, non-specialist settings): offer a choice of amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain other than trigeminal neuralgia, switching to another of the four if ineffective or not tolerated; tramadol only as acute rescue; capsaicin cream for localised pain in people avoiding oral treatment; do not start cannabis extract, capsaicin patch, lacosamide, lamotrigine, levetiracetam and similar without specialist advice; offer carbamazepine first for trigeminal neuralgia (following MHRA pregnancy advice) and seek specialist advice or refer early if it fails, is not tolerated or is contraindicated; consider a pain or condition-specific service for severe or limiting pain; review early after starting and regularly.", source: "nice-cg173", locator: "Recommendations 1.1.1-1.1.14", review: "unreviewed" },
    { id: "PHP-PMG-001", text: "NICE CKS Chronic pain (revised January 2025): chronic pain persists or recurs for more than 3 months; chronic primary pain carries significant emotional distress or functional disability. Carry out a biopsychosocial assessment and agree a care and support plan; manage pain with a known cause by the relevant guideline. For chronic primary pain, offer a supervised group exercise programme and self-management advice and encourage activity; consider acceptance and commitment therapy or cognitive behavioural therapy, a course of acupuncture or dry needling, or an antidepressant. Do not offer antiepileptics including gabapentinoids, antipsychotics, benzodiazepines, trigger point injections, ketamine, NSAIDs, opioids or paracetamol. Refer to specialists for red flags, failing or poorly controlled management, significant distress, or suspected complex regional pain syndrome.", source: "nice-cks-chronic-pain", locator: "CKS Chronic pain: Summary", review: "unreviewed" },
    { id: "PHP-PMG-020", text: "Pain and function assessment; sedation score and respiratory rate monitoring on opioids; renal and liver function to guide drug choice; targeted investigation of red flags; neuropathic screening and mood assessment; multidisciplinary pain assessment; naloxone titrated to breathing for opioid toxicity; multimodal acute analgesia with laxative and antiemetic; opioid choice in renal impairment; amitriptyline, duloxetine, gabapentin or pregabalin and topical capsaicin for neuropathic pain; exercise, psychological therapy and avoiding opioids, gabapentinoids and NSAIDs for chronic primary pain; long-term opioid review and tapering; palliative pain principles; escalation to acute pain, outreach and specialist pain services. Doses deliberately omitted. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
