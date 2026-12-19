import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fits and seizures (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * Epilepsy and status epilepticus have their own condition pages.
 */
export const fitsSeizures: TopicPage = {
  slug: "fits-seizures",
  vignette: {
    text:
      "A 24-year-old man is brought in after collapsing at a party. His friend saw him go stiff, cry out and fall, then jerk all four limbs for about two minutes. He bit the side of his tongue, was incontinent of urine, and was confused and sleepy for half an hour afterwards. He had been awake most of the previous two nights. He is now alert with a normal examination.",
    question: "Was this a seizure, what might have caused it, and what should be done first?",
    reveal:
      "A generalised tonic-clonic seizure: abrupt stiffening and cry, rhythmic jerking, lateral tongue bite and prolonged post-ictal confusion. Check glucose, sodium, calcium and an ECG, ask about alcohol and drugs, and examine for focal signs. Advise him not to drive and to inform the DVLA, give safety advice, and refer for urgent specialist assessment. Sleep deprivation may have lowered his threshold.",
  },
  summary: {
    beginner:
      "A seizure is a burst of abnormal electrical activity in the brain. It can make someone jerk, stare, or behave oddly, and they may not remember it. Some seizures have a clear trigger such as low blood sugar or alcohol withdrawal; repeated seizures without a trigger are epilepsy. Fainting and other conditions can look like seizures.",
    student:
      "A seizure is transient abnormal, excessive, synchronous neuronal activity. First establish whether the event was a seizure (versus syncope, including convulsive syncope, functional or dissociative seizures, cardiac arrhythmia or hypoglycaemia). Then decide whether it was provoked (acute symptomatic: hypoglycaemia, hyponatraemia, hypocalcaemia, alcohol or benzodiazepine withdrawal, drugs, head injury, stroke, CNS infection, eclampsia) or unprovoked. Then classify: focal onset (with or without impaired awareness, can spread to bilateral tonic-clonic) or generalised onset (tonic-clonic, absence, myoclonic, atonic). A seizure lasting 5 minutes or more, or repeated seizures without recovery between, is status epilepticus and needs treatment at once.",
    advanced:
      "A single seizure does not make epilepsy; the diagnosis requires two unprovoked seizures more than 24 hours apart, or one with a high recurrence risk (for example an epileptiform EEG or structural lesion). The EEG is supportive, not diagnostic: a normal interictal EEG does not exclude epilepsy, and non-specific abnormalities are common in people without it.",
  },
  normal: {
    beginner: "Brain cells talk to each other with tiny electrical signals, and there are brakes that stop the signals spreading out of control.",
    student:
      "Cortical activity depends on a balance between excitation (glutamate) and inhibition (GABA). Ion channels set neuronal excitability, and inhibitory interneurones keep activity local and unsynchronised. Glucose, sodium, calcium and magnesium all influence the seizure threshold.",
    advanced: "Thalamocortical circuits generate the oscillations of sleep; their abnormal synchrony underlies the spike-and-wave of absence seizures.",
  },
  keyPoints: [
    "Was it a seizure? A witness account is the most useful evidence.",
    "Check capillary glucose, sodium, calcium and an ECG after any first seizure.",
    "Seizure lasting 5 minutes or more: status epilepticus; give a benzodiazepine.",
    "Prolonged confusion, lateral tongue biting and cyanosis favour seizure; rapid recovery and pallor favour syncope.",
    "After a first seizure: advise not to drive, give safety advice, and refer urgently to a specialist.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Excitation and inhibition are balanced in cortical networks",
      why: {
        beginner: "The brain normally keeps its electrical activity under control.",
        student: "Anything that increases excitation, reduces inhibition or destabilises membranes lowers the seizure threshold.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "provoked",
      kind: "process",
      label: "Acute provocation: metabolic, toxic, withdrawal, acute brain injury",
      from: [{ id: "balance", verb: "is tipped acutely by", type: "causes" }],
      why: {
        beginner: "Low blood sugar, low salt, stopping alcohol suddenly, drugs, head injury or infection can trigger a seizure in anyone.",
        student: "Hypoglycaemia, hyponatraemia, hypocalcaemia, alcohol or benzodiazepine withdrawal, stimulant drugs, medicines that lower the threshold, head injury, stroke, meningitis or encephalitis, eclampsia. Sleep deprivation lowers the threshold.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "focal",
      kind: "process",
      label: "Focal onset from a cortical region, sometimes spreading",
      from: [{ id: "balance", verb: "fails in one area in", type: "causes" }],
      why: {
        beginner: "The storm starts in one part of the brain, so the first symptoms depend on what that part does.",
        student: "Temporal lobe: déjà vu, rising epigastric sensation, smell, lip smacking, impaired awareness. Frontal: brief, often nocturnal, motor. Occipital: visual phenomena. May spread to bilateral tonic-clonic. Causes include scarring, tumour, stroke and malformations.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "generalised",
      kind: "process",
      label: "Generalised onset through both hemispheres",
      from: [{ id: "balance", verb: "fails across both hemispheres in", type: "causes" }],
      why: {
        beginner: "The storm involves the whole brain from the start, so the person loses consciousness straight away.",
        student: "Tonic-clonic, absence (brief staring in children), myoclonic (jerks, often in the morning) and atonic seizures. Often genetic generalised epilepsies, such as juvenile myoclonic epilepsy.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "mimic",
      kind: "process",
      label: "Mimics: syncope, arrhythmia, functional seizures",
      from: [{ id: "balance", verb: "is not the problem in", type: "causes" }],
      why: {
        beginner: "Fainting, heart rhythm problems and seizures driven by distress can all look like epileptic fits.",
        student: "Brief jerks are common in syncope when the brain is starved of blood (convulsive syncope). Cardiac arrhythmia must not be missed. Functional (dissociative) seizures are common and often coexist with epilepsy.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "features",
      kind: "sign",
      label: "Witness account, tongue bite and recovery separate seizure from syncope",
      from: [
        { id: "generalised", verb: "shows", type: "reveals" },
        { id: "mimic", verb: "differs from seizure in", type: "reveals" },
      ],
      predict: "A woman fainted while standing in a hot queue, jerked briefly, and was talking normally within a minute. Seizure or syncope?",
      why: {
        beginner: "What happened before, during and after the event is the strongest clue.",
        student: "Favour seizure: no trigger, aura, cry, lateral tongue biting, cyanosis, prolonged jerking, prolonged post-ictal confusion, head turning. Favour syncope: posture or trigger (standing, heat, pain), prodrome of lightheadedness, pallor, brief jerks, rapid recovery. Eyes closed and resisting opening, or a fluctuating long event, suggest functional seizures.",
      },
      claims: ["NEP-SEIZ-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Glucose, electrolytes, ECG, then EEG and MRI",
      from: [
        { id: "provoked", verb: "is found by", type: "reveals" },
        { id: "focal", verb: "is localised by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests and a heart tracing look for triggers; brain wave tests and scans look for a cause in the brain.",
        student: "Capillary glucose, sodium, calcium, magnesium, renal and liver function, FBC; ECG for long QT, Brugada pattern, heart block or pre-excitation; pregnancy test where relevant. CT head if focal signs, head injury, anticoagulation or not recovering. EEG and MRI arranged by the specialist.",
      },
      claims: ["NEP-SEIZ-020"],
    },
    {
      id: "status",
      kind: "complication",
      label: "Status epilepticus, injury and sudden death",
      from: [
        { id: "generalised", verb: "if it does not stop becomes", type: "risk" },
        { id: "provoked", verb: "can progress to", type: "risk" },
      ],
      why: {
        beginner: "A fit that does not stop can damage the brain and be fatal; fits also cause falls, burns and drowning.",
        student: "After about 5 minutes, seizures are less likely to stop on their own and become harder to stop with treatment. Risks: hypoxia, aspiration, rhabdomyolysis, neuronal injury. Sudden unexpected death in epilepsy (SUDEP) is linked to uncontrolled tonic-clonic seizures.",
      },
      claims: ["NEP-SEIZ-010"],
    },
  ],
  mindMap: [
    { label: "Provoked", items: ["Hypoglycaemia", "Hyponatraemia", "Hypocalcaemia", "Alcohol or benzodiazepine withdrawal", "Drugs and medicines", "Head injury", "Stroke", "Meningitis or encephalitis", "Eclampsia", "Febrile seizure in young children"] },
    { label: "Epilepsy", items: ["Focal (temporal, frontal, occipital)", "Generalised tonic-clonic", "Absence", "Myoclonic", "Atonic"] },
    { label: "Mimics", items: ["Vasovagal and convulsive syncope", "Cardiac arrhythmia", "Functional (dissociative) seizures", "Hypoglycaemia", "Migraine", "TIA"] },
    { label: "Red flags", items: ["Seizure 5 minutes or more", "No recovery between seizures", "Focal deficit after the seizure", "Fever, neck stiffness or rash", "Head injury or anticoagulation", "Pregnancy", "Exertional collapse"] },
    { label: "Key tests", items: ["Capillary glucose", "Sodium, calcium, magnesium", "12-lead ECG", "CT head when indicated", "EEG and MRI by specialist"] },
  ],
  presentation: {
    symptoms: [
      { text: "Witness account: before, during and after the event; duration; colour; recovery", node: "features", presents: ["blackouts-and-faints"] },
      { text: "Aura: déjà vu, rising stomach sensation, smell, or one-sided symptoms", node: "focal" },
      { text: "Morning jerks, staring spells, previous unexplained events", node: "generalised", presents: ["involuntary-movements"] },
      { text: "Alcohol, drugs, sleep deprivation, new medicines, head injury, fever, pregnancy", node: "provoked", presents: ["head-injury", "fever"] },
      { text: "Collapse on exertion, palpitations, family history of sudden death", node: "mimic", presents: ["palpitations"] },
    ],
    signs: [
      { text: "Lateral tongue bite, incontinence, prolonged post-ictal confusion", node: "features" },
      { text: "Transient weakness after the seizure (Todd's paresis) or other focal signs", node: "focal", presents: ["limb-weakness"] },
      { text: "Ongoing seizure or not regaining consciousness between seizures", node: "status", presents: ["decreased-loss-of-consciousness"] },
      { text: "Fever, neck stiffness or rash", node: "provoked" },
    ],
    labs: [
      { text: "Low glucose, sodium or calcium", node: "tests", presents: ["electrolyte-abnormalities"] },
      { text: "Long QT, pre-excitation or heart block on ECG", node: "mimic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose, observations, full examination and a detailed witness history",
        shows: {
          beginner: "Checks blood sugar and looks for causes; the witness account is the key test.",
          student: "Establishes whether it was a seizure, finds provoking causes and focal signs.",
        },
        node: "features",
        claims: ["NEP-SEIZ-020"],
      },
      { test: "12-lead ECG; sodium, calcium, magnesium, glucose, renal and liver function, FBC; pregnancy test where relevant", shows: "Cardiac mimics and metabolic triggers.", node: "tests", claims: ["NEP-SEIZ-020"] },
    ],
    confirmatory: [
      { test: "CT head urgently if focal deficit, head injury, anticoagulation, persistent confusion or suspected infection", shows: "Haemorrhage, stroke, mass, abscess.", node: "provoked", claims: ["NEP-SEIZ-020"] },
    ],
    definitive: [
      { test: "Specialist assessment with EEG and MRI brain", shows: "Supports the seizure type and identifies structural causes; a normal EEG does not exclude epilepsy.", node: "focal", claims: ["NEP-SEIZ-001", "NEP-SEIZ-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During a seizure: protect from injury, do not restrain or put anything in the mouth, time it, recovery position afterwards, oxygen, check glucose", claims: ["NEP-SEIZ-020"] },
      { action: "Seizure lasting 5 minutes or more: benzodiazepine (buccal midazolam or rectal diazepam in the community, intravenous lorazepam with access), repeated once if needed", claims: ["NEP-SEIZ-002", "NEP-SEIZ-020"] },
    ],
    firstLine: [
      { action: "Treat provoking causes: glucose for hypoglycaemia, correct electrolytes, thiamine and alcohol withdrawal management, antibiotics or aciclovir for infection, magnesium for eclampsia", claims: ["NEP-SEIZ-020"] },
    ],
    definitive: [
      { action: "First unprovoked seizure: urgent specialist (first seizure clinic) referral; advise not to drive and to inform the DVLA; safety advice (showers not baths, no swimming alone, heights)", claims: ["NEP-SEIZ-001"] },
      { action: "Antiseizure medicine is started by a specialist, chosen by seizure type, sex and pregnancy potential; valproate avoided in those who could become pregnant unless strict conditions are met", claims: ["NEP-SEIZ-001", "NEP-SEIZ-020"] },
    ],
    escalation: [
      { action: "Seizures continuing after two benzodiazepine doses: second-line intravenous antiseizure medicine and senior and critical care involvement; anaesthesia if refractory", claims: ["NEP-SEIZ-002", "NEP-SEIZ-020"] },
    ],
  },
  reasoning: [
    { answer: "Cortical networks balance excitation and inhibition, keeping activity local and unsynchronised." },
    { answer: "A provoking insult, a focal lesion or a generalised tendency tips the balance into hypersynchronous discharge." },
    { answer: "Altered awareness, motor activity, injury, post-ictal confusion, and the risk of status epilepticus and sudden death." },
    { answer: "Witnessed episode with features that separate seizure type from syncope and functional seizures." },
    { answer: "Most likely: syncope (as a mimic), provoked seizure (alcohol, sleep deprivation), epilepsy, functional seizures. Most dangerous: status epilepticus, intracranial lesion, CNS infection, hypoglycaemia, arrhythmia, eclampsia." },
    { answer: "Seizure 5 minutes or more, no recovery between seizures, focal deficit, fever or rash, head injury on anticoagulants, pregnancy, exertional collapse." },
    { answer: "Stop the seizure, correct glucose and other provokers, exclude cardiac and structural causes, and refer for specialist diagnosis." },
    { answer: "A cardiac cause found on the ECG, or a provoking cause, changes a seizure referral into a different pathway." },
  ],
  twist: {
    change: "The same man collapsed while sprinting for a bus, jerked for a few seconds, and was fully alert within a minute. His ECG shows a long QT interval.",
    consequence: "Exertional collapse with brief jerks, rapid recovery and a long QT suggests arrhythmic syncope, not epilepsy: cardiac monitoring and urgent cardiology referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hyponatraemia and alcohol withdrawal can both cause a seizure in a person without epilepsy.",
      prompt: "What do they do to the excitation-inhibition balance?",
      keyPoints: ["Seizures occur when excitation outweighs inhibition", "Hyponatraemia causes brain cell swelling and unstable membranes", "Alcohol enhances GABA and blocks glutamate; withdrawal removes this, leaving excess excitation", "Any brain can seize if the threshold is lowered enough"],
      model: "Every brain has a seizure threshold set by the balance of excitation and inhibition. Hyponatraemia swells neurones and destabilises their membranes. Chronic alcohol use enhances inhibition and suppresses excitation; when it stops, the adapted brain is left overexcited. Either can push a normal brain over its threshold.",
      rule: "Provoked seizures lower the threshold, not the brain's wiring.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old with epilepsy has been seizing continuously for 7 minutes in the emergency department. He has intravenous access.",
      prompt: "What is this and what do you give?",
      keyPoints: ["Seizure 5 minutes or more", "Status epilepticus", "Intravenous lorazepam", "Check glucose; repeat once, then second-line agent"],
      model: "Convulsive status epilepticus. Give intravenous lorazepam, support the airway and give oxygen, check glucose, repeat the benzodiazepine once if needed, then move to a second-line agent and get senior help.",
      answerLabel: "Status epilepticus",
      rule: "Five minutes: benzodiazepine.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 19-year-old felt hot and lightheaded while standing in assembly, went pale, slumped, and her arms twitched for a few seconds. She was talking normally within a minute and had no tongue bite.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Vasovagal syncope with brief jerks", why: "Correct. Posture and heat trigger, prodrome, pallor, brief jerks, rapid recovery." },
        { text: "Generalised tonic-clonic seizure", why: "Would usually give prolonged jerking and post-ictal confusion.", errorType: "discrimination" },
        { text: "Absence seizure", why: "Absences do not cause falls with a prodrome and pallor.", errorType: "knowledge" },
        { text: "Functional seizure", why: "The trigger and rapid recovery fit syncope better.", errorType: "reading" },
        { text: "Hypoglycaemia", why: "Recovery without treatment in a minute is unlikely.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Jerks alone do not make a seizure; the trigger, prodrome, pallor and quick recovery point to syncope.",
      rule: "Jerking is common in fainting.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old has had a first generalised seizure and is now back to normal with a normal neurological examination and normal glucose.",
      lead: "Which investigation should be done in the emergency department?",
      options: [
        { text: "12-lead ECG", why: "Correct. Excludes arrhythmic causes such as long QT that can mimic seizures." },
        { text: "Routine EEG in the department", why: "Arranged by the specialist, not an emergency test.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "No features of infection.", errorType: "application" },
        { text: "Serum prolactin as the main test", why: "Not a reliable stand-alone test.", errorType: "knowledge" },
        { text: "No tests needed", why: "Glucose, electrolytes and ECG are needed after a first seizure.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "After a first seizure: glucose, electrolytes and an ECG; imaging and EEG through the specialist pathway unless red flags.",
      rule: "Every first fit gets an ECG.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman has had a first unprovoked tonic-clonic seizure and fully recovered. She drives to work.",
      lead: "What is the most appropriate advice and plan?",
      options: [
        { text: "Stop driving, inform the DVLA, safety advice and urgent first seizure clinic referral", why: "Correct. Driving and safety advice must be given now; diagnosis and treatment decisions belong to the specialist." },
        { text: "Start sodium valproate in the emergency department", why: "Medicines are started by a specialist, and valproate needs particular caution in women who could become pregnant.", errorType: "application" },
        { text: "She may drive if she feels well", why: "Driving rules apply after a seizure regardless of how she feels.", errorType: "knowledge" },
        { text: "Routine neurology referral in six months", why: "Too slow after a first seizure.", errorType: "threshold" },
        { text: "Admit for a week of observation", why: "Not needed if recovered with normal tests.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A first seizure needs urgent specialist review, documented driving and safety advice, and no antiseizure medicine started in the emergency department in most cases.",
      rule: "First fit: no driving, safety advice, fast referral.",
    },
  },
  levels: {
    "Excitation and inhibition are balanced in cortical networks": { beginner: "The brain keeps its electrical activity in check" },
    "Acute provocation: metabolic, toxic, withdrawal, acute brain injury": { beginner: "A trigger such as low sugar or alcohol withdrawal" },
    "Focal onset from a cortical region, sometimes spreading": { beginner: "The storm starts in one part of the brain" },
    "Generalised onset through both hemispheres": { beginner: "The storm involves the whole brain" },
    "Mimics: syncope, arrhythmia, functional seizures": { beginner: "Things that look like fits but are not" },
    "Witness account, tongue bite and recovery separate seizure from syncope": { beginner: "What the witness saw tells the difference" },
    "Glucose, electrolytes, ECG, then EEG and MRI": { beginner: "Blood tests, heart tracing, then brain tests" },
    "Status epilepticus, injury and sudden death": { beginner: "A fit that will not stop, or injury" },
  },
  enquiry: {
    opening: "Most seizures stop on their own within a couple of minutes, but a few go on and become harder to stop the longer they last.",
    questions: [
      {
        question: "Why do prolonged seizures become resistant to benzodiazepines?",
        status: "emerging",
        answer: {
          beginner: "During a long fit, the brain cells pull in many of the 'brake' receptors that the medicine works on, so it has less to act on.",
          student: "In animal models, prolonged seizures cause GABA-A receptors to be internalised from the synapse while glutamate receptors move to the surface. Benzodiazepines act on GABA-A receptors, so they lose effect as the seizure continues, which supports early treatment.",
          advanced: "Receptor trafficking explains benzodiazepine resistance in models, and early treatment improves outcomes in trials of pre-hospital treatment. How far the same changes occur in humans, and which second-line drug works best, are still studied; trials comparing second-line agents have found them broadly similar.",
        },
        discriminate: "Measuring receptor changes in human tissue at different seizure durations would test how closely the model applies.",
        limits: "Most mechanistic data come from animal models.",
        claims: ["NEP-SEIZ-010"],
      },
    ],
  },
  sources: [S.ng217, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-SEIZ-010", text: "Excitation-inhibition balance and seizure threshold; provoked versus unprovoked seizures and their causes; focal and generalised seizure types; mimics including convulsive syncope, arrhythmia and functional seizures; features separating seizure from syncope; definition of epilepsy and limits of the EEG; status epilepticus, its complications, SUDEP and receptor trafficking in prolonged seizures. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-SEIZ-001", text: "Urgent referral within 2 weeks after a first seizure; history with eyewitness or video and examination; 12-lead ECG; be aware of metabolic causes; EEG considered to support (never exclude) the diagnosis, ideally within 72 hours, then sleep-deprived and ambulatory EEG; MRI within 6 weeks for most people with epilepsy, CT if MRI contraindicated, no routine CT after a typical seizure; first-line medicines by seizure type (generalised tonic-clonic: lamotrigine, levetiracetam or valproate; focal: lamotrigine or levetiracetam; absence: ethosuximide; myoclonic: levetiracetam or valproate) with MHRA valproate rules; status epilepticus at 5 minutes: benzodiazepine, second dose at 5 to 10 minutes, then IV levetiracetam, phenytoin or valproate, then phenobarbital or general anaesthesia.", source: "nice-ng217", locator: "Recommendations 1.1.1, 1.2.1 to 1.2.10, 1.3.1, 1.3.2, 1.3.7, box 2, 5.1.1, 5.1.4, 5.2.1, 5.2.2, 5.3.1, 5.4.2, 7.1.1 to 7.1.11", review: "unreviewed" },
    { id: "NEP-SEIZ-002", text: "Convulsive status epilepticus is a seizure lasting 5 minutes or more: resuscitate; follow an emergency plan if available, otherwise buccal midazolam or rectal diazepam in the community or IV lorazepam with access; second dose if not stopped 5 to 10 minutes after the first; then IV levetiracetam, phenytoin or valproate (levetiracetam may be quicker with fewer adverse effects), then an alternative second-line option, then phenobarbital or general anaesthesia under expert guidance; be aware of hypoglycaemia, eclampsia, alcohol withdrawal, non-adherence and dissociative seizures.", source: "nice-ng217", locator: "Recommendations 7.1.1 to 7.1.12", review: "unreviewed" },
    { id: "NEP-SEIZ-020", text: "Assessment and management of seizures: witness history, capillary glucose, electrolytes, ECG, pregnancy test, CT head when indicated, specialist EEG and MRI; first aid during a seizure; benzodiazepine for a seizure lasting 5 minutes or more, repeated once, then second-line intravenous medicine and critical care; treatment of provoking causes; urgent first seizure referral, driving advice and DVLA notification, safety advice; specialist initiation of antiseizure medicine and caution with valproate in those who could become pregnant. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
