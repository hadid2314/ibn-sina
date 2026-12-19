import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Epilepsy. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const epilepsy: TopicPage = {
  slug: "epilepsy",
  vignette: {
    text:
      "A 19-year-old student is brought in after collapsing in a lecture. A friend says she suddenly went stiff, cried out and fell, then her arms and legs jerked rhythmically for about two minutes. Her lips turned blue. Afterwards she was confused and sleepy for half an hour and does not remember the event. She has bitten the side of her tongue and was incontinent of urine. She mentions that on some mornings, especially after late nights, her arms jerk and she drops her toothbrush. Examination, capillary glucose and ECG are normal.",
    question: "Which features make this a seizure and not a faint, and why do the morning jerks matter?",
    reveal:
      "A generalised tonic-clonic seizure in someone who also has myoclonic jerks, so this is epilepsy, probably juvenile myoclonic epilepsy, and not a single isolated seizure. The stiffening then rhythmic jerking, lateral tongue bite, cyanosis and prolonged confusion afterwards separate it from syncope. She needs urgent specialist assessment, an EEG, advice on driving and safety, and a choice of medicine that takes account of her being a young woman.",
  },
  summary: {
    beginner:
      "A seizure is a burst of abnormal electrical activity in the brain that briefly changes movement, awareness or sensation. Epilepsy means a lasting tendency to have seizures without an immediate trigger. Seizures can start in one area or involve the whole brain at once. Most people become seizure-free on regular medicine.",
    student:
      "Epilepsy is an enduring predisposition to unprovoked seizures: usually diagnosed after two unprovoked seizures more than 24 hours apart, or one with a high risk of recurrence. Seizures are classified by onset as focal (with awareness retained or impaired, and sometimes spreading to bilateral tonic-clonic) or generalised (tonic-clonic, absence, myoclonic, tonic, atonic). Causes are structural, genetic, infectious, metabolic, immune or unknown. Diagnosis is clinical, from the patient's and a witness's account, supported by ECG, electroencephalogram (EEG) and MRI. Anti-seizure medicine is chosen by seizure type and by the person: lamotrigine or levetiracetam for focal seizures; sodium valproate is highly effective for generalised epilepsies but is teratogenic and tightly restricted. Convulsive status epilepticus (5 minutes or more) is an emergency treated first with a benzodiazepine.",
    advanced:
      "The classification that matters for treatment is the epilepsy syndrome, not the single seizure: sodium channel blockers such as carbamazepine can worsen absence and myoclonic seizures in genetic generalised epilepsies. Roughly a third of people do not achieve seizure freedom with medicines; after two appropriate medicines fail, referral for assessment for surgery, neurostimulation or dietary treatment is warranted. Sudden unexpected death in epilepsy (SUDEP) is the main epilepsy-related cause of death, and its risk falls with control of tonic-clonic seizures.",
  },
  normal: {
    beginner: "Nerve cells in the brain pass on small electrical signals in an orderly way. 'Go' and 'stop' signals are kept in balance so that cells do not all fire together.",
    student:
      "Cortical neurones fire asynchronously. Excitation, mainly by glutamate, is balanced by inhibition, mainly by gamma-aminobutyric acid (GABA), and by ion channels that return the membrane to rest after each action potential. Surrounding inhibition stops local bursts from spreading.",
    advanced: "Thalamocortical circuits generate normal sleep rhythms; the same circuitry, abnormally synchronised, produces the 3 per second spike-and-wave discharge of absence seizures.",
  },
  keyPoints: [
    "The diagnosis rests on the history from the patient and an eyewitness.",
    "Lateral tongue biting and prolonged confusion afterwards favour a seizure over a faint.",
    "Every first seizure needs an ECG and urgent specialist assessment.",
    "A normal EEG does not exclude epilepsy.",
    "Convulsion lasting 5 minutes: treat as status epilepticus with a benzodiazepine and check the glucose.",
  ],
  mechanism: [
    {
      id: "predisposition",
      kind: "trigger",
      label: "Genetic tendency or a structural brain lesion",
      why: {
        beginner: "Some people are born with brain cells that fire more easily. Others have a scar or other damaged area that acts as a trouble spot.",
        student: "Genetic generalised epilepsies involve ion channel and receptor genes. Structural causes include hippocampal sclerosis, cortical malformations, stroke, tumour, head injury and previous infection. Sleep deprivation, alcohol, missed medicines and flashing lights lower the threshold.",
      },
      claims: ["NEU-EPI-010"],
    },
    {
      id: "imbalance",
      kind: "process",
      label: "Excitation outweighs inhibition in a neuronal network",
      from: [{ id: "predisposition", verb: "creates a network in which", type: "causes" }],
      why: {
        beginner: "The 'go' signals overpower the 'stop' signals in a group of brain cells.",
        student: "Enhanced glutamatergic excitation, impaired GABAergic inhibition or altered ion channel function makes neurones prone to sustained depolarisation. Most anti-seizure medicines act on these targets: sodium channels, GABA, calcium channels or synaptic vesicle release.",
      },
      claims: ["NEU-EPI-010"],
    },
    {
      id: "discharge",
      kind: "process",
      label: "Sudden hypersynchronous neuronal discharge",
      from: [{ id: "imbalance", verb: "allows", type: "causes" }],
      predict: "If the discharge starts in the motor strip for the right hand, what will the first symptom be?",
      why: {
        beginner: "A crowd of brain cells suddenly fires together, over and over, instead of each doing its own job.",
        student: "Large populations of neurones fire in synchrony. Onset may be focal, within one hemisphere, or generalised, engaging bilateral networks from the start.",
      },
      claims: ["NEU-EPI-010"],
    },
    {
      id: "focal",
      kind: "symptom",
      label: "Focal features: aura, automatisms, jerking of one limb",
      from: [{ id: "discharge", verb: "when confined to one region causes", type: "causes" }],
      why: {
        beginner: "What the person feels or does depends on which part of the brain is firing: a rising feeling in the stomach, a strange smell, lip-smacking or twitching of one hand.",
        student: "Temporal: epigastric rising sensation, déjà vu, olfactory aura, oral automatisms, impaired awareness. Frontal: brief motor seizures, often from sleep. Parietal: sensory symptoms. Occipital: visual phenomena. Post-ictal focal weakness (Todd's paresis) localises the onset.",
      },
      claims: ["NEU-EPI-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Discharge involves both hemispheres",
      from: [{ id: "discharge", verb: "spreads or starts bilaterally, so", type: "causes" }],
      why: "Consciousness is lost when bilateral networks are engaged. In generalised absence seizures the discharge is brief and non-convulsive: a blank stare for seconds with immediate recovery.",
      claims: ["NEU-EPI-010"],
    },
    {
      id: "gtcs",
      kind: "sign",
      label: "Tonic-clonic convulsion and post-ictal confusion",
      from: [{ id: "spread", verb: "produces", type: "causes" }],
      why: {
        beginner: "The body goes stiff, then jerks. Breathing is disturbed, the tongue may be bitten, and the person is muddled and sleepy afterwards while the brain recovers.",
        student: "Tonic phase (stiffening, cry, apnoea and cyanosis), then clonic phase (rhythmic jerking), often with lateral tongue biting and incontinence, then post-ictal drowsiness and confusion lasting minutes to hours. Lactate and prolactin may rise transiently.",
      },
      claims: ["NEU-EPI-010"],
    },
    {
      id: "eeg",
      kind: "lab",
      label: "Epileptiform discharges on EEG; lesion on MRI",
      from: [
        { id: "discharge", verb: "is recorded as", type: "reveals" },
        { id: "predisposition", verb: "may be shown by", type: "reveals" },
      ],
      why: "Interictal spikes or spike-and-wave support the diagnosis and classify the syndrome, but a single routine EEG is often normal in people with epilepsy and can be abnormal in people without it. MRI looks for a structural cause.",
      claims: ["NEU-EPI-010"],
    },
    {
      id: "status",
      kind: "complication",
      label: "Status epilepticus, injury, sudden unexpected death",
      from: [{ id: "gtcs", verb: "if prolonged or repeated leads to", type: "risk" }],
      why: "Seizures that do not stop cause hypoxia, acidosis, hyperthermia, rhabdomyolysis and neuronal injury; they also become harder to stop the longer they last. Other harms: drowning, burns, fractures, road traffic collisions, SUDEP, and effects on work, driving and mood.",
      claims: ["NEU-EPI-010"],
    },
  ],
  mindMap: [
    { label: "Focal onset", items: ["Aware", "Impaired awareness", "Focal to bilateral tonic-clonic"] },
    { label: "Generalised onset", items: ["Tonic-clonic", "Absence", "Myoclonic", "Tonic", "Atonic"] },
    { label: "Causes", items: ["Genetic", "Hippocampal sclerosis", "Stroke", "Tumour", "Head injury", "Infection", "Unknown"] },
    { label: "Mimics", items: ["Vasovagal syncope", "Cardiac arrhythmia", "Functional (dissociative) seizures", "Hypoglycaemia", "Migraine aura", "Transient ischaemic attack"] },
    { label: "Living with epilepsy", items: ["Driving rules", "Showers, not baths", "Contraception and pregnancy planning", "Sleep and alcohol", "SUDEP awareness", "Adherence"] },
  ],
  presentation: {
    symptoms: [
      { text: "Collapse with stiffening and rhythmic jerking, then confusion", node: "gtcs", presents: ["fits-seizures", "blackouts-and-faints"] },
      { text: "Warning sensation: rising stomach feeling, strange smell, déjà vu", node: "focal" },
      { text: "Blank spells with lip-smacking or fumbling, not recalled afterwards", node: "focal", presents: ["amnesia"] },
      { text: "Brief vacant staring many times a day in a child", node: "spread" },
      { text: "Morning limb jerks, dropping things", node: "discharge", presents: ["involuntary-movements"] },
    ],
    signs: [
      { text: "Lateral tongue bite, incontinence, injuries", node: "gtcs" },
      { text: "Post-ictal drowsiness, confusion or transient limb weakness", node: "gtcs", presents: ["confusion-acute-and-chronic", "limb-weakness"] },
      { text: "Usually normal examination between seizures", node: "predisposition" },
      { text: "Continuous or repeated convulsions without recovery", node: "status", presents: ["decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "EEG: focal spikes or generalised spike-and-wave; may be normal", node: "eeg" },
      { text: "MRI: hippocampal sclerosis, cortical malformation, tumour or scar; often normal", node: "eeg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Detailed history from the patient and an eyewitness (video if available)",
        shows: {
          beginner: "What happened before, during and after the attack is the best evidence for the diagnosis.",
          student: "Triggers, warning, appearance, duration, colour, tongue biting and recovery time distinguish seizure from syncope and from functional seizures. Ask about earlier unrecognised events: absences, myoclonic jerks, auras.",
        },
        node: "gtcs",
        claims: ["NEU-EPI-001"],
      },
      { test: "12-lead ECG, capillary and laboratory glucose, electrolytes including calcium and magnesium; pregnancy test where relevant", shows: "Identifies cardiac causes of collapse (long QT, heart block) and provoked seizures from metabolic causes, alcohol or drugs.", node: "predisposition", claims: ["NEU-EPI-001", "NEU-EPI-020"] },
    ],
    confirmatory: [
      { test: "Urgent referral (seen within 2 weeks) to a first seizure specialist; EEG to support the diagnosis and classify the syndrome", shows: "An EEG is considered when the history suggests epilepsy, ideally within 72 hours of a first seizure, and is never used to exclude it. Sleep-deprived, then ambulatory (up to 48 hours) recordings if the routine EEG is normal and doubt remains.", node: "eeg", claims: ["NEU-EPI-001"] },
    ],
    definitive: [
      { test: "MRI brain within 6 weeks of referral", shows: "Offered to everyone diagnosed with epilepsy except idiopathic generalised epilepsy and self-limited epilepsy with centrotemporal spikes; CT if MRI is contraindicated. No CT in the emergency department after a typical seizure in known epilepsy unless there are other concerns.", node: "eeg", claims: ["NEU-EPI-001"] },
      { test: "Video-EEG telemetry when the diagnosis is uncertain or surgery is being considered", shows: "Records typical events to separate epileptic from functional seizures and to localise onset.", node: "discharge", claims: ["NEU-EPI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During a seizure: protect from injury, note the time, do not restrain or put anything in the mouth; afterwards place in the recovery position and maintain the airway", claims: ["NEU-EPI-020"] },
      { action: "Convulsion lasting 5 minutes or more (status epilepticus): resuscitate and follow the person's emergency plan if there is one; otherwise give buccal midazolam or rectal diazepam in the community, or intravenous lorazepam if there is access; give a second dose if it has not stopped 5 to 10 minutes after the first", detail: "Look for hypoglycaemia, eclampsia, alcohol withdrawal and missed medicines.", claims: ["NEU-EPI-001"] },
    ],
    firstLine: [
      { action: "After diagnosis by a specialist, start a single anti-seizure medicine chosen by seizure type, age, sex, other medicines and the person's preferences: lamotrigine or levetiracetam for focal seizures (then carbamazepine, oxcarbazepine or zonisamide); ethosuximide for absence seizures", claims: ["NEU-EPI-001"] },
      { action: "Generalised tonic-clonic seizures: a choice of lamotrigine, levetiracetam or sodium valproate; myoclonic seizures: levetiracetam or sodium valproate", detail: "MHRA rules: do not start valproate in anyone under 55 unless two specialists independently agree there is no other effective, tolerated treatment (or reproductive risks do not apply); in women and girls who could become pregnant, only with the Pregnancy Prevention Programme. Carbamazepine, phenytoin and similar medicines can worsen absence and myoclonic seizures.", claims: ["NEU-EPI-001"] },
      { action: "Information and safety: driving (must stop and tell the DVLA; 12 months seizure-free for a car licence), bathing, heights and water, sleep and alcohol, adherence, SUDEP, and an agreed care plan", claims: ["NEU-EPI-002", "NEU-EPI-020"] },
    ],
    definitive: [
      { action: "If seizures continue: check adherence and diagnosis, increase the dose, then change to or add a second medicine", claims: ["NEU-EPI-020"] },
      { action: "Women of childbearing age: review contraception (enzyme-inducing medicines reduce the effectiveness of hormonal methods), plan pregnancy with the specialist team, and give high-dose folic acid before conception", claims: ["NEU-EPI-020"] },
    ],
    escalation: [
      { action: "Status epilepticus not controlled by two doses of benzodiazepine: intravenous levetiracetam, phenytoin or sodium valproate (levetiracetam may be quicker with fewer adverse effects); then another second-line option, then phenobarbital or general anaesthesia under expert guidance", claims: ["NEU-EPI-001"] },
      { action: "Seizures uncontrolled after two appropriate medicines: referral to a tertiary epilepsy centre for assessment for surgery, vagus nerve stimulation or ketogenic diet", claims: ["NEU-EPI-020"] },
    ],
  },
  reasoning: [
    { answer: "Cortical neurones fire out of step with one another, with excitation held in check by GABA-mediated inhibition and ion channel function." },
    { answer: "A genetic tendency or a structural lesion tips a network towards excitation, permitting sudden hypersynchronous discharge." },
    { answer: "Focal discharge gives symptoms of that region; bilateral involvement gives loss of consciousness and convulsion; prolonged seizures injure the brain and body." },
    { answer: "Stereotyped, brief, unprovoked episodes: convulsions with slow recovery, blank spells with automatisms, absences or myoclonic jerks." },
    { answer: "Vasovagal and cardiac syncope, functional seizures, hypoglycaemia, migraine, transient ischaemic attack, sleep disorders; and provoked seizures from alcohol withdrawal, drugs or metabolic upset." },
    { answer: "A convulsion of 5 minutes or more, repeated seizures without recovery, seizure with fever and confusion, head injury, pregnancy, or new focal signs." },
    { answer: "Confirm the diagnosis and syndrome, start one well-chosen medicine, address safety and lifestyle, and escalate stepwise if seizures continue." },
    { answer: "Seizure type decides the medicine; the possibility of pregnancy rules out valproate; a structural lesion or failure of two medicines raises surgery." },
  ],
  twist: {
    change: "The witness instead reports that the student felt hot and sick while standing in a crowded room, looked pale, slumped to the floor, had a few brief twitches of her arms for some seconds and was fully herself within a minute.",
    consequence: "This is vasovagal syncope with brief myoclonic jerks, which are common in faints. A prodrome, pallor, a short duration and rapid recovery point away from epilepsy. She needs an ECG and reassurance, not an EEG or anti-seizure medicine.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a seizure that begins in one temporal lobe can end as a generalised convulsion with loss of consciousness.",
      prompt: "What normally contains a local discharge, and what happens when that fails?",
      keyPoints: ["Focal onset in a hyperexcitable network", "Surround inhibition normally limits spread", "Discharge recruits adjacent cortex and crosses via commissural and subcortical pathways", "Bilateral involvement causes loss of awareness and tonic-clonic activity"],
      model: "A hyperexcitable focus generates a synchronous discharge. Normally inhibitory interneurones contain it. If inhibition is overwhelmed, the discharge recruits neighbouring cortex and spreads through the corpus callosum and subcortical circuits to both hemispheres, causing loss of consciousness and a bilateral tonic-clonic seizure.",
      rule: "Focal start, bilateral finish.",
    },
    q2: {
      kind: "recognition",
      stem: "A 7-year-old girl's teacher reports that she 'daydreams' many times a day: she stops mid-sentence, stares for about ten seconds with fluttering eyelids, then carries on as if nothing happened. Her schoolwork is slipping.",
      prompt: "What is the diagnosis, what would the EEG show, and what is the first-line medicine?",
      keyPoints: ["Childhood absence epilepsy", "Abrupt onset and offset with no post-ictal confusion", "3 per second generalised spike-and-wave, provoked by hyperventilation", "Ethosuximide"],
      model: "Childhood absence epilepsy. EEG shows generalised 3 per second spike-and-wave discharges, which hyperventilation can provoke. Ethosuximide is first line.",
      answerLabel: "Absence epilepsy",
      rule: "Brief stare, instant recovery: absence.",
    },
    q3: {
      kind: "management",
      stem: "A 34-year-old man with known epilepsy has been having a tonic-clonic seizure for 7 minutes in the emergency department. His airway is supported, he is on oxygen, intravenous access is in place and his capillary glucose is 5.8 mmol/L.",
      lead: "Which is the most appropriate next treatment?",
      options: [
        { text: "Intravenous lorazepam", why: "Correct. A benzodiazepine is first-line for convulsive status epilepticus." },
        { text: "Intravenous phenytoin", why: "A second-line option after benzodiazepines have failed.", errorType: "sequencing" },
        { text: "Oral levetiracetam", why: "Cannot be given orally to a convulsing patient and acts too slowly.", errorType: "application" },
        { text: "Rapid sequence induction with propofol", why: "Reserved for refractory status after first- and second-line treatment.", errorType: "sequencing" },
        { text: "Wait a further 10 minutes for the seizure to stop", why: "Seizures of 5 minutes or more are unlikely to stop on their own and become harder to treat.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Give a second benzodiazepine dose if the seizure continues, then a second-line intravenous agent, with early anaesthetic involvement.",
      rule: "Five minutes: benzodiazepine.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 22-year-old woman has been diagnosed by a neurologist with genetic generalised epilepsy with tonic-clonic seizures. She is sexually active and may want children in the future.",
      lead: "Which medicine should be avoided?",
      options: [
        { text: "Sodium valproate", why: "Correct. It carries a high risk of congenital malformations and neurodevelopmental disorders after exposure in pregnancy." },
        { text: "Lamotrigine", why: "A usual choice in women able to have children.", errorType: "knowledge" },
        { text: "Levetiracetam", why: "A usual choice in women able to have children.", errorType: "knowledge" },
        { text: "Folic acid", why: "Recommended before conception, not avoided.", errorType: "application" },
        { text: "Buccal midazolam as rescue treatment", why: "Appropriate for prolonged seizures.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Valproate is the most effective medicine for generalised epilepsies but is avoided where pregnancy is possible unless nothing else is suitable and a pregnancy prevention programme is in place.",
      rule: "Could become pregnant: not valproate.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old has an episode of collapse witnessed by a colleague.",
      lead: "Which feature most strongly favours an epileptic seizure over vasovagal syncope?",
      options: [
        { text: "Confusion lasting 30 minutes afterwards", why: "Correct. Prolonged post-ictal confusion is characteristic; recovery from syncope is rapid." },
        { text: "A few jerks of the limbs", why: "Brief myoclonic jerks are common in syncope.", errorType: "discrimination" },
        { text: "Urinary incontinence", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Pallor and sweating beforehand", why: "Favours syncope.", errorType: "reading" },
        { text: "Onset while standing in a hot room", why: "A typical trigger for vasovagal syncope.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The most useful discriminators are a lateral tongue bite and slow recovery for seizure, and a prodrome with pallor and rapid recovery for syncope.",
      rule: "Slow to come round: seizure.",
    },
  },
  levels: {
    "Genetic tendency or a structural brain lesion": { beginner: "A built-in tendency or a damaged patch of brain" },
    "Excitation outweighs inhibition in a neuronal network": { beginner: "'Go' signals overpower 'stop' signals" },
    "Sudden hypersynchronous neuronal discharge": { beginner: "A crowd of brain cells fires together" },
    "Focal features: aura, automatisms, jerking of one limb": { beginner: "Odd feelings, lip-smacking or twitching on one side" },
    "Discharge involves both hemispheres": { beginner: "The burst involves the whole brain" },
    "Tonic-clonic convulsion and post-ictal confusion": { beginner: "Stiffening, jerking, then muddled and sleepy" },
    "Epileptiform discharges on EEG; lesion on MRI": { beginner: "Brain wave test and scan look for the cause" },
    "Status epilepticus, injury, sudden unexpected death": { beginner: "Seizures that do not stop, injuries, rarely sudden death" },
  },
  enquiry: {
    opening: "A brain capable of a seizure at any moment spends nearly all its time working normally.",
    questions: [
      {
        question: "What makes a seizure start at one particular moment, and what makes it stop?",
        status: "unknown",
        answer: {
          beginner: "We do not fully know. Tiredness, alcohol and stress make seizures more likely, but most start without any obvious reason and stop by themselves within a couple of minutes.",
          student: "The epileptic network is permanently abnormal, yet seizures are intermittent. Fluctuations in sleep, hormones, metabolism and neuronal excitability are thought to bring the network close to a tipping point. Termination is attributed to energy depletion, accumulation of inhibitory substances such as adenosine, ionic shifts and active inhibition, but none is proven to be decisive.",
          advanced: "Long-term implanted EEG recordings show that many people have seizure cycles over days and weeks as well as daily rhythms, which makes probabilistic forecasting plausible. The failure of termination mechanisms in status epilepticus, including internalisation of GABA-A receptors that explains declining benzodiazepine response with time, shows that stopping is an active process.",
        },
        discriminate: "If seizures arise at predictable phases of slow cycles in excitability, forecasts from continuous recordings should outperform chance for an individual; if onset is random, they will not.",
        limits: "The best data come from small numbers of people with implanted devices and drug-resistant focal epilepsy, so they may not apply to other epilepsies.",
        claims: ["NEU-EPI-010"],
      },
    ],
  },
  sources: [S.dvlaFtd, S.ng217, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-EPI-010", text: "Definition of epilepsy; classification of seizures by onset; causes; balance of glutamatergic excitation and GABAergic inhibition and the targets of anti-seizure medicines; focal semiology by lobe; phases of a tonic-clonic seizure and the post-ictal state; thalamocortical basis of absence seizures; strengths and limits of EEG and MRI; harms of prolonged seizures, drug-resistant epilepsy and SUDEP; features that separate seizure from syncope. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-EPI-001", text: "Urgent referral within 2 weeks after a first seizure; history with eyewitness or video and examination; 12-lead ECG; be aware of metabolic causes; EEG considered to support (never exclude) the diagnosis, ideally within 72 hours, then sleep-deprived and ambulatory EEG; MRI within 6 weeks for most people with epilepsy, CT if MRI contraindicated, no routine CT after a typical seizure; first-line medicines by seizure type (generalised tonic-clonic: lamotrigine, levetiracetam or valproate; focal: lamotrigine or levetiracetam; absence: ethosuximide; myoclonic: levetiracetam or valproate) with MHRA valproate rules; status epilepticus at 5 minutes: benzodiazepine, second dose at 5 to 10 minutes, then IV levetiracetam, phenytoin or valproate, then phenobarbital or general anaesthesia.", source: "nice-ng217", locator: "Recommendations 1.1.1, 1.2.1 to 1.2.10, 1.3.1, 1.3.2, 1.3.7, box 2, 5.1.1, 5.1.4, 5.2.1, 5.2.2, 5.3.1, 5.4.2, 7.1.1 to 7.1.11", review: "unreviewed" },
    { id: "NEU-EPI-002", text: "Group 1 (car and motorcycle): first unprovoked seizure, stop driving and notify DVLA, for 6 months (12 months if an underlying cause raises the risk); epilepsy, 12 months from the last seizure; stroke, no driving for 1 month and notify only if a deficit (visual field, cognitive or limb) persists at 1 month; TIA, 1 month off driving after each episode without notifying. Group 2 rules are stricter (for example 5 years after a first unprovoked seizure, 1 year after stroke or TIA). Reflex syncope with a reliable prodrome not while driving: may drive without notifying. Eyesight: read a number plate at 20 metres in good daylight with Snellen 6/12 using both eyes, plus a minimum field. The licence holder has the legal duty to notify; doctors explain this, document advice, inform DVLA promptly if the patient cannot understand (for example dementia), and if a patient keeps driving when unfit after every reasonable effort to persuade them, disclose to the DVLA medical adviser.", source: "dvla-assessing-fitness-to-drive", locator: "Neurological disorders; visual disorders; appendix D; general information", review: "unreviewed" },
    { id: "NEU-EPI-020", text: "Blood tests after a first seizure; video-EEG telemetry; seizure first aid; driving and DVLA rules; contraception and folic acid; dose adjustment and tertiary referral for drug-resistant epilepsy (NG217 chapters 2 to 4 and 8 not yet read). Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
