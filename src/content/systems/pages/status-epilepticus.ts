import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Status epilepticus, centred on convulsive status in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 * Local hospital protocols set the exact medicines and doses.
 */
export const statusEpilepticus: TopicPage = {
  slug: "status-epilepticus",
  vignette: {
    text:
      "A 31-year-old woman with known epilepsy is brought in by ambulance. Her partner says she ran out of her tablets four days ago. She began jerking in all four limbs at home and has not stopped or woken since; the crew gave a medicine into her cheek twelve minutes ago. She is still convulsing, her oxygen saturation is 88% and her capillary glucose is 6.1 mmol/L.",
    question: "Why does the chance of stopping this with a first-line medicine fall the longer it continues?",
    reveal:
      "Convulsive status epilepticus. The brain's own mechanisms for ending a seizure have failed, and as the seizure goes on the receptors that benzodiazepines act on are taken off the surface of neurones, so the medicine has less to work on. She needs her airway and oxygenation supported, a second benzodiazepine dose given intravenously, then a second-line intravenous antiseizure medicine, with anaesthesia and intensive care if that fails.",
  },
  summary: {
    beginner:
      "Most seizures stop by themselves within a couple of minutes. Status epilepticus is a seizure that does not stop, or seizures that follow one another without the person waking up in between. It is an emergency because a long seizure starves the brain and body of oxygen and energy. Treatment is given in steps, quickly, until the seizure stops.",
    student:
      "Convulsive status epilepticus: a tonic-clonic seizure lasting 5 minutes or more, or repeated seizures without recovery of consciousness between them. Common causes: missed or changed antiseizure medicines, alcohol withdrawal, stroke, infection, head injury, tumour, hypoglycaemia and electrolyte disturbance. Stepwise treatment: ABCDE, oxygen, check glucose; a benzodiazepine (intravenous lorazepam, or buccal midazolam if there is no intravenous access), repeated once if the seizure continues; then an intravenous second-line agent (levetiracetam, phenytoin or sodium valproate); then general anaesthesia with intubation in intensive care. Give intravenous thiamine if alcohol excess or malnutrition is possible. Look for and treat the cause.",
    advanced:
      "The 5-minute operational threshold reflects the point at which a generalised convulsion is unlikely to end spontaneously; neuronal injury becomes likely with longer duration. Self-sustaining seizures involve internalisation of synaptic GABA-A receptors and recruitment of NMDA receptors, which explains time-dependent benzodiazepine resistance. As convulsions continue, movements may become subtle while electrical seizures persist, so an EEG is needed in anyone who does not wake. Non-convulsive status and dissociative (functional) seizures are the main recognition problems.",
  },
  normal: {
    beginner: "Brain cells pass signals using a balance of 'go' and 'stop' chemicals. When a seizure starts, the 'stop' system normally shuts it down within a minute or two.",
    student:
      "Excitation (glutamate acting on AMPA and NMDA receptors) is balanced by inhibition (gamma-aminobutyric acid, GABA, acting on GABA-A receptors). Seizures normally self-terminate through inhibitory feedback, ion shifts and energy depletion at the synapse.",
    advanced: "Benzodiazepines increase the frequency of GABA-A chloride channel opening and need receptors with a gamma subunit at the synapse to work.",
  },
  keyPoints: [
    "A convulsion lasting 5 minutes or more is treated as status epilepticus.",
    "Check glucose early in every seizing patient.",
    "Benzodiazepine first; no more than two doses in total, including any given before hospital.",
    "Second line is an intravenous antiseizure medicine; third line is general anaesthesia in intensive care.",
    "Not waking afterwards may be non-convulsive status: get an EEG.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Missed medicines, alcohol withdrawal, acute brain insult or metabolic upset",
      why: {
        beginner: "Something lowers the brain's resistance to seizures or directly irritates it.",
        student: "In known epilepsy the commonest trigger is low antiseizure medicine levels. New status needs a search for stroke, infection, trauma, tumour, hypoglycaemia, hyponatraemia, drugs and, in pregnancy, eclampsia.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "failure",
      kind: "process",
      label: "Seizure-terminating inhibition fails",
      from: [{ id: "cause", verb: "starts a seizure in which", type: "causes" }],
      why: {
        beginner: "The 'stop' system that normally ends a seizure is overwhelmed, so the electrical storm keeps going.",
        student: "Excess excitation and failing GABA-mediated inhibition make the seizure self-sustaining.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "receptors",
      kind: "process",
      label: "GABA-A receptors internalised, NMDA receptors recruited",
      from: [{ id: "failure", verb: "within minutes leads to", type: "worsens" }],
      predict: "Benzodiazepines act on GABA-A receptors at the synapse. What happens to their effect if those receptors leave the cell surface?",
      why: {
        beginner: "The longer the seizure lasts, the fewer 'stop' switches are left on the brain cells for the first medicine to use.",
        student: "Receptor trafficking reduces synaptic GABA-A receptors and increases excitatory NMDA receptors, so benzodiazepines lose potency with time. This is the reason for treating early and escalating fast.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "convulsion",
      kind: "sign",
      label: "Continuous or repeated tonic-clonic seizures without recovery",
      from: [{ id: "failure", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Stiffening and rhythmic jerking that does not stop, or stops and starts again before the person has woken.",
        student: "Generalised convulsions for 5 minutes or more. Later the movements can fade to twitching or nystagmus while the EEG still shows seizure activity.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "surge",
      kind: "compensation",
      label: "Sympathetic surge: tachycardia, hypertension, raised glucose",
      from: [{ id: "convulsion", verb: "at first is matched by", type: "compensates" }],
      why: {
        beginner: "The body pumps harder to keep the working brain and muscles supplied.",
        student: "For roughly the first half hour, catecholamine release raises cardiac output, blood pressure and cerebral blood flow to meet the huge metabolic demand.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "decomp",
      kind: "process",
      label: "Decompensation: hypoxia, hypotension, hyperthermia",
      from: [{ id: "surge", verb: "eventually fails, giving", type: "causes" }],
      why: {
        beginner: "The body cannot keep up. Breathing is poor, the temperature climbs and the blood pressure falls.",
        student: "Cerebral autoregulation fails, so brain perfusion follows a falling blood pressure. Impaired ventilation, sustained muscle activity and energy depletion follow.",
      },
      claims: ["NEU-SE-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Lactic acidosis, raised creatine kinase, falling glucose",
      from: [{ id: "decomp", verb: "is shown by", type: "reveals" }],
      why: "Anaerobic muscle work produces lactate; muscle breakdown raises creatine kinase and potassium; glucose, raised at first, can fall with prolonged seizures.",
      claims: ["NEU-SE-010"],
    },
    {
      id: "injury",
      kind: "complication",
      label: "Neuronal injury, aspiration, rhabdomyolysis and death",
      from: [
        { id: "decomp", verb: "leads to", type: "risk" },
        { id: "receptors", verb: "through excitotoxicity adds to", type: "risk" },
      ],
      why: {
        beginner: "A long seizure can permanently damage the brain and harm the lungs, kidneys and heart.",
        student: "Excitotoxic neuronal death (the hippocampus is vulnerable), cerebral oedema, aspiration pneumonia, arrhythmia, and acute kidney injury from rhabdomyolysis. Outcome depends mostly on the cause and the duration.",
      },
      claims: ["NEU-SE-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Missed antiseizure medicines", "Alcohol withdrawal", "Stroke", "Meningitis or encephalitis", "Head injury", "Tumour", "Hypoglycaemia", "Hyponatraemia", "Overdose", "Eclampsia"] },
    { label: "Types", items: ["Convulsive", "Non-convulsive", "Focal motor"] },
    { label: "Mimics", items: ["Dissociative (functional) seizures", "Syncope with jerks", "Rigors", "Dystonic reaction"] },
    { label: "Treatment steps", items: ["Airway, oxygen, glucose", "Benzodiazepine, two doses at most", "Levetiracetam, phenytoin or sodium valproate", "General anaesthesia and intensive care"] },
    { label: "Complications", items: ["Hypoxic brain injury", "Aspiration", "Rhabdomyolysis", "Arrhythmia", "Injury and fractures"] },
  ],
  presentation: {
    symptoms: [
      { text: "A convulsion that has not stopped after 5 minutes", node: "convulsion", presents: ["fits-seizures"] },
      { text: "Repeated seizures without waking in between", node: "convulsion", presents: ["decreased-loss-of-consciousness"] },
      { text: "History of missed medicines, alcohol, recent illness or head injury", node: "cause" },
    ],
    signs: [
      { text: "Generalised tonic-clonic movements, eyes open, cyanosis", node: "convulsion" },
      { text: "Tachycardia and hypertension early; hypotension and fever late", node: "decomp", presents: ["fever"] },
      { text: "Subtle twitching or persisting coma after the jerking stops", node: "convulsion", presents: ["confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Capillary glucose (low glucose is a reversible cause)", node: "cause" },
      { text: "Raised lactate with metabolic acidosis; raised creatine kinase", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary blood glucose, observations and blood gas",
        shows: {
          beginner: "A low sugar is a quick-to-fix cause. The gas shows how well the person is breathing.",
          student: "Hypoglycaemia, hypoxia, hypercapnia and lactic acidosis. Tests must not delay treatment.",
        },
        node: "labs",
        claims: ["NEU-SE-020"],
      },
      { test: "Urea and electrolytes, calcium, magnesium, full blood count, CRP, liver tests, creatine kinase, antiseizure medicine levels, toxicology and a pregnancy test where relevant", shows: "Metabolic causes, infection, low medicine levels and early rhabdomyolysis.", node: "cause", claims: ["NEU-SE-020"] },
    ],
    confirmatory: [
      { test: "CT head once the seizure is controlled (and lumbar puncture if infection is suspected and it is safe)", shows: "Stroke, haemorrhage, tumour or abscess in a first episode or when there are focal signs, trauma or fever.", node: "cause", claims: ["NEU-SE-020"] },
    ],
    definitive: [
      { test: "EEG", shows: "Confirms ongoing seizure activity when movements have stopped but the person has not woken, guides anaesthetic depth, and helps separate dissociative seizures.", node: "convulsion", claims: ["NEU-SE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Note the time; protect from injury; open the airway, give high-flow oxygen, secure intravenous access and check glucose", claims: ["NEU-SE-020"] },
      { action: "At 5 minutes give a benzodiazepine: intravenous lorazepam, or buccal midazolam (rectal diazepam is an alternative) if there is no intravenous access; follow the person's own emergency plan if they have one", claims: ["NEU-SE-001"] },
      { action: "Correct hypoglycaemia; give intravenous thiamine if alcohol excess or poor nutrition is suspected", claims: ["NEU-SE-020"] },
    ],
    firstLine: [
      { action: "If still seizing 5 to 10 minutes after the first dose, give a second benzodiazepine dose and seek expert help (call emergency services in the community)", claims: ["NEU-SE-001"] },
    ],
    definitive: [
      { action: "If seizures continue after two benzodiazepine doses: intravenous levetiracetam, phenytoin or sodium valproate (following MHRA valproate rules); levetiracetam may be quicker to give with fewer adverse effects. If one fails, try another under expert guidance", detail: "Phenytoin needs cardiac monitoring.", claims: ["NEU-SE-001", "NEU-SE-020"] },
      { action: "Find and treat the cause; restart or adjust the usual antiseizure medicines", claims: ["NEU-SE-020"] },
    ],
    escalation: [
      { action: "Refractory status: phenobarbital or general anaesthesia under expert guidance, with intensive care and EEG monitoring", claims: ["NEU-SE-001", "NEU-SE-020"] },
      { action: "Seizures in the second half of pregnancy or soon after birth: treat as eclampsia with magnesium sulfate and involve obstetrics", claims: ["NEU-SE-020"] },
    ],
  },
  reasoning: [
    { answer: "Inhibitory feedback normally ends a seizure within a minute or two." },
    { answer: "Inhibition fails and receptor changes make the seizure self-sustaining and less sensitive to benzodiazepines." },
    { answer: "Compensated at first, then hypoxia, acidosis, hyperthermia, falling blood pressure and neuronal injury." },
    { answer: "A convulsion of 5 minutes or more, or repeated seizures without recovery between them." },
    { answer: "Dissociative seizures, convulsive syncope, hypoglycaemia, rigors, eclampsia, and non-convulsive status in the person who does not wake." },
    { answer: "Any prolonged convulsion is an emergency; airway compromise, hypoglycaemia, pregnancy, fever with neck stiffness and head injury change the immediate plan." },
    { answer: "Support airway and oxygenation, give a benzodiazepine early, escalate on a fixed timetable to a second-line agent and then anaesthesia, and treat the cause." },
    { answer: "No intravenous access (use the buccal route), pregnancy, alcohol dependence, features of dissociative seizures, or failure to wake after the jerking stops." },
  ],
  twist: {
    change: "The same convulsion happens in a woman who is 34 weeks pregnant with a blood pressure of 170/110 mmHg and protein in her urine.",
    consequence: "This is eclampsia until proven otherwise. Magnesium sulfate, not a benzodiazepine ladder, is the specific treatment, with blood pressure control and planning for delivery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why benzodiazepines become less effective the longer a seizure continues.",
      prompt: "What happens to the receptors they act on?",
      keyPoints: ["Benzodiazepines enhance synaptic GABA-A receptors", "Prolonged seizures internalise these receptors", "NMDA receptors increase at the synapse", "So early treatment and prompt escalation matter"],
      model: "Benzodiazepines increase the opening of GABA-A chloride channels. During a prolonged seizure these receptors are moved from the synaptic membrane into the cell while excitatory NMDA receptors are moved to the surface. There are fewer targets for the medicine and more excitation, so the same dose does less. Treating at 5 minutes and escalating without delay gives the best chance of control.",
      rule: "Time is receptors.",
    },
    q2: {
      kind: "recognition",
      stem: "A man's convulsion stopped 40 minutes ago after two benzodiazepine doses and levetiracetam. He has not woken, his eyes are deviated to the left and his eyelids flicker.",
      prompt: "What should you suspect, and which test confirms it?",
      keyPoints: ["Failure to recover consciousness", "Subtle motor signs", "Sedation alone is a diagnosis of exclusion", "EEG"],
      model: "Non-convulsive (subtle) status epilepticus: electrical seizure activity continuing after visible convulsions have faded. An urgent EEG confirms it, and treatment is escalated as for refractory status.",
      answerLabel: "Non-convulsive status epilepticus; EEG",
      rule: "Not waking after a fit: think ongoing seizure.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old has been convulsing for 6 minutes on the ward. He has a working cannula. Oxygen is on and his glucose is 5.8 mmol/L.",
      lead: "Which medicine should be given first?",
      options: [
        { text: "Intravenous lorazepam", why: "Correct. A benzodiazepine is first line and the intravenous route is used when access is available." },
        { text: "Intravenous phenytoin", why: "A second-line agent, used after benzodiazepines.", errorType: "sequencing" },
        { text: "Intravenous propofol", why: "Third line, with intubation.", errorType: "sequencing" },
        { text: "Oral levetiracetam", why: "The oral route is unsafe and too slow in a convulsing patient.", errorType: "application" },
        { text: "Intravenous glucose", why: "His glucose is normal.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Benzodiazepine first, repeated once if needed, then a second-line intravenous antiseizure medicine.",
      rule: "Benzodiazepine, then second line, then anaesthesia.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman received buccal midazolam from the ambulance crew and intravenous lorazepam in the emergency department. She is still convulsing.",
      lead: "What is the next step?",
      options: [
        { text: "An intravenous second-line antiseizure medicine such as levetiracetam", why: "Correct. Two benzodiazepine doses have failed." },
        { text: "A third benzodiazepine dose", why: "More than two doses adds respiratory depression with little extra benefit.", errorType: "threshold" },
        { text: "Wait 30 minutes for the lorazepam to work", why: "Delay makes the seizure harder to stop.", errorType: "sequencing" },
        { text: "Urgent MRI of the brain", why: "Imaging follows seizure control.", errorType: "sequencing" },
        { text: "Oral carbamazepine through a nasogastric tube", why: "Too slow and not an emergency treatment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Doses given before hospital count towards the total of two.",
      rule: "Count the pre-hospital dose.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old has had 25 minutes of thrashing movements that wax and wane. Her eyes are tightly shut and resist opening, her pelvis thrusts, and her oxygen saturation and lactate are normal.",
      lead: "Which diagnosis best fits?",
      options: [
        { text: "Dissociative (functional) seizure", why: "Correct. Closed eyes that resist opening, a fluctuating course and normal lactate after a long event point away from an epileptic convulsion." },
        { text: "Convulsive status epilepticus", why: "Eyes are usually open, and 25 minutes of convulsion would raise lactate and lower saturation.", errorType: "discrimination" },
        { text: "Non-convulsive status epilepticus", why: "That has little or no movement.", errorType: "reading" },
        { text: "Convulsive syncope", why: "Jerks last seconds, with rapid recovery.", errorType: "discrimination" },
        { text: "Hypoglycaemic seizure", why: "Nothing suggests low glucose, and the features above would not be explained.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Recognising dissociative seizures avoids escalating sedation and intubation. No single sign is absolute, so senior review and EEG help.",
      rule: "Eyes shut tight and a normal lactate: reconsider.",
    },
  },
  levels: {
    "Missed medicines, alcohol withdrawal, acute brain insult or metabolic upset": { beginner: "Missed tablets, alcohol withdrawal, illness or low sugar" },
    "Seizure-terminating inhibition fails": { beginner: "The brain's 'stop' system fails" },
    "GABA-A receptors internalised, NMDA receptors recruited": { beginner: "'Stop' switches disappear, 'go' switches increase" },
    "Continuous or repeated tonic-clonic seizures without recovery": { beginner: "A fit that does not stop" },
    "Sympathetic surge: tachycardia, hypertension, raised glucose": { beginner: "The body pumps harder to keep up" },
    "Decompensation: hypoxia, hypotension, hyperthermia": { beginner: "The body can no longer keep up" },
    "Lactic acidosis, raised creatine kinase, falling glucose": { beginner: "Blood tests show strain on muscle and energy supply" },
    "Neuronal injury, aspiration, rhabdomyolysis and death": { beginner: "Lasting harm to brain, lungs and kidneys" },
  },
  enquiry: {
    opening: "The time after which a seizure counts as status epilepticus has been shortened over the years, and the reasons say something about how definitions are made.",
    questions: [
      {
        question: "Why treat at 5 minutes when lasting brain injury is thought to take much longer?",
        status: "established",
        answer: {
          beginner: "Almost all ordinary seizures are over in a couple of minutes. One that is still going at 5 minutes is unlikely to stop without help, and medicines work best when given early. So doctors act at the point where waiting stops being useful, not at the point where harm begins.",
          student: "Two time points are distinguished: the time beyond which a seizure is unlikely to self-terminate (about 5 minutes for a generalised convulsion) and the later time beyond which long-term consequences become likely. Treatment is tied to the first because benzodiazepine responsiveness falls with duration.",
          advanced: "The longer time point is drawn largely from animal work and observational human data, and differs by seizure type; for focal and absence status both points are much less certain. Outcome studies are confounded by cause, since the worst causes also produce the longest seizures.",
        },
        discriminate: "Comparing outcomes by duration within a single cause, such as medicine withdrawal in known epilepsy, would separate the effect of the seizure from the effect of the underlying illness.",
        limits: "Randomised comparison of treatment times is not ethical, so the thresholds rest on physiology and observation.",
        claims: ["NEU-SE-010"],
      },
    ],
  },
  sources: [S.ng217, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-SE-010", text: "Balance of excitation and inhibition, failure of seizure termination, GABA-A and NMDA receptor trafficking and time-dependent benzodiazepine resistance, compensated and decompensated phases, systemic complications, causes of status epilepticus, non-convulsive status and features of dissociative seizures. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-SE-001", text: "Convulsive status epilepticus is a seizure lasting 5 minutes or more: resuscitate; follow an emergency plan if available, otherwise buccal midazolam or rectal diazepam in the community or IV lorazepam with access; second dose if not stopped 5 to 10 minutes after the first; then IV levetiracetam, phenytoin or valproate (levetiracetam may be quicker with fewer adverse effects), then an alternative second-line option, then phenobarbital or general anaesthesia under expert guidance; be aware of hypoglycaemia, eclampsia, alcohol withdrawal, non-adherence and dissociative seizures.", source: "nice-ng217", locator: "Recommendations 7.1.1 to 7.1.12", review: "unreviewed" },
    { id: "NEU-SE-020", text: "Airway, oxygen, glucose and thiamine; blood tests, CT and lumbar puncture to find the cause; EEG; phenytoin cardiac monitoring; anaesthetic agents and intensive care for refractory status; magnesium sulfate for eclampsia. Not in NICE NG217 and not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
