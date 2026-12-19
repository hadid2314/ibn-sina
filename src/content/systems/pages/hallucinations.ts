import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hallucinations: how perception without a stimulus arises and how to separate primary psychiatric causes from
 * delirium, substances, neurological and sensory causes. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hallucinations: TopicPage = {
  slug: "hallucinations",
  vignette: {
    text:
      "A 74-year-old man on a surgical ward two days after a hip fracture repair tells the night nurse there are small children and animals running across his room. He is restless, picks at the bedclothes and keeps asking where he is. Earlier in the day he was chatting normally with his family. He has not opened his bowels since the operation, is on regular opioid analgesia, and his urine is dark. Temperature 37.9 °C, heart rate 104 per minute.",
    question: "What is the most likely cause of his hallucinations, and what should be done first?",
    reveal:
      "Delirium: an acute, fluctuating disturbance of attention and awareness caused by physical illness, here probably a combination of infection, opioids, constipation, dehydration and the stress of surgery. Vivid visual hallucinations that come and go, with disorientation and inattention, point to an organic cause rather than a primary psychotic illness. The first steps are to assess him with ABCDE, screen attention with a validated tool, look for and treat the causes (bloods, urine, bladder scan, bowels, medication review) and keep him safe with calm, familiar surroundings rather than reaching first for sedation.",
  },
  summary: {
    beginner:
      "A hallucination is seeing, hearing, smelling, tasting or feeling something that is not there, while being fully awake. It can come from a mental illness such as schizophrenia or severe depression, but also from sudden physical illness in the brain (delirium), alcohol or drugs, epilepsy, dementia, or losing sight or hearing. The type of hallucination, how quickly it started and whether the person is confused help to tell these apart.",
    student:
      "A hallucination is a perception in the absence of an external stimulus, experienced as real and in external space. Distinguish it from an illusion (a misperception of a real stimulus), a pseudohallucination (recognised as coming from the mind) and hypnagogic or hypnopompic experiences at sleep onset or waking. Auditory hallucinations, especially third-person running commentary or voices discussing the patient, suggest a primary psychosis such as schizophrenia. Visual, tactile and olfactory hallucinations, a fluctuating level of attention and an acute onset point to an organic cause: delirium, intoxication or withdrawal (for example alcohol withdrawal), dementia with Lewy bodies, Parkinson's disease medication, focal seizures, migraine or sensory loss (Charles Bonnet syndrome). Assess risk, examine physically, and screen for delirium before attributing hallucinations to mental illness.",
    advanced:
      "Current models describe hallucinations as a failure of the brain to weight its own predictions against incoming sensory evidence: when prior expectations are weighted too strongly, or self-generated inner speech is not tagged as self-generated, internal activity is experienced as external. Dopaminergic excess in the mesolimbic pathway is thought to assign abnormal salience to internal events in psychosis, while deafferentation (sight or hearing loss) releases spontaneous activity in sensory cortex. Hallucinations also occur in people without any illness, for example in bereavement, so the presence of a hallucination alone is not a diagnosis.",
  },
  normal: {
    beginner: "The brain builds what we see and hear by combining signals from the eyes and ears with its own expectations, and it normally knows which is which.",
    student:
      "Perception is constructed: sensory cortex combines bottom-up input with top-down prediction. Self-monitoring mechanisms tag inner speech and imagery as self-generated, and the reticular activating system and thalamus maintain alert, attentive wakefulness so that internal imagery is not mistaken for the outside world.",
    advanced:
      "Predictive processing frameworks describe perception as inference, with the balance of prior and sensory precision set partly by neuromodulators (dopamine, acetylcholine, serotonin). This explains why anticholinergic drugs, serotonergic hallucinogens and dopaminergic drugs can each produce hallucinations by different routes.",
  },
  keyPoints: [
    "A hallucination is a perception without a stimulus; an illusion is a misperception of a real one.",
    "Acute onset, fluctuation, inattention and visual or tactile hallucinations: think delirium first.",
    "Third-person or commenting voices in clear consciousness suggest a primary psychosis.",
    "Ask about alcohol, drugs, prescribed medicines, sight and hearing, and seizures.",
    "Always ask what the voices say: command hallucinations to harm self or others need an urgent risk assessment.",
  ],
  mechanism: [
    {
      id: "percept",
      kind: "trigger",
      label: "Brain builds perception from senses and expectation",
      why: {
        beginner: "What we see and hear is partly the brain's best guess, checked against what the senses report.",
        student: "Perception combines sensory input with prediction; self-monitoring tags internal imagery and inner speech as self-generated. A disturbance anywhere in this loop can produce a hallucination.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "psychosis",
      kind: "process",
      label: "Dopamine excess misattributes inner experience (psychosis)",
      from: [{ id: "percept", verb: "is distorted when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "In illnesses such as schizophrenia, the brain gives too much importance to its own thoughts, and inner speech can be heard as a voice from outside.",
        student: "Schizophrenia, schizoaffective disorder, bipolar mania and psychotic depression. Increased mesolimbic dopamine is thought to give aberrant salience to internal events, and failure of self-monitoring lets inner speech be experienced as external voices. Stress, cannabis and social adversity raise risk in vulnerable people.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "delirium",
      kind: "process",
      label: "Acute brain dysfunction from physical illness or drugs (delirium)",
      from: [{ id: "percept", verb: "is disrupted when", type: "causes" }],
      predict: "Why are visual hallucinations more typical of delirium than of schizophrenia?",
      why: {
        beginner: "A sudden illness elsewhere in the body, or a medicine, upsets the whole brain so it cannot keep track of what is real.",
        student: "Infection, hypoxia, metabolic disturbance (sodium, calcium, glucose), urinary retention, constipation, pain, anticholinergic and opioid drugs, and alcohol or benzodiazepine withdrawal impair arousal and attention globally. Cholinergic deficiency and widespread network disruption are thought to underlie it.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Neurological or sensory disease releases false perceptions",
      from: [{ id: "percept", verb: "is altered when", type: "causes" }],
      why: {
        beginner: "Damage to the brain, or losing sight or hearing, can make the brain produce images or sounds by itself.",
        student: "Dementia with Lewy bodies and Parkinson's disease (and its dopaminergic treatment) give well-formed visual hallucinations; focal seizures of the temporal lobe give brief olfactory or gustatory hallucinations; migraine aura gives simple visual phenomena; sight loss can cause Charles Bonnet syndrome with insight preserved.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "voices",
      kind: "symptom",
      label: "Voices in clear consciousness, often commenting or commanding",
      from: [{ id: "psychosis", verb: "typically produces", type: "causes" }],
      why: {
        beginner: "The person is alert and orientated but hears voices talking about them or telling them what to do.",
        student: "Third-person voices discussing the patient, running commentary and thought echo are first-rank features suggestive of schizophrenia; second-person derogatory voices fit psychotic depression. Often accompanied by delusions and thought disorder.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "visual",
      kind: "sign",
      label: "Fluctuating attention with vivid visual or tactile hallucinations",
      from: [
        { id: "delirium", verb: "typically produces", type: "causes" },
        { id: "neuro", verb: "can also produce", type: "causes" },
      ],
      why: {
        beginner: "The person is muddled, drifts in and out, and may see animals or people that are not there or feel insects on the skin.",
        student: "Inattention, disorientation and fluctuation over hours mark delirium; formication suggests alcohol withdrawal or stimulants. Recurrent well-formed visual hallucinations with parkinsonism and fluctuating cognition suggest dementia with Lewy bodies.",
      },
      claims: ["PSP-HAL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Abnormal bloods, urine, drug screen or imaging in organic causes",
      from: [
        { id: "delirium", verb: "is revealed by", type: "reveals" },
        { id: "neuro", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Blood and urine tests and sometimes a brain scan find the physical cause.",
        student: "Full blood count, inflammatory markers, urea and electrolytes, calcium, glucose, liver and thyroid function, urinalysis, and a urine drug screen when relevant. Neuroimaging or EEG for focal signs, new seizures or an atypical course. In primary psychosis these are normal.",
      },
      claims: ["PSP-HAL-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Harm to self or others, or missed life-threatening illness",
      from: [
        { id: "voices", verb: "can lead to", type: "risk" },
        { id: "delirium", verb: "can mask", type: "risk" },
      ],
      why: {
        beginner: "Voices telling someone to hurt themselves or others can be dangerous, and blaming hallucinations on mental illness can mean a serious physical illness is missed.",
        student: "Command hallucinations, persecutory beliefs and distress raise the risk of self-harm, suicide and violence. Labelling delirium or encephalitis as psychiatric delays treatment of sepsis, withdrawal or a structural brain lesion.",
      },
      claims: ["PSP-HAL-010"],
    },
  ],
  mindMap: [
    { label: "Primary psychiatric", items: ["Schizophrenia and related psychoses", "Bipolar affective disorder (mania)", "Psychotic depression", "Severe personality disorder under stress (brief)", "Post-traumatic stress disorder (flashbacks)"] },
    { label: "Organic", items: ["Delirium (infection, metabolic, hypoxia)", "Alcohol or benzodiazepine withdrawal", "Intoxication (cannabis, stimulants, hallucinogens)", "Prescribed drugs (dopaminergic, anticholinergic, steroids, opioids)"] },
    { label: "Neurological and sensory", items: ["Dementia with Lewy bodies", "Parkinson's disease", "Temporal lobe seizures", "Migraine aura", "Brain tumour or encephalitis", "Charles Bonnet syndrome"] },
    { label: "Not illness", items: ["Hypnagogic and hypnopompic experiences", "Bereavement", "Sleep deprivation"] },
    { label: "Red flags", items: ["Acute onset or fluctuating consciousness", "Command hallucinations to harm", "Fever, focal neurology or new seizures", "First episode over middle age", "Withdrawal features"] },
    { label: "Key tests", items: ["Delirium screen (bloods, urine, cultures)", "Urine drug screen", "Cognitive and attention testing", "CT or MRI head when indicated", "EEG when seizures suspected"] },
  ],
  presentation: {
    symptoms: [
      { text: "Voices talking about the person or commenting on their actions, in clear consciousness", node: "voices", presents: ["delusions", "thought-disorder"] },
      { text: "Seeing people or animals, worse at night, with confusion", node: "visual", presents: ["confusion-acute-and-chronic"] },
      { text: "Recent heavy drinking stopped, or drug use", node: "delirium", presents: ["substance-misuse"] },
      { text: "Low mood, guilt and voices saying the person deserves punishment", node: "psychosis", presents: ["altered-mood"] },
      { text: "Brief smells or tastes with déjà vu, or memory problems and tremor", node: "neuro", presents: ["fits-seizures", "memory-loss"] },
      { text: "Voices telling the person to harm themselves or others", node: "risk", presents: ["suicidal-thoughts", "thoughts-or-threats-to-harm-others"] },
    ],
    signs: [
      { text: "Inattention, disorientation, fluctuating alertness", node: "visual", claims: ["PSP-HAL-020"] },
      { text: "Tremor, sweating, tachycardia (withdrawal) or dilated pupils (stimulants)", node: "delirium" },
      { text: "Parkinsonism or focal neurological signs", node: "neuro", presents: ["tremor"] },
      { text: "Responding to unseen stimuli, guarded or distressed, with clear orientation", node: "voices" },
    ],
    labs: [
      { text: "Raised inflammatory markers, abnormal sodium, calcium or glucose", node: "tests", claims: ["PSP-HAL-020"] },
      { text: "Positive urine drug screen", node: "tests", claims: ["PSP-HAL-020"] },
      { text: "Normal physical tests in a primary psychosis", node: "psychosis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, observations, capillary glucose and a structured screen for delirium (attention testing)",
        shows: {
          beginner: "Checks for a sudden physical illness that could be causing the hallucinations.",
          student: "Fever, hypoxia, hypoglycaemia and inattention point to an organic cause that needs treatment before any psychiatric diagnosis.",
        },
        node: "delirium",
        claims: ["PSP-HAL-020"],
      },
      { test: "Full history including collateral, mental state examination and risk assessment", shows: "Modality and content of hallucinations, insight, delusions, mood, substance use, and thoughts of harm to self or others.", node: "voices", claims: ["PSP-HAL-020"] },
      { test: "Bloods (full blood count, CRP, urea and electrolytes, calcium, liver and thyroid function, glucose), urinalysis and urine drug screen", shows: "Infection, metabolic causes and substances.", node: "tests", claims: ["PSP-HAL-020"] },
    ],
    confirmatory: [
      { test: "Medication review, including recent starts, stops and anticholinergic burden", shows: "Drug-induced hallucinations or withdrawal.", node: "delirium", claims: ["PSP-HAL-020"] },
      { test: "CT or MRI head, and EEG, when there are focal signs, seizures, head injury or an atypical course", shows: "Structural lesion, encephalitis or seizure activity.", node: "neuro", claims: ["PSP-HAL-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment over time once organic causes are excluded", shows: "The diagnosis of a primary psychotic or mood disorder, which rests on the pattern and duration of symptoms.", node: "psychosis", claims: ["PSP-HAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Make the situation safe; assess immediate risk to the patient and others; treat any physical emergency (hypoxia, hypoglycaemia, sepsis, withdrawal)", claims: ["PSP-HAL-020"] },
      { action: "Delirium: treat the causes, stop or reduce culprit drugs, manage pain, bowels and bladder, and use calm reorientation with family and good lighting before considering medication", claims: ["PSP-HAL-020"] },
    ],
    firstLine: [
      { action: "Suspected alcohol withdrawal: a benzodiazepine-based withdrawal regimen and parenteral thiamine", claims: ["PSP-HAL-020"] },
      { action: "Suspected first-episode psychosis: urgent referral to an early intervention in psychosis service; avoid starting antipsychotics in primary care before specialist assessment unless advised", claims: ["PSP-HAL-001", "PSP-HAL-020"] },
    ],
    definitive: [
      { action: "Primary psychosis: antipsychotic medication with psychological therapy (for example cognitive behavioural therapy for psychosis), family intervention and physical health monitoring", claims: ["PSP-HAL-001", "PSP-HAL-020"] },
      { action: "Charles Bonnet syndrome: explanation and reassurance that it is not mental illness, and optimise vision", claims: ["PSP-HAL-020"] },
    ],
    escalation: [
      { action: "Command hallucinations with intent to act, or severe risk: urgent mental health crisis team assessment, consider a Mental Health Act assessment; medical emergencies to the acute team; avoid antipsychotics where Lewy body dementia or Parkinson's disease is possible without senior advice", claims: ["PSP-HAL-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain builds perception from sensory input and expectation, and tags inner speech and imagery as self-generated." },
    { answer: "Dopaminergic and self-monitoring changes in psychosis, global brain dysfunction in delirium or intoxication, or neurological and sensory disease let internal activity be perceived as external." },
    { answer: "Distress, behaviour driven by voices, risk to self or others, and, if organic, the underlying physical illness progressing." },
    { answer: "Auditory voices in clear consciousness suggest psychosis; visual or tactile hallucinations with fluctuating attention suggest delirium or withdrawal; brief stereotyped smells suggest seizures." },
    { answer: "Most likely and dangerous first: delirium (especially in older or inpatient settings), alcohol withdrawal and intoxication; then schizophrenia and related psychoses, bipolar mania and psychotic depression; then dementia with Lewy bodies, Parkinson's disease drugs, seizures, structural lesions and sensory loss." },
    { answer: "Acute onset, fluctuating consciousness, fever, focal neurology, withdrawal features, and command hallucinations to harm self or others." },
    { answer: "Exclude and treat physical causes first, keep everyone safe, then refer for specialist psychiatric assessment if no organic cause is found." },
    { answer: "Abnormal tests or a new drug redirect to organic management; high risk triggers crisis or Mental Health Act assessment; Lewy body or Parkinson's disease changes antipsychotic choice." },
  ],
  twist: {
    change: "The same man is fully orientated and attentive, has no fever and normal blood tests, but says three men on the radio have been discussing his every move for the past four months.",
    consequence: "In clear consciousness with a long history, a primary psychotic illness becomes more likely, although a late first episode still needs careful exclusion of organic causes such as dementia or a brain lesion. Assess risk and refer for psychiatric assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a person with schizophrenia can hear their own thoughts as a voice from outside.",
      prompt: "What normally tells the brain that inner speech is self-generated?",
      keyPoints: ["Inner speech is normally tagged as self-generated", "Self-monitoring fails in psychosis", "Excess mesolimbic dopamine gives aberrant salience", "Internal activity is experienced as external", "The voice feels real and outside the person"],
      model: "Inner speech is normally accompanied by a signal that predicts and labels it as self-produced. In psychosis this self-monitoring is thought to fail, and excess mesolimbic dopamine gives abnormal importance to internal events, so inner speech is experienced as an external voice. These links are supported by imaging and experimental work but are not fully established.",
      rule: "Own words, wrongly labelled: voices.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man in hospital for three days with a leg fracture becomes sweaty, tremulous and agitated, and says insects are crawling over his skin. His heart rate is 118 per minute. His wife says he drinks heavily every day.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Timing after admission fits stopping alcohol", "Autonomic hyperactivity", "Tactile hallucinations", "Risk of seizures and death", "Alcohol withdrawal delirium"],
      model: "Alcohol withdrawal progressing to delirium tremens. It needs urgent benzodiazepine treatment, parenteral thiamine, fluids and monitoring, with senior input, because it can cause seizures, cardiovascular collapse and death.",
      answerLabel: "Alcohol withdrawal delirium (delirium tremens)",
      rule: "Shaking, sweating, insects on the skin: withdrawal.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 80-year-old woman with macular degeneration sees small people in Victorian dress in her living room. She knows they are not real and is not distressed. She is orientated, with normal cognition and no other symptoms.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Charles Bonnet syndrome", why: "Correct. Well-formed visual hallucinations with sight loss and preserved insight in a cognitively intact person." },
        { text: "Late-onset schizophrenia", why: "Usually auditory hallucinations and persecutory delusions, without insight.", errorType: "discrimination" },
        { text: "Delirium", why: "Requires inattention and fluctuating consciousness, which she does not have.", errorType: "discrimination" },
        { text: "Dementia with Lewy bodies", why: "Possible, but expect fluctuating cognition and parkinsonism; she has neither.", errorType: "discrimination" },
        { text: "Psychotic depression", why: "No low mood, and hallucinations would be mood-congruent and usually auditory.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Sight loss with insight-preserved visual hallucinations and normal cognition is the pattern of Charles Bonnet syndrome.",
      rule: "Poor sight, intact insight: Charles Bonnet.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old man with no psychiatric history has started seeing people in his room over the past two days. His daughter says he is muddled, better in the mornings and worse at night.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Assess for delirium with observations, attention testing, bloods and urinalysis", why: "Correct. An acute, fluctuating course in an older person points to delirium; find the physical cause." },
        { text: "Urgent referral to the early intervention in psychosis service", why: "An organic cause must be excluded first in a new, fluctuating presentation at this age.", errorType: "sequencing" },
        { text: "MRI brain", why: "May be needed later, but basic tests for common causes come first.", errorType: "sequencing" },
        { text: "Start an antipsychotic", why: "Treats the symptom, not the cause, and can be dangerous in Lewy body disease.", errorType: "application" },
        { text: "EEG", why: "Only if seizures are suspected.", errorType: "application" },
      ],
      correct: 0,
      explanation: "New hallucinations with confusion that fluctuates over hours is delirium until proved otherwise.",
      rule: "New, fluctuating, older: screen for delirium.",
    },
    q5: {
      kind: "management",
      stem: "A 23-year-old woman is brought to the GP by her mother. For two months she has heard voices telling her she is evil and must hurt herself. She is orientated, physically well, and admits she has thought about acting on them.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day referral to the mental health crisis team for risk assessment", why: "Correct. Command hallucinations with thoughts of acting on them mean high immediate risk." },
        { text: "Routine referral to the community mental health team", why: "Too slow given active risk.", errorType: "threshold" },
        { text: "Start an antipsychotic and review in two weeks", why: "Delays specialist assessment and leaves the risk unmanaged.", errorType: "sequencing" },
        { text: "Arrange a CT head first", why: "She is physically well and orientated; risk management comes first.", errorType: "sequencing" },
        { text: "Refer for cognitive behavioural therapy", why: "Appropriate later, not for acute risk.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Hallucinations commanding self-harm, with thoughts of compliance, need same-day specialist risk assessment and a safety plan.",
      rule: "Voices say harm, act today.",
      safetyCritical: true,
    },
  },
  levels: {
    "Brain builds perception from senses and expectation": { beginner: "The brain makes sense of the senses" },
    "Dopamine excess misattributes inner experience (psychosis)": { beginner: "Own thoughts heard as outside voices" },
    "Acute brain dysfunction from physical illness or drugs (delirium)": { beginner: "Sudden illness muddles the brain" },
    "Neurological or sensory disease releases false perceptions": { beginner: "Brain disease or sight loss" },
    "Voices in clear consciousness, often commenting or commanding": { beginner: "Hearing voices while alert" },
    "Fluctuating attention with vivid visual or tactile hallucinations": { beginner: "Muddled and seeing things" },
    "Abnormal bloods, urine, drug screen or imaging in organic causes": { beginner: "Tests find a physical cause" },
    "Harm to self or others, or missed life-threatening illness": { beginner: "Danger or a missed illness" },
  },
  enquiry: {
    opening: "Many people who have never been unwell hear a voice at some point, and some live with voices that never trouble them.",
    questions: [
      {
        question: "Why do some people who hear voices never develop a psychotic illness?",
        status: "debated",
        answer: {
          beginner: "Hearing a voice is more common than people think. What seems to matter is how distressing the voice is, what it says and how the person makes sense of it.",
          student: "Population surveys find hallucinatory experiences in a minority of healthy people. Voices in people without illness tend to be less negative, less controlling and less distressing, and people appraise them differently. Whether this is a continuum with psychosis or a distinct phenomenon is argued.",
          advanced: "Continuum models place clinical and non-clinical voice-hearing on one spectrum of predictive processing, with distress and impairment driven by appraisal, trauma and social context; critics point out that the experiences may differ in kind and that self-report measures blur them.",
        },
        discriminate: "Does the content and appraisal of voices predict later illness better than their frequency or loudness?",
        limits: "Most data come from cross-sectional self-report surveys with differing definitions.",
        claims: ["PSP-HAL-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-HAL-010", text: "Perception as a combination of sensory input and expectation; self-monitoring of inner speech; dopamine and aberrant salience in psychosis; delirium, intoxication and withdrawal; Lewy body dementia, Parkinson's disease, seizures, migraine and Charles Bonnet syndrome as causes of hallucinations; typical modality patterns; risks; non-clinical voice-hearing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-HAL-001", text: "First episode: offer an oral antipsychotic with family intervention and individual CBT; antipsychotic choice made jointly; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement disorders, with ECG in set circumstances; a 4 to 6 week trial at optimum dose; monitoring schedule; CBT of at least 16 sessions and family intervention of at least 10 sessions over 3 months to 1 year; depot antipsychotics when preferred or when avoiding covert non-adherence is a priority; clozapine after at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.3.4.1, 1.3.5.1, 1.3.6.1 to 1.3.6.5, 1.3.7.1, 1.3.7.2, 1.4.4.1, 1.4.4.2, 1.5.5.2, 1.5.5.3, 1.5.7.2", review: "unreviewed" },
    { id: "PSP-HAL-020", text: "ABCDE, observations, glucose and delirium screening with attention testing; collateral history, mental state examination and risk assessment; delirium bloods, urinalysis and drug screen; medication review; neuroimaging and EEG when indicated; treat causes and non-drug delirium care; benzodiazepine regimen and parenteral thiamine for alcohol withdrawal; early intervention in psychosis referral; antipsychotics with psychological and family interventions for psychosis; caution with antipsychotics in Lewy body and Parkinson's disease; crisis team and Mental Health Act assessment for high risk. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
