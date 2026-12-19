import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Febrile convulsions (febrile seizures). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const febrileConvulsions: TopicPage = {
  slug: "febrile-convulsions",
  vignette: {
    text:
      "An 18-month-old girl has had a runny nose since the morning and felt hot at teatime. While being carried upstairs she suddenly goes stiff, her eyes roll up and all four limbs jerk rhythmically for about two minutes. She is then floppy and sleepy for 20 minutes. In the emergency department an hour later she is playing with a toy; her temperature is 39.2 °C, her right eardrum is red and bulging, and she has no rash or neck stiffness. Her father had 'fits with fevers' as a toddler.",
    question: "Why did a fever cause a seizure in this child, and what must be excluded before her parents are reassured?",
    reveal:
      "A simple febrile seizure with otitis media as the source of fever. Between about 6 months and 5 years the developing brain has a lower seizure threshold when temperature rises, with a strong family tendency. The seizure was generalised, short, single and followed by full recovery. The task is to find the cause of the fever and exclude infection of the central nervous system; with a clear focus and a well child she can go home with advice on what to do if it happens again.",
  },
  summary: {
    beginner:
      "A febrile convulsion is a fit brought on by a fever in a young child whose brain is otherwise healthy. It is frightening to watch but common, usually lasts a few minutes, and does not damage the brain. About one child in three who has one will have another. Doctors look for the cause of the fever and make sure it is not meningitis.",
    student:
      "A febrile seizure is a seizure with fever in a child aged about 6 months to 5 years, without central nervous system (CNS) infection, metabolic disturbance or previous afebrile seizures. It affects around 3% of children. Simple: generalised tonic-clonic, under 15 minutes, once in 24 hours, full recovery within about an hour. Complex: focal features, 15 minutes or longer, recurrence within 24 hours or in the same illness, or incomplete recovery. Febrile status epilepticus lasts over 30 minutes. Manage the airway, treat a seizure lasting more than 5 minutes with a benzodiazepine, check glucose, find the source of fever and consider meningitis or encephalitis. Antipyretics ease discomfort but do not prevent recurrence. About one in three recur; the risk of later epilepsy is only slightly above the population risk after a simple febrile seizure.",
    advanced:
      "Susceptibility is polygenic, with some families showing mutations in sodium channel and GABA receptor genes (the genetic epilepsy with febrile seizures plus spectrum). Fever-induced cytokines, particularly interleukin-1 beta, increase neuronal excitability, and hyperthermia-induced hyperventilation with respiratory alkalosis has been proposed as a contributor. Whether prolonged febrile seizures cause hippocampal sclerosis and later temporal lobe epilepsy, or merely reveal a pre-existing abnormality, remains debated. Prolonged or focal febrile seizures in the first year, particularly after vaccination, raise the possibility of Dravet syndrome.",
  },
  normal: {
    beginner: "Brain cells pass messages using tiny electrical signals, and other brain cells act as brakes to keep the signals orderly. In young children these brakes are still maturing.",
    student:
      "Neuronal firing is balanced by excitatory (glutamate) and inhibitory (gamma-aminobutyric acid, GABA) transmission. The immature brain has relatively more excitation, which makes seizures easier to provoke in early childhood.",
    advanced: "Ion channel kinetics are temperature-sensitive, and developmental changes in chloride transporters and receptor subunits shift the balance of excitation and inhibition during the first years.",
  },
  keyPoints: [
    "Age about 6 months to 5 years, fever, no CNS infection and no previous afebrile seizure.",
    "Simple: generalised, under 15 minutes, once in 24 hours, full recovery. Anything else is complex.",
    "Seizure lasting more than 5 minutes: benzodiazepine and an ambulance.",
    "Always look for the source of fever and ask whether this could be meningitis or encephalitis.",
    "Antipyretics do not prevent recurrence; one in three recur; epilepsy risk is low after a simple seizure.",
  ],
  mechanism: [
    {
      id: "fever",
      kind: "trigger",
      label: "Febrile illness in a child aged 6 months to 5 years",
      why: {
        beginner: "An ordinary infection, usually viral, raises the body temperature in a toddler.",
        student: "Usually viral upper respiratory infection, otitis media, tonsillitis, roseola (human herpesvirus 6) or gastroenteritis; occasionally after vaccination. The seizure often occurs early in the illness as the temperature rises.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "threshold",
      kind: "process",
      label: "Low seizure threshold of the immature brain",
      from: [{ id: "fever", verb: "meets a", type: "causes" }],
      why: {
        beginner: "A young brain is easier to tip into a fit, and this tendency runs in families.",
        student: "Age-dependent excitability plus genetic susceptibility: a first-degree relative with febrile seizures raises the risk several-fold.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "excite",
      kind: "process",
      label: "Fever and cytokines increase neuronal excitability",
      from: [
        { id: "fever", verb: "through temperature and inflammatory mediators causes", type: "causes" },
        { id: "threshold", verb: "permits", type: "worsens" },
      ],
      uncertain: true,
      predict: "The child's brain is structurally normal. Would you expect the seizure to start in one place or everywhere at once?",
      why: {
        beginner: "Heat and the chemicals the body makes to fight infection make brain cells fire more easily. Exactly how is still being worked out.",
        student: "Raised temperature alters ion channel function and pyrogenic cytokines such as interleukin-1 beta enhance excitatory transmission. The precise mechanism in humans is not established.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "seizure",
      kind: "symptom",
      label: "Brief generalised tonic-clonic seizure",
      from: [{ id: "excite", verb: "produces synchronous discharge, seen as a", type: "causes" }],
      why: {
        beginner: "The child stiffens, loses awareness and jerks all over, usually for a few minutes.",
        student: "Loss of consciousness, tonic stiffening then symmetrical clonic jerking, often with cyanosis, lasting typically under 5 minutes. Focal onset, long duration or repetition make it complex.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "postictal",
      kind: "sign",
      label: "Post-ictal drowsiness, then full recovery",
      from: [{ id: "seizure", verb: "is followed by", type: "causes" }],
      why: {
        beginner: "Afterwards the child is sleepy or confused for a while, then returns to normal.",
        student: "Drowsiness usually resolves within an hour. Persisting reduced consciousness, focal deficit (Todd paresis) or irritability is not a simple febrile seizure and suggests CNS infection or another cause.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal glucose; tests point to the source of fever",
      from: [{ id: "fever", verb: "is investigated by", type: "reveals" }],
      why: {
        beginner: "Blood sugar is normal. Tests are aimed at finding where the infection is, not at the fit itself.",
        student: "Capillary glucose is normal. Urine, and bloods or lumbar puncture where indicated, look for the focus; an electroencephalogram (EEG) and brain imaging are not needed after a simple febrile seizure.",
      },
      claims: ["PAED-FC-020"],
    },
    {
      id: "status",
      kind: "complication",
      label: "Prolonged seizure: febrile status epilepticus",
      from: [{ id: "seizure", verb: "occasionally fails to stop, becoming", type: "risk" }],
      why: {
        beginner: "A small number of fits do not stop by themselves and need emergency medicine.",
        student: "A seizure beyond 5 minutes is unlikely to stop spontaneously and is treated as convulsive status epilepticus. Prolonged seizures risk hypoxia and aspiration.",
      },
      claims: ["PAED-FC-010"],
    },
    {
      id: "recur",
      kind: "complication",
      label: "Recurrence; small rise in epilepsy risk",
      from: [{ id: "threshold", verb: "persists through early childhood, giving", type: "risk" }],
      why: {
        beginner: "About one child in three has another with a later fever. Nearly all grow out of it and very few develop epilepsy.",
        student: "Recurrence is more likely with onset under 18 months, a family history, a low fever or short illness before the seizure. Later epilepsy is more likely after complex seizures, with a family history of epilepsy or pre-existing neurodevelopmental problems.",
      },
      claims: ["PAED-FC-010"],
    },
  ],
  mindMap: [
    { label: "Simple", items: ["Generalised tonic-clonic", "Under 15 minutes", "Once in 24 hours", "Full recovery within an hour"] },
    { label: "Complex", items: ["Focal features", "15 minutes or longer", "Recurs within 24 hours", "Incomplete recovery"] },
    { label: "Sources of fever", items: ["Viral upper respiratory infection", "Otitis media", "Tonsillitis", "Roseola", "Urinary tract infection", "Gastroenteritis"] },
    { label: "Must not miss", items: ["Meningitis", "Encephalitis", "Sepsis", "Hypoglycaemia", "Head injury", "Poisoning"] },
    { label: "Advice for parents", items: ["Recovery position", "Do not put anything in the mouth", "Time the seizure", "Ambulance if over 5 minutes", "Antipyretics for comfort only"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden stiffening, loss of awareness and rhythmic jerking of all limbs for a few minutes", node: "seizure", presents: ["fits-seizures"], claims: ["PAED-FC-010"] },
      { text: "Fever, often noticed only at or after the seizure", node: "fever", presents: ["fever"] },
      { text: "Sleepy or confused afterwards for up to an hour", node: "postictal", presents: ["decreased-loss-of-consciousness"] },
      { text: "Very frightened parents, who often believed their child was dying", node: "seizure", presents: ["worried-parent"] },
    ],
    signs: [
      { text: "Signs of the focus: red eardrum, inflamed throat, coryza, rash of a viral illness", node: "fever" },
      { text: "Normal neurological examination and behaviour once recovered", node: "postictal" },
      { text: "Red flags for CNS infection: persisting drowsiness or irritability, neck stiffness, bulging fontanelle, non-blanching rash, focal signs", node: "postictal", presents: ["the-sick-child", "purpuric-petechial-rash", "neck-pain-stiffness"], claims: ["PAED-FC-020"] },
    ],
    labs: [
      { text: "Capillary blood glucose normal", node: "tests" },
      { text: "Urine dipstick and culture when no focus is found", node: "tests", claims: ["PAED-FC-001", "PAED-FC-020"] },
    ],
  },
  investigations: {
    initial: [
      { test: "Capillary blood glucose in any child who is fitting or post-ictal", shows: "Excludes hypoglycaemia as a treatable cause of the seizure.", node: "tests", claims: ["PAED-FC-020"] },
      {
        test: "History and full examination for the source of fever and for features of a complex seizure",
        shows: {
          beginner: "Finding where the infection is, and making sure the child recovers fully, is the main job.",
          student: "Duration, focal features, recurrence, recovery, development, immunisations, family history, recent antibiotics (which can mask meningitis). Examine ears, throat, chest, skin, fontanelle and neck; assess for serious illness as for any febrile child.",
        },
        node: "fever",
        claims: ["PAED-FC-001", "PAED-FC-020"],
      },
    ],
    confirmatory: [
      { test: "Urine microscopy and culture; blood tests and cultures if no focus, unwell, or a complex seizure", shows: "Identifies urinary infection or bacteraemia. Not all children with a simple seizure and a clear focus need blood tests.", node: "tests", claims: ["PAED-FC-001", "PAED-FC-020"] },
    ],
    definitive: [
      { test: "Lumbar puncture when meningitis or encephalitis is suspected, with a lower threshold in infants and in those pre-treated with antibiotics", shows: "Excludes CNS infection. It is deferred while consciousness is reduced or there are signs of raised intracranial pressure, and treatment is given first.", node: "postictal", claims: ["PAED-FC-001", "PAED-FC-020"] },
      { test: "EEG and brain imaging", shows: "Not indicated after a simple febrile seizure; considered by a paediatrician after complex, focal or prolonged seizures or abnormal neurology.", node: "recur", claims: ["PAED-FC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During the seizure: protect from injury, place on the side, note the time, do not restrain or put anything in the mouth; maintain the airway and give oxygen when available", claims: ["PAED-FC-020"] },
      { action: "Seizure lasting more than 5 minutes: benzodiazepine (buccal midazolam or rectal diazepam; intravenous lorazepam if access is in place) and an emergency ambulance; follow the status epilepticus pathway if it continues", claims: ["PAED-FC-020"] },
    ],
    firstLine: [
      { action: "Identify and treat the cause of the fever; paracetamol or ibuprofen for distress, not to prevent seizures; encourage fluids", detail: "Antipyretics and tepid sponging do not reduce the risk of recurrence.", claims: ["PAED-FC-001"] },
      { action: "Paediatric assessment for a first febrile seizure, any complex feature, age under 18 months, no clear focus, recent antibiotics, incomplete recovery or high parental anxiety", claims: ["PAED-FC-001", "PAED-FC-020"] },
    ],
    definitive: [
      { action: "Explain and give written advice: what a febrile seizure is, the one-in-three chance of another, first aid, when to call an ambulance, and that the outlook is excellent; continue routine immunisations", claims: ["PAED-FC-020"] },
    ],
    escalation: [
      { action: "Any suspicion of meningitis, encephalitis or sepsis: treat immediately with intravenous antibiotics (and aciclovir if encephalitis is possible) without waiting for tests", claims: ["PAED-FC-001", "PAED-FC-020"] },
      { action: "Recurrent prolonged febrile seizures: paediatrician may supply rescue buccal midazolam with training for the family. Regular antiepileptic medicine is not used for simple febrile seizures", claims: ["PAED-FC-020"] },
    ],
  },
  reasoning: [
    { answer: "Brain activity depends on a balance of excitation and inhibition that is still maturing in the first years of life." },
    { answer: "A fever in a genetically susceptible young child lowers the seizure threshold enough to trigger a generalised seizure." },
    { answer: "A brief seizure with post-ictal drowsiness and full recovery; a minority are prolonged, and about a third recur." },
    { answer: "A toddler early in a febrile illness with a short generalised tonic-clonic seizure who is back to normal within the hour." },
    { answer: "Meningitis or encephalitis, rigors, reflex anoxic seizure or breath-holding, hypoglycaemia, epilepsy unmasked by fever, head injury, poisoning." },
    { answer: "Seizure over 5 minutes, focal features, incomplete recovery, signs of meningitis or sepsis, age under 6 months or over 5 years." },
    { answer: "Stop a prolonged seizure, find and treat the cause of the fever, exclude CNS infection, and equip the parents for a recurrence." },
    { answer: "Complex features, an infant under 18 months, no focus, prior antibiotics or slow recovery move the plan from reassurance to admission and a search for CNS infection." },
  ],
  twist: {
    change: "The same child's jerking involves only her left arm and leg, lasts 20 minutes, and two hours later she is still drowsy with a weak left arm.",
    consequence: "This is a complex febrile seizure at best, and focal prolonged seizures with slow recovery raise the possibility of herpes simplex encephalitis or meningitis. She needs admission, intravenous aciclovir and antibiotics, and investigation including imaging and lumbar puncture when safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why febrile seizures occur between about 6 months and 5 years of age and not in older children with the same fevers.",
      prompt: "Consider the developing brain, the fever and the family.",
      keyPoints: ["Immature brain has relatively more excitation than inhibition", "Fever and cytokines raise neuronal excitability", "Genetic susceptibility sets the individual threshold", "Threshold rises with maturation, so children grow out of them"],
      model: "In early childhood excitatory transmission is relatively dominant and inhibitory systems are still maturing, so the seizure threshold is low. Fever, through temperature-sensitive ion channels and cytokines such as interleukin-1 beta, increases excitability further, and in a child with inherited susceptibility this is enough to trigger a generalised seizure. As the brain matures the threshold rises, so the same fever no longer provokes a seizure after about 5 years.",
      rule: "Young brain plus fever plus family tendency.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-year-old with tonsillitis has a 3-minute generalised tonic-clonic seizure at home. Forty minutes later he is alert and running about. Four hours later, still febrile, he has another 2-minute generalised seizure.",
      prompt: "How do you classify this?",
      keyPoints: ["Generalised and brief", "Full recovery between", "Two seizures within 24 hours", "Therefore complex"],
      model: "A complex febrile seizure, because it recurred within 24 hours in the same illness, even though each seizure was short and generalised. He needs paediatric assessment and usually a period of observation.",
      answerLabel: "Complex febrile seizure",
      rule: "Focal, long or repeated makes it complex.",
    },
    q3: {
      kind: "management",
      stem: "A 20-month-old is brought in by ambulance still having a generalised tonic-clonic seizure that began 8 minutes ago. Temperature is 39 °C. The airway is open, oxygen is running and there is no intravenous access. Capillary glucose is 5.2 mmol/L.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Buccal midazolam", why: "Correct. A seizure beyond 5 minutes is treated with a benzodiazepine by the quickest available route." },
        { text: "Rectal paracetamol", why: "Lowering temperature does not stop a seizure.", errorType: "mechanism" },
        { text: "Wait a further 10 minutes for it to stop", why: "Seizures beyond 5 minutes are unlikely to stop spontaneously.", errorType: "threshold" },
        { text: "Intravenous phenytoin", why: "A later step, and there is no access.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "Never during a seizure; stabilise first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Airway, oxygen, glucose, then a benzodiazepine at 5 minutes: buccal midazolam or rectal diazepam without access, intravenous lorazepam with access.",
      rule: "Five minutes: benzodiazepine.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "After a first simple febrile seizure with a viral upper respiratory infection, the parents of a 2-year-old ask how to stop it happening again.",
      lead: "Which advice is most accurate?",
      options: [
        { text: "Nothing reliably prevents recurrence; give antipyretics for comfort and learn seizure first aid", why: "Correct. Antipyretics do not reduce recurrence, and about one child in three has another." },
        { text: "Regular paracetamol and ibuprofen at the first sign of any fever will prevent further seizures", why: "A common belief not supported by evidence.", errorType: "knowledge" },
        { text: "Start daily sodium valproate until the age of 5", why: "The risks of regular antiepileptic medicine outweigh any benefit for a benign condition.", errorType: "application" },
        { text: "Avoid further routine immunisations", why: "Immunisations should continue.", errorType: "knowledge" },
        { text: "Cool baths and removing all clothing during fevers will prevent seizures", why: "Physical cooling causes discomfort and does not prevent seizures.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Honest explanation of recurrence risk, first aid, and when to call an ambulance is the core of management.",
      rule: "Antipyretics comfort; they do not prevent.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 9-month-old has a 4-minute generalised seizure with a temperature of 38.9 °C. Three hours later she remains irritable with a high-pitched cry, feeds poorly and has a full fontanelle. No focus is found. She had oral antibiotics for two days from another clinic.",
      lead: "What is the most important diagnosis to act on?",
      options: [
        { text: "Bacterial meningitis", why: "Correct. A young infant, no recovery to normal, a full fontanelle and partial treatment with antibiotics." },
        { text: "Simple febrile seizure", why: "Requires full recovery and no evidence of CNS infection.", errorType: "discrimination" },
        { text: "Breath-holding attack", why: "Provoked by crying or upset, brief, and not associated with fever or persisting illness.", errorType: "discrimination" },
        { text: "Roseola infantum", why: "Common at this age but the child is well between fevers.", errorType: "application" },
        { text: "Benign infantile epilepsy", why: "Would not explain fever, irritability and a full fontanelle.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Classic signs of meningitis are often absent in infants. Failure to return to normal after a seizure with fever means treat for meningitis.",
      rule: "Not back to normal: not a simple febrile seizure.",
      safetyCritical: true,
    },
  },
  levels: {
    "Febrile illness in a child aged 6 months to 5 years": { beginner: "A fever in a young child" },
    "Low seizure threshold of the immature brain": { beginner: "A young brain fits more easily" },
    "Fever and cytokines increase neuronal excitability": { beginner: "Fever makes brain cells fire too easily" },
    "Brief generalised tonic-clonic seizure": { beginner: "A short fit with stiffening and jerking" },
    "Post-ictal drowsiness, then full recovery": { beginner: "Sleepy afterwards, then back to normal" },
    "Normal glucose; tests point to the source of fever": { beginner: "Tests look for the cause of the fever" },
    "Prolonged seizure: febrile status epilepticus": { beginner: "A fit that does not stop" },
    "Recurrence; small rise in epilepsy risk": { beginner: "May happen again; epilepsy is rare" },
  },
  enquiry: {
    opening: "Adults with temporal lobe epilepsy and a scarred hippocampus often give a history of a long febrile seizure in infancy. Which came first is still argued.",
    questions: [
      {
        question: "Do prolonged febrile seizures damage the hippocampus and cause later epilepsy, or do they reveal a brain that was already different?",
        status: "debated",
        answer: {
          beginner: "Short febrile fits do not harm the brain. For very long ones, doctors are not sure: the long fit might injure a memory area of the brain, or that area might have been unusual already, making a long fit more likely.",
          student: "Simple febrile seizures have no measurable effect on intellect or behaviour. For febrile status epilepticus two models compete: seizure-induced hippocampal injury evolving into mesial temporal sclerosis, or a pre-existing hippocampal or genetic abnormality that causes both the prolonged seizure and the later epilepsy.",
          advanced: "Imaging soon after febrile status has shown acute hippocampal signal change in a minority of children, with some going on to volume loss, which supports injury; but pre-existing hippocampal malrotation is also over-represented, which supports predisposition. The two are not exclusive, and the proportion who later develop temporal lobe epilepsy requires follow-up over decades.",
        },
        discriminate: "Imaging before any seizure in high-risk families, and long-term follow-up of children imaged immediately after febrile status, would separate prior abnormality from acquired injury.",
        limits: "Febrile status is uncommon and epilepsy may take many years to appear, so cohorts are small and follow-up is incomplete.",
        claims: ["PAED-FC-010"],
      },
    ],
  },
  sources: [S.ng143, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-FC-010", text: "Excitatory and inhibitory balance in the developing brain, proposed mechanisms linking fever and cytokines to seizures, genetic susceptibility, definitions of simple and complex febrile seizures and febrile status, common sources of fever, clinical course and post-ictal recovery, recurrence and epilepsy risk factors, differential diagnosis, and the debate about hippocampal injury. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-FC-001", text: "NICE NG143 (under 5s with fever): assess with the traffic light system; children with red features need urgent face-to-face assessment within 2 hours or specialist referral, amber features need face-to-face assessment or a safety net; test urine for urinary tract infection as set out in the UTI guideline; infants under 3 months need blood count, culture, CRP and urine testing, with lumbar puncture under 1 month and in unwell 1 to 3 month olds; consider immediate parenteral antibiotics with reduced consciousness and look for meningitis and herpes simplex encephalitis; antipyretics do not prevent febrile convulsions and should not be used for this purpose, nor solely to lower temperature, but may be used for distress; do not rely on response to antipyretics to judge severity.", source: "nice-ng143", locator: "Recommendations 1.2.3-1.2.14, 1.3.2-1.3.5, 1.4.2-1.4.8, 1.5.2-1.5.21, 1.6.1-1.6.5, 1.7.1", review: "unreviewed" },
    { id: "PAED-FC-020", text: "First aid and airway care; benzodiazepine (buccal midazolam, rectal diazepam or intravenous lorazepam) and ambulance for seizures over 5 minutes; capillary glucose; search for the focus of fever with urine testing and selective blood tests; indications and contraindications for lumbar puncture; no routine EEG or imaging after a simple seizure; indications for paediatric assessment or admission; antipyretics for comfort only; parental information and continued immunisation; immediate antimicrobials for suspected CNS infection; rescue midazolam for recurrent prolonged seizures and no regular antiepileptic medicine. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
