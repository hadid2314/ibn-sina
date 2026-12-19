import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Delusions: how beliefs are normally formed and updated, and how primary psychotic disorders, mood disorders,
 * organic illness and substances produce fixed false beliefs, with risk assessment and early specialist referral.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const delusions: TopicPage = {
  slug: "delusions",
  vignette: {
    text:
      "A 21-year-old university student is brought to his GP by his mother. Over three months he has stopped attending lectures, stays in his room and has covered his laptop camera and windows. He says his flatmates are working with the security services to monitor him and that messages about him are hidden in television adverts. He cannot be persuaded otherwise. He smokes cannabis most days. He is alert and orientated, with no fever and a normal neurological examination. He denies wanting to harm anyone but says he 'will do what it takes' to protect himself.",
    question: "What is the most likely cause of his beliefs, and what should happen first?",
    reveal:
      "These are persecutory delusions and delusions of reference, with social withdrawal, in clear consciousness: a first episode of psychosis, possibly schizophrenia, with cannabis as a likely contributor. First assess risk to himself and others (his statement about protecting himself needs exploring), check for organic and drug causes (urine drug screen, bloods, neurological examination), and refer urgently to the early intervention in psychosis service. Antipsychotic treatment, psychological therapy and family support follow specialist assessment.",
  },
  summary: {
    beginner:
      "A delusion is a firm belief that is clearly untrue, is not shared by others from the same culture, and does not change when the person is shown evidence against it. For example, someone may be convinced they are being followed or poisoned. Delusions are a sign of psychosis, which can be caused by mental illnesses like schizophrenia, very low or high mood, drugs, or physical illnesses affecting the brain. Early help from specialists improves recovery.",
    student:
      "A delusion is a fixed, false belief held with conviction despite evidence to the contrary and out of keeping with the person's cultural background. Types: persecutory, reference, grandiose, nihilistic, guilt, jealousy, erotomanic, somatic, and passivity or thought interference. Causes: primary psychotic disorders (schizophrenia, delusional disorder, schizoaffective disorder, brief psychotic disorder), mood disorders with psychotic features (mania, psychotic depression, postpartum psychosis), organic causes (delirium, dementia, epilepsy, encephalitis, brain tumour, endocrine and metabolic disease, steroids) and substances (cannabis, stimulants, alcohol withdrawal). Assess risk, mental state, consciousness and cognition, and look for organic and drug causes. Refer a first episode urgently to early intervention in psychosis; treatment is antipsychotic medication with physical health monitoring, CBT for psychosis and family intervention.",
    advanced:
      "Aberrant salience models propose that dysregulated striatal dopamine makes neutral events feel significant, and delusions are explanations for those experiences. Predictive processing accounts add a failure to weigh prior beliefs against new evidence. Content of delusions follows culture and personal history, while their form (fixity, conviction) is similar across settings.",
  },
  normal: {
    beginner: "We normally form beliefs from what we see and hear and change them when the evidence changes.",
    student:
      "Belief formation combines perception, prior expectations and reasoning; salience (what seems important) is signalled partly by mesolimbic dopamine. Healthy beliefs are revised when evidence conflicts with them.",
    advanced:
      "Beliefs can be held strongly without being delusional: overvalued ideas are understandable from the person's background and less fixed, and shared cultural or religious beliefs are not delusions.",
  },
  keyPoints: [
    "A delusion is fixed, false and out of keeping with culture; check consciousness and cognition to separate psychosis from delirium.",
    "Look for drug and organic causes in every first presentation.",
    "Assess risk: acting on delusions, harm to others, suicide, self-neglect, and vulnerability.",
    "Refer a first episode of psychosis urgently to the early intervention in psychosis service.",
    "Mood-congruent delusions (guilt, nihilism, grandiosity) suggest a mood disorder with psychotic features.",
  ],
  mechanism: [
    {
      id: "belief",
      kind: "trigger",
      label: "Beliefs formed from perception, salience and reasoning, and updated by evidence",
      why: {
        beginner: "When the brain's systems for deciding what matters and what is true go wrong, false beliefs can become fixed.",
        student: "Genetic vulnerability, developmental factors, trauma, migration and urban upbringing, and cannabis raise the risk of psychosis; illness, drugs or mood disorder can disturb salience and reasoning.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "primary",
      kind: "process",
      label: "Dopamine dysregulation makes neutral events feel significant (schizophrenia, delusional disorder)",
      from: [{ id: "belief", verb: "is distorted when", type: "causes" }],
      uncertain: true,
      predict: "Why might excess dopamine lead someone to believe a television advert is about them?",
      why: {
        beginner: "The brain marks ordinary things as very important, and the person makes sense of this with a false explanation.",
        student: "Increased presynaptic striatal dopamine synthesis is found in psychosis; the aberrant salience hypothesis links this to delusions of reference and persecution. Antipsychotics block D2 receptors. The full causal chain is not established.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Severe mood disorder colours beliefs (mania, psychotic depression)",
      from: [{ id: "belief", verb: "is coloured by", type: "causes" }],
      why: {
        beginner: "Very high mood can lead to beliefs of special powers; very low mood to beliefs of guilt or that the body is rotting.",
        student: "Mood-congruent delusions: grandiose in mania; guilt, poverty, nihilism and illness in psychotic depression. Postpartum psychosis often presents with mixed mood and confusion.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "organic",
      kind: "process",
      label: "Brain illness, delirium or medicines disturb perception and reasoning",
      from: [{ id: "belief", verb: "is disrupted by", type: "causes" }],
      why: {
        beginner: "Infections, brain diseases, dementia and some medicines can cause false beliefs, often with confusion.",
        student: "Delirium, dementia (especially Lewy body), temporal lobe epilepsy, encephalitis, brain tumour, thyroid and adrenal disease, hypercalcaemia, B12 deficiency, corticosteroids and dopaminergic drugs.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Cannabis, stimulants or alcohol withdrawal provoke psychosis",
      from: [{ id: "belief", verb: "is destabilised by", type: "causes" }],
      why: {
        beginner: "Some drugs, especially strong cannabis and stimulants, can trigger false beliefs.",
        student: "Stimulants raise dopamine directly; high-potency cannabis is associated with psychosis, particularly with early and frequent use; alcohol withdrawal and alcoholic hallucinosis can cause persecutory beliefs.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "fixed",
      kind: "symptom",
      label: "Fixed false belief held with conviction (persecutory, reference, grandiose, nihilistic)",
      from: [
        { id: "primary", verb: "is experienced as", type: "causes" },
        { id: "mood", verb: "is experienced as", type: "causes" },
      ],
      why: {
        beginner: "The person is completely sure, and arguments or evidence do not change their mind.",
        student: "Assess content, conviction, preoccupation, distress and whether the person acts on the belief. Passivity and thought interference are first-rank symptoms associated with schizophrenia.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Hallucinations, thought disorder, negative symptoms or impaired consciousness",
      from: [
        { id: "primary", verb: "comes with", type: "reveals" },
        { id: "organic", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Other signs on talking to the person help show the cause, such as hearing voices or being confused.",
        student: "Auditory hallucinations, thought disorder and negative symptoms suggest schizophrenia; clouded consciousness, inattention and visual hallucinations suggest delirium or an organic cause; isolated non-bizarre delusions with preserved function suggest delusional disorder.",
      },
      claims: ["PSP-DEL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Positive drug screen or abnormal bloods or imaging in organic causes",
      from: [
        { id: "drugs", verb: "is shown by", type: "reveals" },
        { id: "organic", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Urine and blood tests and sometimes a brain scan look for drugs or body illness.",
        student: "Urine drug screen, full blood count, renal, liver and thyroid function, calcium, glucose, inflammatory markers; imaging, EEG or lumbar puncture when neurological features or atypical presentation suggest it.",
      },
      claims: ["PSP-DEL-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Acting on delusions: harm to others or self, suicide and self-neglect",
      from: [{ id: "fixed", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Someone who believes they are in danger may try to protect themselves in ways that hurt others or themselves.",
        student: "Persecutory delusions with distress, anger and command hallucinations raise risk of violence; suicide risk is high early in psychosis; self-neglect, vulnerability to exploitation and loss of work and relationships.",
      },
      claims: ["PSP-DEL-010"],
    },
  ],
  mindMap: [
    { label: "Primary psychotic", items: ["Schizophrenia", "Delusional disorder", "Schizoaffective disorder", "Brief psychotic disorder"] },
    { label: "Mood", items: ["Mania with psychotic features", "Psychotic depression", "Postpartum psychosis"] },
    { label: "Organic", items: ["Delirium", "Dementia", "Temporal lobe epilepsy", "Encephalitis", "Brain tumour", "Thyroid disease", "Corticosteroids"] },
    { label: "Substances", items: ["Cannabis", "Stimulants", "Alcohol withdrawal", "Hallucinogens"] },
    { label: "Red flags", items: ["Intent to act on delusions", "Command hallucinations", "Suicidal thoughts", "Impaired consciousness", "Postpartum onset", "Neurological signs"] },
    { label: "Key tests", items: ["Risk assessment", "Mental state and cognitive examination", "Urine drug screen", "Bloods including thyroid, calcium, glucose", "Imaging if neurological features"] },
  ],
  presentation: {
    symptoms: [
      { text: "Belief of being followed, watched, poisoned or plotted against", node: "fixed" },
      { text: "Hearing voices commenting or giving commands", node: "mse", presents: ["hallucinations"] },
      { text: "Social withdrawal, loss of motivation, decline in work or study", node: "primary", presents: ["behaviour-personality-change"] },
      { text: "Cannabis, stimulant or alcohol use", node: "drugs", presents: ["substance-misuse"] },
      { text: "Very high or very low mood with the beliefs", node: "mood", presents: ["altered-mood"] },
      { text: "Thoughts of harming others or self", node: "risk", presents: ["thoughts-or-threats-to-harm-others", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Disorganised speech or thought disorder; flat affect", node: "mse", presents: ["thought-disorder"] },
      { text: "Inattention, disorientation or fluctuating consciousness (suggests delirium)", node: "organic", presents: ["confusion-acute-and-chronic"] },
      { text: "Focal neurological signs, seizures or fever", node: "organic", presents: ["fits-seizures"] },
      { text: "Self-neglect, barricaded home, weapons", node: "risk", presents: ["self-neglect"] },
    ],
    labs: [
      { text: "Positive urine drug screen", node: "tests", claims: ["PSP-DEL-020"] },
      { text: "Abnormal thyroid function, calcium, glucose or inflammatory markers", node: "tests", claims: ["PSP-DEL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk assessment and full mental state examination with a cognitive screen",
        shows: {
          beginner: "Checks how safe the person and others are, and whether confusion suggests a body cause.",
          student: "Content and conviction of beliefs, intent to act, command hallucinations, suicidal thoughts; consciousness, attention and orientation to separate delirium from primary psychosis. Collateral history is essential.",
        },
        node: "risk",
        claims: ["PSP-DEL-020"],
      },
      { test: "Urine drug screen, full blood count, renal, liver and thyroid function, calcium, glucose", shows: "Drug use and treatable organic causes; baseline before antipsychotics.", node: "tests", claims: ["PSP-DEL-020"] },
      { test: "Physical and neurological examination", shows: "Fever, focal signs, signs of thyroid disease, intoxication or withdrawal.", node: "organic", claims: ["PSP-DEL-020"] },
    ],
    confirmatory: [
      { test: "Baseline physical health checks before antipsychotics: weight, waist, blood pressure, HbA1c or glucose, lipids, prolactin, and ECG when indicated", shows: "Baseline for metabolic, endocrine and cardiac side-effects.", node: "tests", claims: ["PSP-DEL-001"] },
      { test: "Brain imaging, EEG or lumbar puncture when neurological features, older age at onset or atypical features are present", shows: "Tumour, stroke, epilepsy, encephalitis.", node: "organic", claims: ["PSP-DEL-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment, including longitudinal observation", shows: "Confirms the diagnosis (schizophrenia, delusional disorder, mood disorder with psychosis) over time.", node: "primary", claims: ["PSP-DEL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Immediate risk to self or others: keep everyone safe, involve senior and crisis teams, and use mental health law if needed; police only for immediate danger", claims: ["PSP-DEL-020"] },
      { action: "Exclude and treat delirium and other organic causes first; treat intoxication and withdrawal", claims: ["PSP-DEL-020"] },
    ],
    firstLine: [
      { action: "First episode of psychosis: urgent referral to the early intervention in psychosis service; avoid starting an antipsychotic in primary care before specialist assessment unless advised", claims: ["PSP-DEL-001", "PSP-DEL-020"] },
      { action: "Antipsychotic medication chosen with the person, at the lowest effective dose, with regular physical health monitoring", claims: ["PSP-DEL-001", "PSP-DEL-020"] },
    ],
    definitive: [
      { action: "CBT for psychosis and family intervention; support with education, work and housing; help to stop cannabis and other drugs", claims: ["PSP-DEL-001", "PSP-DEL-020"] },
      { action: "Mood disorder with psychosis: treat the mood disorder alongside the psychosis; postpartum psychosis: urgent admission, ideally to a mother and baby unit", claims: ["PSP-DEL-020"] },
    ],
    escalation: [
      { action: "Home treatment or admission for high risk or inability to care for self; clozapine considered under specialist care for treatment-resistant schizophrenia; safeguarding for children or vulnerable adults at risk", claims: ["PSP-DEL-020"] },
    ],
  },
  reasoning: [
    { answer: "Beliefs combine perception, salience and reasoning, and are revised when evidence conflicts with them." },
    { answer: "Dopamine dysregulation, severe mood disorder, brain illness or drugs disturb salience and reasoning, so false beliefs become fixed." },
    { answer: "The person acts on or is preoccupied by the belief, with distress, withdrawal, risk to self or others and loss of function." },
    { answer: "Fixed false belief in clear consciousness, often with hallucinations, thought disorder or mood change; confusion suggests an organic cause." },
    { answer: "Most likely: schizophrenia spectrum, drug-induced psychosis, mood disorder with psychosis, delirium in older or medically ill people. Most dangerous: delirium, encephalitis, postpartum psychosis, psychosis with intent to harm." },
    { answer: "Intent to act, command hallucinations, suicidal thoughts, impaired consciousness, postpartum onset, neurological signs." },
    { answer: "Assess risk and exclude organic and drug causes, then refer early; treat with antipsychotics, psychological therapy and family support." },
    { answer: "Organic causes and delirium change the plan entirely; mood disorder adds mood treatment; risk decides setting and legal framework." },
  ],
  twist: {
    change: "The same beliefs develop over two days in a 74-year-old woman on a medical ward, who is drowsy at times, cannot keep her attention and has a urinary infection.",
    consequence: "Delirium, not a primary psychosis. Treat the infection and other precipitants, use delirium care measures, and avoid labelling her with a psychiatric diagnosis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how excess dopamine signalling might lead to a delusion of reference.",
      prompt: "What does mesolimbic dopamine normally signal?",
      keyPoints: ["Dopamine signals salience", "Excess striatal dopamine in psychosis", "Neutral events feel significant", "The person seeks an explanation", "The explanation becomes a fixed belief"],
      model: "Mesolimbic dopamine marks events as important. In psychosis, excess striatal dopamine makes neutral events, such as a television advert, feel personally significant. The person tries to explain this unusual experience, and the explanation (it is about me, they are watching me) becomes a delusion. Antipsychotics reduce the salience, though beliefs may take longer to fade.",
      rule: "Too much salience, then an explanation.",
    },
    q2: {
      kind: "recognition",
      stem: "Ten days after giving birth, a 29-year-old woman is confused, sleepless and says her baby has been replaced by an impostor. Her mood swings between elation and tearfulness.",
      prompt: "What is the most dangerous likely diagnosis and the response?",
      keyPoints: ["Early postpartum onset", "Delusions about the baby", "Mixed mood and confusion", "Risk to mother and baby", "Emergency admission, ideally to a mother and baby unit"],
      model: "Postpartum psychosis. It is a psychiatric emergency with risk of suicide and harm to the baby. Arrange same-day specialist assessment and admission, ideally to a mother and baby unit, and exclude organic causes.",
      answerLabel: "Postpartum psychosis",
      rule: "New baby, new delusions: emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 48-year-old man has been convinced for a year that his wife is having an affair. He checks her phone and follows her. He works normally, has no hallucinations, no thought disorder and no mood change.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Delusional disorder (jealous type)", why: "Correct. A single, fixed, non-bizarre delusion for months with otherwise preserved function." },
        { text: "Schizophrenia", why: "Would usually include hallucinations, thought disorder or negative symptoms and decline in function.", errorType: "discrimination" },
        { text: "Psychotic depression", why: "No mood disturbance.", errorType: "reading" },
        { text: "Obsessive-compulsive disorder", why: "Obsessions are recognised as one's own and resisted; this belief is held with full conviction.", errorType: "discrimination" },
        { text: "Mania", why: "No elevated mood or reduced need for sleep.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Delusional disorder: one encapsulated delusion with otherwise intact functioning. Jealous delusions carry a risk of violence to the partner.",
      rule: "One fixed belief, life otherwise intact: delusional disorder.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman presents with two weeks of persecutory beliefs. She is alert and orientated with a normal examination.",
      lead: "Which investigation is most appropriate first?",
      options: [
        { text: "Urine drug screen with full blood count, renal, liver and thyroid function, calcium and glucose", why: "Correct. Screens for drug and treatable organic causes and gives a baseline." },
        { text: "CT head", why: "Not routine without neurological signs or atypical features.", errorType: "application" },
        { text: "EEG", why: "Only if seizures or encephalitis are suspected.", errorType: "application" },
        { text: "Lumbar puncture", why: "Only if encephalitis is suspected.", errorType: "threshold" },
        { text: "No tests: refer directly", why: "Drug and organic causes should be screened for.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Bedside and blood tests first; reserve imaging and specialist tests for atypical presentations.",
      rule: "First psychosis: drug screen and bloods.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old man has a three-month history of persecutory delusions and auditory hallucinations. He has no intent to harm anyone and agrees to help.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to the early intervention in psychosis service", why: "Correct. Early specialist care improves outcomes." },
        { text: "Routine referral to a community mental health team", why: "Too slow for a first episode.", errorType: "threshold" },
        { text: "Start a high dose of an antipsychotic in primary care", why: "Specialist assessment first, and doses should be the lowest effective.", errorType: "application" },
        { text: "Reassure and review in three months", why: "Delays treatment; untreated psychosis worsens outcome.", errorType: "sequencing" },
        { text: "Prescribe a benzodiazepine only", why: "Does not treat psychosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Shortening untreated psychosis matters; early intervention teams provide medication, therapy and family support.",
      rule: "First psychosis: refer early.",
      safetyCritical: true,
    },
  },
  levels: {
    "Beliefs formed from perception, salience and reasoning, and updated by evidence": { beginner: "How we form and change beliefs" },
    "Dopamine dysregulation makes neutral events feel significant (schizophrenia, delusional disorder)": { beginner: "Ordinary things feel very important" },
    "Severe mood disorder colours beliefs (mania, psychotic depression)": { beginner: "Extreme mood shapes beliefs" },
    "Brain illness, delirium or medicines disturb perception and reasoning": { beginner: "Body illness affects the brain" },
    "Cannabis, stimulants or alcohol withdrawal provoke psychosis": { beginner: "Drugs can trigger it" },
    "Fixed false belief held with conviction (persecutory, reference, grandiose, nihilistic)": { beginner: "A firm, false belief" },
    "Hallucinations, thought disorder, negative symptoms or impaired consciousness": { beginner: "Other signs point to the cause" },
    "Positive drug screen or abnormal bloods or imaging in organic causes": { beginner: "Tests find drugs or body causes" },
    "Acting on delusions: harm to others or self, suicide and self-neglect": { beginner: "Danger from acting on beliefs" },
  },
  enquiry: {
    opening: "The themes of delusions change with the times: people once feared spirits or radio waves, and now fear cameras and the internet.",
    questions: [
      {
        question: "Why do the themes of delusions follow culture while their fixity is the same everywhere?",
        status: "emerging",
        answer: {
          beginner: "The brain change may make things feel strangely important, and the person explains this with ideas from the world around them.",
          student: "Salience and predictive processing models suggest a common disturbance in how significance is assigned and beliefs updated, with content drawn from culture and personal concerns.",
          advanced: "Cross-cultural studies show stable persecutory predominance with variable content; whether the form reflects one mechanism or several converging ones is not known.",
        },
        discriminate: "Do people with different delusional content share the same measurable change in belief updating?",
        limits: "Diagnosis and reporting of delusions differ between cultures, which complicates comparison.",
        claims: ["PSP-DEL-010"],
      },
    ],
  },
  sources: [S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-DEL-010", text: "Definition and types of delusions; belief formation, salience and predictive processing; dopamine dysregulation and the aberrant salience hypothesis; risk factors for psychosis; primary psychotic, mood, organic and substance-induced causes; mental state features that separate schizophrenia, delusional disorder and delirium; risk of acting on delusions, suicide and self-neglect; cultural content of delusions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-DEL-001", text: "First episode: offer an oral antipsychotic with family intervention and individual CBT; antipsychotic choice made jointly; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement disorders, with ECG in set circumstances; a 4 to 6 week trial at optimum dose; monitoring schedule; CBT of at least 16 sessions and family intervention of at least 10 sessions over 3 months to 1 year; depot antipsychotics when preferred or when avoiding covert non-adherence is a priority; clozapine after at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.3.4.1, 1.3.5.1, 1.3.6.1 to 1.3.6.5, 1.3.7.1, 1.3.7.2, 1.4.4.1, 1.4.4.2, 1.5.5.2, 1.5.5.3, 1.5.7.2", review: "unreviewed" },
    { id: "PSP-DEL-020", text: "Risk assessment and mental state examination with cognitive screen and collateral history; urine drug screen and bloods; physical and neurological examination; baseline physical health checks before antipsychotics; imaging, EEG or lumbar puncture when atypical; specialist assessment; managing immediate risk and mental health law; treating organic causes first; urgent referral to early intervention in psychosis; antipsychotics with monitoring; CBT for psychosis and family intervention; treatment of mood disorder; postpartum psychosis admission; home treatment, admission, clozapine for treatment resistance and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
