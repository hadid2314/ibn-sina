import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Delirium. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const delirium: TopicPage = {
  slug: "delirium",
  vignette: {
    text:
      "An 84-year-old woman is two days out from surgery for a fractured hip. The nurses report that last night she was pulling at her cannula and calling for her late husband. This morning she is quiet and drowsy, drifts off mid-sentence and cannot say the months of the year backwards. Her daughter says that a week ago she was doing her own shopping and crossword. She is taking regular codeine, has not opened her bowels for four days, and her hearing aids are in a drawer.",
    question: "What separates this picture from dementia, and how many reversible contributors can you count?",
    reveal:
      "Delirium: an acute, fluctuating disturbance of attention and awareness, here mixed hyperactive and hypoactive, in a vulnerable older person after hip fracture surgery. The change over days, the inattention and the fluctuation distinguish it from dementia. Contributors include pain, opioids, constipation, sensory deprivation, an unfamiliar ward and possibly infection, urinary retention or electrolyte disturbance. Treatment is to find and correct every cause and to support her with good general care, not to sedate.",
  },
  summary: {
    beginner:
      "Delirium is sudden confusion that comes on over hours or days and goes up and down through the day. The person cannot concentrate and may be restless and seeing things, or unusually sleepy and quiet. It is the brain's reaction to something else being wrong in the body, such as an infection, a medicine, pain or an operation. It usually improves when the cause is treated.",
    student:
      "An acute, fluctuating syndrome of disturbed attention, awareness and cognition caused by an underlying physical illness, medicine or withdrawal state. Subtypes are hyperactive (agitated, hallucinating), hypoactive (withdrawn, drowsy; commonest and most often missed) and mixed. Risk factors are older age, dementia or cognitive impairment, frailty, hip fracture, severe illness and sensory impairment. Common precipitants: infection, medicines (opioids, benzodiazepines, antimuscarinics), alcohol or benzodiazepine withdrawal, hypoxia, metabolic disturbance, pain, constipation, urinary retention, dehydration and surgery. Screen with a tool such as the 4AT. Management is to identify and treat all causes, provide non-pharmacological support, and reserve short-term low-dose sedation for severe distress or risk of harm.",
    advanced:
      "Delirium is best understood as acute brain failure when a precipitating insult exceeds a person's cognitive reserve: a small insult suffices in a frail brain. Proposed mechanisms (cholinergic deficiency, dopaminergic excess, neuroinflammation, disordered network connectivity) are incompletely established and no drug reliably prevents or shortens it. It carries increased mortality, longer admission, loss of independence and a higher risk of later dementia, and may persist for weeks after the cause is treated.",
  },
  normal: {
    beginner: "Staying alert and able to concentrate depends on many brain areas working together, and on a steady supply of oxygen, sugar and the right chemical balance.",
    student:
      "Attention and arousal depend on the ascending reticular activating system, thalamus and widespread cortical networks, modulated by acetylcholine, dopamine and other neurotransmitters. These systems need stable oxygenation, perfusion, glucose and electrolytes, and a normal sleep-wake cycle.",
    advanced: "Ageing and neurodegeneration reduce cholinergic reserve and prime microglia, so systemic inflammation produces an exaggerated central response.",
  },
  keyPoints: [
    "Acute onset, fluctuating course, inattention: delirium until proven otherwise.",
    "Hypoactive delirium is the commonest type and the easiest to miss.",
    "Ask someone who knows the person: is this a change?",
    "Look for every cause; there is usually more than one.",
    "Avoid antipsychotics in Parkinson's disease and dementia with Lewy bodies.",
  ],
  mechanism: [
    {
      id: "vulnerable",
      kind: "trigger",
      label: "Vulnerable brain: age, dementia, frailty, sensory loss",
      why: {
        beginner: "An older or already damaged brain has less in reserve, so it copes less well when the body is stressed.",
        student: "Predisposing factors set the threshold: age over 65, dementia, previous delirium, frailty, multimorbidity, visual and hearing impairment, polypharmacy and alcohol excess.",
      },
      claims: ["NEU-DEL-010"],
    },
    {
      id: "insult",
      kind: "trigger",
      label: "Acute precipitant: infection, medicines, pain, surgery, metabolic upset",
      why: {
        beginner: "Something new happens: an infection, a new tablet, an operation, a blocked bladder or bowel, or not drinking enough.",
        student: "PINCH ME is one prompt: Pain, Infection, Nutrition, Constipation, Hydration, Medication, Environment. Add hypoxia, hypoglycaemia, electrolytes (sodium, calcium), urinary retention, withdrawal, stroke and head injury.",
      },
      claims: ["NEU-DEL-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Neurotransmitter imbalance and neuroinflammation",
      from: [
        { id: "insult", verb: "acts on the brain through", type: "causes" },
        { id: "vulnerable", verb: "amplifies", type: "worsens" },
      ],
      uncertain: true,
      predict: "If too little acetylcholine contributes, which group of medicines would you expect to precipitate delirium?",
      why: {
        beginner: "The body's illness upsets the brain's chemical messengers. The details are not fully understood.",
        student: "Leading hypotheses: reduced cholinergic activity, relative dopamine excess, and cytokines from systemic inflammation activating microglia. Antimuscarinic medicines precipitating delirium supports the cholinergic model.",
      },
      claims: ["NEU-DEL-010"],
    },
    {
      id: "network",
      kind: "process",
      label: "Failure of attention and arousal networks",
      from: [{ id: "neuro", verb: "disrupts", type: "causes" }],
      why: {
        beginner: "The parts of the brain that keep us awake, focused and aware stop working together.",
        student: "Global, potentially reversible cortical dysfunction. The sleep-wake cycle is disturbed, which is why symptoms are often worse in the evening and at night.",
      },
      claims: ["NEU-DEL-010"],
    },
    {
      id: "inattention",
      kind: "sign",
      label: "Inattention, altered alertness, fluctuation",
      from: [{ id: "network", verb: "shows as", type: "causes" }],
      why: "The core features. The person is easily distracted, cannot follow a conversation or recite the months backwards, and may be drowsy or hypervigilant. Lucid intervals are typical.",
      claims: ["NEU-DEL-010"],
    },
    {
      id: "psych",
      kind: "symptom",
      label: "Disorientation, hallucinations, agitation or withdrawal",
      from: [{ id: "network", verb: "also causes", type: "causes" }],
      why: {
        beginner: "The person may not know where they are, may see things that are not there and be frightened, or may become very quiet and sleepy.",
        student: "Disorganised thinking, visual hallucinations, persecutory ideas, and either agitation (hyperactive) or psychomotor slowing and reduced intake (hypoactive).",
      },
      claims: ["NEU-DEL-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Positive 4AT; tests reveal the precipitant",
      from: [
        { id: "inattention", verb: "is detected by", type: "reveals" },
        { id: "insult", verb: "is identified by", type: "reveals" },
      ],
      why: "The 4AT tests alertness, orientation, attention and acute change; a score of 4 or more suggests delirium. Bedside and blood tests find the cause: glucose, oxygen saturation, inflammatory markers, electrolytes, calcium, bladder scan.",
      claims: ["NEU-DEL-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Falls, dehydration, pressure damage, loss of independence, death",
      from: [
        { id: "psych", verb: "leads to", type: "risk" },
        { id: "inattention", verb: "leads to", type: "risk" },
      ],
      why: "Agitation causes falls and pulled lines; hypoactivity causes poor intake, aspiration, pressure ulcers and deconditioning. Delirium is linked to longer admissions, new care home placement, later dementia and higher mortality.",
      claims: ["NEU-DEL-010"],
    },
  ],
  mindMap: [
    { label: "Who is at risk", items: ["Age over 65", "Dementia", "Hip fracture", "Severe illness", "Poor sight or hearing", "Previous delirium"] },
    { label: "Precipitants", items: ["Infection", "Opioids, benzodiazepines, antimuscarinics", "Alcohol withdrawal", "Hypoxia", "Low sodium or high calcium", "Pain", "Constipation", "Urinary retention", "Dehydration", "Surgery"] },
    { label: "Types", items: ["Hyperactive", "Hypoactive", "Mixed"] },
    { label: "Supportive care", items: ["Glasses and hearing aids", "Clock, calendar, familiar faces", "Sleep at night, light by day", "Fluids, food, bowels", "Mobilise", "Avoid ward moves and catheters"] },
    { label: "Not delirium", items: ["Dementia", "Depression", "Psychosis", "Non-convulsive seizures", "Dysphasia from stroke"] },
  ],
  presentation: {
    symptoms: [
      { text: "New or worse confusion over hours to days, reported by family or staff", node: "inattention", presents: ["confusion-acute-and-chronic"] },
      { text: "Seeing things, fearfulness, suspiciousness", node: "psych", presents: ["hallucinations"] },
      { text: "Restlessness, wandering, pulling at lines", node: "psych", presents: ["agitation"] },
      { text: "Sleepiness, withdrawal, not eating or drinking", node: "psych", presents: ["appetite-change"] },
      { text: "Reversed sleep pattern, worse in the evening", node: "network", presents: ["sleep-problems"] },
    ],
    signs: [
      { text: "Cannot sustain attention (months of the year backwards)", node: "inattention" },
      { text: "Drowsy or hyperalert; varies between assessments", node: "inattention", presents: ["decreased-loss-of-consciousness"] },
      { text: "Signs of a cause: fever, hypoxia, palpable bladder, loaded rectum, pain", node: "insult", presents: ["fever", "constipation-presentation"] },
      { text: "New fall or reduced mobility", node: "harm", presents: ["falls"] },
    ],
    labs: [
      { text: "4AT score of 4 or more", node: "screen" },
      { text: "Abnormal glucose, sodium, calcium, renal function or inflammatory markers", node: "screen", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside cognitive screen (4AT) and a collateral history of baseline function",
        shows: {
          beginner: "A short set of questions shows whether attention has failed, and a relative confirms whether this is new.",
          student: "Establishes the syndrome and that it is an acute change. Hypoactive cases are missed unless everyone at risk (65 and over, cognitive impairment, hip fracture, severe illness) is observed daily; use the 4AT, or CAM-ICU or ICDSC in critical care.",
        },
        node: "screen",
        claims: ["NEU-DEL-001"],
      },
      { test: "Observations, oxygen saturation, capillary glucose, pain assessment, full examination including bladder and rectum, and medicines review", shows: "The quickest route to the common causes. Review every recent addition, dose change and omission, including alcohol.", node: "insult", claims: ["NEU-DEL-020"] },
    ],
    confirmatory: [
      { test: "Full blood count, urea and electrolytes, calcium, liver function, C-reactive protein, thyroid function; ECG; chest radiograph; bladder scan", shows: "Infection, metabolic disturbance, cardiac events and retention. Urine is sent for culture when there are urinary symptoms or signs of sepsis; a positive dipstick alone in an older person does not establish urinary infection.", node: "screen", claims: ["NEU-DEL-020"] },
    ],
    definitive: [
      { test: "CT head when there are focal signs, head injury, a fall on anticoagulants or no other cause; EEG or lumbar puncture in selected cases", shows: "Stroke, subdural haematoma or another intracranial cause. EEG can identify non-convulsive status epilepticus; lumbar puncture is for suspected meningitis or encephalitis.", node: "insult", claims: ["NEU-DEL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the causes found: oxygen, antibiotics for proven or likely infection, analgesia, fluids, laxatives, relief of urinary retention, correction of glucose and electrolytes", claims: ["NEU-DEL-020"] },
      { action: "Stop or reduce culprit medicines; treat alcohol withdrawal with a benzodiazepine and give thiamine", claims: ["NEU-DEL-020"] },
    ],
    firstLine: [
      { action: "Supportive care: reorientation, glasses and hearing aids, familiar people and objects, good lighting by day and quiet at night, hydration and nutrition, early mobilisation, continuity of staff, avoiding bed moves, catheters and restraint", claims: ["NEU-DEL-001"] },
      { action: "If distressed or agitated: verbal and non-verbal de-escalation first; involve family or carers", claims: ["NEU-DEL-001"] },
    ],
    definitive: [
      { action: "If the person is a risk to themselves or others, or severely distressed, and de-escalation has failed: consider short-term haloperidol (usually 1 week or less), starting at the lowest dose and titrating cautiously", detail: "Avoid antipsychotics in Parkinson's disease and dementia with Lewy bodies, and check the QT interval; a small dose of lorazepam is the usual alternative.", claims: ["NEU-DEL-001","NEU-DEL-020"] },
      { action: "Assess mental capacity for each decision and act in the person's best interests where it is lacking; explain delirium to the patient and family; reassess cognition after recovery, as an underlying dementia may be revealed", claims: ["NEU-DEL-020"] },
    ],
    escalation: [
      { action: "Not improving, or no cause found: re-examine from the start, repeat tests, consider intracranial causes and non-convulsive seizures, and involve geriatric medicine or liaison psychiatry", claims: ["NEU-DEL-001","NEU-DEL-020"] },
    ],
  },
  reasoning: [
    { answer: "Attention and arousal rely on brainstem, thalamic and cortical networks that need stable oxygen, glucose, electrolytes and neurotransmitter balance." },
    { answer: "An acute insult in a vulnerable brain disturbs neurotransmission and causes global, usually reversible, failure of those networks." },
    { answer: "Inattention, altered alertness and disorganised thinking, leading to falls, poor intake, complications of immobility and worse long-term outcomes." },
    { answer: "Confusion that is new over hours to days, fluctuates, and is worse at night; agitated, or quiet and sleepy." },
    { answer: "Dementia (insidious, alert, attention preserved early), depression, primary psychosis, non-convulsive status epilepticus, receptive dysphasia." },
    { answer: "Sepsis, hypoxia, hypoglycaemia, alcohol withdrawal, head injury on anticoagulants and stroke are the causes that cannot wait." },
    { answer: "Find and treat every cause, make the environment and care supportive, and use medicines only for severe distress or risk." },
    { answer: "Parkinsonism rules out haloperidol; alcohol withdrawal is treated with benzodiazepines; focal signs or a fall on anticoagulants mean a CT head." },
  ],
  twist: {
    change: "The same woman has a two-year history of visual hallucinations of children in the room, a shuffling gait and marked day-to-day variation in alertness, and she became rigid and much worse after a single dose of haloperidol.",
    consequence: "This suggests dementia with Lewy bodies, with severe antipsychotic sensitivity. Antipsychotics are stopped and avoided; if sedation is essential a small dose of lorazepam is used, and she needs specialist memory assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an uncomplicated chest infection may cause delirium in a 90-year-old with dementia but not in a healthy 40-year-old.",
      prompt: "Use the idea of predisposing and precipitating factors.",
      keyPoints: ["Delirium occurs when the insult exceeds brain reserve", "Dementia and ageing lower the threshold", "Systemic inflammation has an exaggerated effect on a primed brain", "A minor precipitant is enough in a vulnerable person"],
      model: "Delirium results from the interaction of baseline vulnerability and acute insult. The older person with dementia has reduced cholinergic and cognitive reserve and a brain primed to over-react to systemic inflammation, so a modest infection tips attention networks into failure. The younger person has enough reserve to tolerate the same insult.",
      rule: "Low reserve, small insult; high reserve, large insult.",
    },
    q2: {
      kind: "recognition",
      stem: "On a surgical ward a nurse describes an 81-year-old man as 'no trouble at all today, he has slept since breakfast and has not touched his meals'. Yesterday he was chatting and walking with a frame.",
      prompt: "What should be suspected and what is the first step?",
      keyPoints: ["Hypoactive delirium", "Acute change from baseline", "Screen with the 4AT", "Look for causes: observations, glucose, medicines, examination"],
      model: "Hypoactive delirium. A quiet, sleepy patient who has changed from yesterday needs a delirium screen and a search for causes, starting with observations, glucose, oxygen saturation and a medicines review.",
      answerLabel: "Hypoactive delirium",
      rule: "Quiet and sleepy is not the same as settled.",
    },
    q3: {
      kind: "management",
      stem: "A 79-year-old woman with a urinary catheter and a chest infection becomes confused and restless on her second night in hospital. She is trying to climb out of bed but is not aggressive. Antibiotics have been started.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Reorientation, reassurance, her glasses and hearing aids, and a review for pain, retention and constipation", why: "Correct. Non-pharmacological measures and treating causes come first." },
        { text: "Intramuscular haloperidol", why: "Reserved for severe distress or risk of harm after de-escalation has failed.", errorType: "sequencing" },
        { text: "Oral diazepam at night", why: "Benzodiazepines worsen delirium except in withdrawal states.", errorType: "mechanism" },
        { text: "Bed rails and wrist restraints", why: "Restraint increases agitation and injury.", errorType: "application" },
        { text: "Move her to a side room on another ward", why: "Ward moves and isolation worsen disorientation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Removing the catheter when possible, correcting sensory deficits and treating discomfort often settle agitation without medicines.",
      rule: "Causes and comfort before sedation.",
    },
    q4: {
      kind: "discrimination",
      stem: "A daughter asks whether her 82-year-old father's confusion is dementia or delirium.",
      lead: "Which feature most strongly favours delirium?",
      options: [
        { text: "Onset over two days with marked fluctuation and inattention", why: "Correct. Acute onset, fluctuation and inattention are the defining features." },
        { text: "Poor recall of recent events", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Disorientation in time", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Gradual decline over two years", why: "Typical of dementia.", errorType: "reading" },
        { text: "Difficulty managing finances", why: "Suggests chronic functional decline.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The two often coexist: dementia is the strongest risk factor for delirium, so an acute change in someone with dementia is delirium until proven otherwise.",
      rule: "Days and fluctuating: delirium. Years and steady: dementia.",
    },
    q5: {
      kind: "management",
      stem: "A 76-year-old man with Parkinson's disease has delirium from pneumonia. Despite de-escalation he is extremely distressed and has struck a nurse. Sedation is judged necessary.",
      lead: "Which medicine is most appropriate?",
      options: [
        { text: "Low-dose lorazepam", why: "Correct. Antipsychotics that block dopamine are avoided in Parkinson's disease." },
        { text: "Haloperidol", why: "A dopamine antagonist that can cause severe worsening of parkinsonism.", errorType: "application" },
        { text: "Metoclopramide", why: "An antiemetic dopamine antagonist; not a sedative and harmful here.", errorType: "knowledge" },
        { text: "Procyclidine", why: "An antimuscarinic that worsens delirium.", errorType: "mechanism" },
        { text: "Omitting his levodopa", why: "Parkinson's medicines must be given on time; omission causes harm.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The same caution applies in dementia with Lewy bodies. Any sedation is short term, at the lowest dose, with daily review.",
      rule: "Parkinsonism: no haloperidol.",
      safetyCritical: true,
    },
  },
  levels: {
    "Vulnerable brain: age, dementia, frailty, sensory loss": { beginner: "An older or frail brain with less in reserve" },
    "Acute precipitant: infection, medicines, pain, surgery, metabolic upset": { beginner: "A new illness, medicine, pain or operation" },
    "Neurotransmitter imbalance and neuroinflammation": { beginner: "The brain's chemical messengers are upset" },
    "Failure of attention and arousal networks": { beginner: "Alertness and focus break down" },
    "Inattention, altered alertness, fluctuation": { beginner: "Cannot concentrate; comes and goes" },
    "Disorientation, hallucinations, agitation or withdrawal": { beginner: "Muddled, seeing things, restless or very quiet" },
    "Positive 4AT; tests reveal the precipitant": { beginner: "A short bedside test, then tests for the cause" },
    "Falls, dehydration, pressure damage, loss of independence, death": { beginner: "Falls, poor eating and drinking, slower recovery" },
  },
  enquiry: {
    opening: "Delirium is among the commonest complications of a hospital stay, yet there is still no agreed account of what is happening in the brain.",
    questions: [
      {
        question: "Why can an infection in the bladder or chest, far from the brain, stop the brain paying attention?",
        status: "debated",
        answer: {
          beginner: "Signals from the inflamed body reach the brain and upset its chemistry. Exactly how is still being worked out.",
          student: "Several mechanisms are proposed and probably overlap: inflammatory cytokines crossing or signalling across the blood-brain barrier and activating microglia, reduced cholinergic transmission, relative dopamine excess, and stress hormones. None fully explains the syndrome, and none has yet yielded a reliable drug treatment.",
          advanced: "The cholinergic hypothesis is supported by the effect of antimuscarinic medicines, yet trials of cholinesterase inhibitors have not shown benefit. Neuroinflammatory and network disconnection models are active research areas. Delirium may be a final common pathway of several mechanisms, differing between, for example, sepsis and opioid toxicity.",
        },
        discriminate: "If one mechanism were dominant, a drug targeting it should prevent or shorten delirium across causes; if delirium is several conditions, treatments would work only in subgroups defined by cause.",
        limits: "Human studies are small and hard to interpret because delirious patients are heterogeneous and often cannot consent to research.",
        claims: ["NEU-DEL-010"],
      },
    ],
  },
  sources: [S.cg103, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-DEL-010", text: "Definition and subtypes of delirium; predisposing and precipitating factors and the threshold model; proposed mechanisms (cholinergic deficiency, dopamine excess, neuroinflammation) and their uncertainty; core clinical features and distinction from dementia; complications and association with mortality, institutionalisation and later dementia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-DEL-001", text: "CG103: assess everyone on arrival in hospital or long-term care for risk (65 or older, past or present cognitive impairment or dementia, current hip fracture, severe illness) and observe at least daily for recent changes in cognition, perception, physical function or behaviour, watching for hypoactive delirium. Assess indicators with the 4AT (CAM-ICU or ICDSC in critical care and recovery). Prevention: a tailored multicomponent package within 24 hours of admission (orientation, hydration, oxygen, infection, mobility, pain, medicines review, nutrition, sensory aids, sleep) and familiar staff without unnecessary moves. Treatment: find and manage causes; reorientate and reassure; de-escalate distress first; if ineffective, consider short-term haloperidol (usually 1 week or less) at the lowest dose, minding MHRA advice on cardiac and neurological risks, especially in Parkinson's disease and Lewy body dementia. If delirium does not resolve, re-evaluate causes and assess for dementia. If delirium and dementia cannot be separated, treat the delirium first.", source: "nice-cg103", locator: "Recommendations 1.2.1, 1.3.1, 1.3.2, 1.4.1 to 1.4.13, 1.5.1, 1.6.1 to 1.6.4, 1.7.1 to 1.7.5", review: "unreviewed" },
    { id: "NEU-DEL-020", text: "Specific investigations (bloods, ECG, chest radiograph, CT head, EEG, lumbar puncture); alcohol withdrawal treatment; mental capacity. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
