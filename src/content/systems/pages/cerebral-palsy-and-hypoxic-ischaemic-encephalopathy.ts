import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cerebral palsy and hypoxic-ischaemic encephalopathy. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const cerebralPalsyAndHypoxicIschaemicEncephalopathy: TopicPage = {
  slug: "cerebral-palsy-and-hypoxic-ischaemic-encephalopathy",
  vignette: {
    text:
      "A 16-month-old boy, born at 28 weeks' gestation, is brought by his mother because he is not yet pulling to stand. He sat unsupported at 11 months. He babbles and feeds himself finger foods with either hand. When lifted under the arms his legs stiffen and cross over each other, and he stands on his toes. His knee reflexes are brisk. His arms move normally.",
    question: "Why are his legs affected so much more than his arms, and will this get worse as he grows?",
    reveal:
      "Cerebral palsy of the spastic diplegic type, the pattern linked to preterm birth. Injury to the white matter beside the ventricles (periventricular leukomalacia) damages the motor fibres to the legs, which run closest to the ventricles. The brain injury itself does not progress, but its effects change with growth: tight muscles can lead to contractures and hip displacement. He needs referral to a child development service for multidisciplinary assessment and therapy.",
  },
  summary: {
    beginner:
      "Cerebral palsy is a lifelong difficulty with movement and posture caused by damage to a baby's brain before, during or soon after birth. The damage does not get worse, but the stiffness and weakness it causes can change as the child grows. One cause is a shortage of oxygen and blood to the brain around birth, called hypoxic-ischaemic encephalopathy. Cooling such newborns for three days reduces the damage.",
    student:
      "Cerebral palsy (CP) is a permanent disorder of movement and posture caused by a non-progressive lesion of the developing brain. Most causes are antenatal (preterm birth with periventricular leukomalacia, intrauterine infection, malformations, stroke); a minority follow perinatal hypoxia-ischaemia, and some are postnatal (meningitis, head injury, kernicterus). Types: spastic (hemiplegic, diplegic, quadriplegic), dyskinetic and ataxic. It presents with delayed motor milestones, abnormal tone, early hand preference and persistent primitive reflexes. Management is multidisciplinary. Hypoxic-ischaemic encephalopathy (HIE) is neonatal encephalopathy after a perinatal hypoxic-ischaemic insult: abnormal tone, conscious level and reflexes, with or without seizures and multi-organ injury. Moderate or severe HIE in term or near-term babies is treated with therapeutic hypothermia started within 6 hours of birth and continued for 72 hours.",
    advanced:
      "Injury in HIE is biphasic: primary energy failure during the insult, apparent recovery on reperfusion, then secondary energy failure hours later driven by excitotoxicity, mitochondrial failure and apoptosis. The latent phase is the therapeutic window for cooling. The pattern of injury predicts the type of CP: acute profound asphyxia at term injures the basal ganglia and thalami (dyskinetic CP), prolonged partial asphyxia the watershed cortex (spastic quadriplegia), and preterm injury the periventricular white matter (spastic diplegia). Most children with CP did not have HIE, and a diagnosis of CP should prompt a search for cause, not an assumption about the birth.",
  },
  normal: {
    beginner: "A baby's brain grows fast and needs a steady supply of oxygen and sugar. Movement skills appear in a set order as the brain's wiring matures.",
    student:
      "The developing brain depends on continuous oxidative metabolism. Corticospinal pathways myelinate over the first two years, and motor milestones follow a predictable sequence. Primitive reflexes disappear in the first months as cortical control develops.",
    advanced: "Vulnerability is regional and changes with gestation: periventricular oligodendrocyte precursors in the preterm brain, and the metabolically active deep grey matter and watershed cortex at term.",
  },
  keyPoints: [
    "Cerebral palsy: a non-progressive brain lesion with a changing clinical picture.",
    "Most cerebral palsy is antenatal in origin; birth asphyxia accounts for a minority.",
    "Hand preference before 12 months is abnormal and suggests hemiplegia.",
    "HIE: cooling to 33 to 34 °C for 72 hours, started within 6 hours of birth.",
    "Loss of skills is not cerebral palsy: look for a progressive disorder.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Injury to the developing brain",
      why: {
        beginner: "Something harms the brain while it is still forming: being born very early, an infection, a stroke, or a shortage of oxygen around birth.",
        student: "Antenatal (preterm birth, chorioamnionitis, congenital infection, malformation, perinatal stroke), perinatal (hypoxia-ischaemia from abruption, cord prolapse, uterine rupture, shoulder dystocia) or postnatal (meningitis, hypoglycaemia, kernicterus, head injury).",
      },
      claims: ["NEU-CP-010"],
    },
    {
      id: "energy",
      kind: "process",
      label: "Primary energy failure, then a latent phase",
      from: [{ id: "insult", verb: "when hypoxic-ischaemic causes", type: "causes" }],
      why: {
        beginner: "Without oxygen, brain cells run out of fuel. When the blood supply returns they seem to recover for a few hours.",
        student: "Anaerobic metabolism, ATP depletion, failure of membrane pumps and cytotoxic oedema. Reperfusion restores energy stores temporarily.",
      },
      claims: ["NEU-CP-010"],
    },
    {
      id: "secondary",
      kind: "process",
      label: "Secondary energy failure and delayed cell death",
      from: [{ id: "energy", verb: "after about 6 hours is followed by", type: "causes" }],
      predict: "Much of the damage happens hours after the baby has been resuscitated. What does that make possible?",
      why: {
        beginner: "Hours later a second wave of damage begins and many more cells die. Cooling the baby during the quiet gap slows this down.",
        student: "Glutamate excitotoxicity, calcium influx, free radicals, inflammation and apoptosis over the next days. Hypothermia lowers metabolic rate and dampens each of these, which is why it must start in the latent phase.",
      },
      claims: ["NEU-CP-010"],
    },
    {
      id: "enceph",
      kind: "sign",
      label: "Neonatal encephalopathy: altered tone, consciousness, seizures",
      from: [{ id: "secondary", verb: "shows as", type: "causes" }],
      why: "Graded mild (irritable, hyperalert), moderate (lethargic, hypotonic, seizures) or severe (comatose, flaccid, absent reflexes). Other organs are often injured too: kidneys, liver, heart, gut and clotting.",
      claims: ["NEU-CP-010"],
    },
    {
      id: "acid",
      kind: "lab",
      label: "Cord acidosis; abnormal amplitude-integrated EEG and MRI",
      from: [{ id: "energy", verb: "is evidenced by", type: "reveals" }],
      why: "A low cord or early blood pH with a large base deficit and low Apgar scores support a perinatal insult. Amplitude-integrated EEG shows suppressed background and seizures; MRI in the first weeks shows the pattern of injury.",
      claims: ["NEU-CP-010"],
    },
    {
      id: "lesion",
      kind: "process",
      label: "Fixed lesion of motor pathways",
      from: [
        { id: "insult", verb: "leaves", type: "causes" },
        { id: "secondary", verb: "can leave", type: "risk" },
      ],
      why: {
        beginner: "The damaged area does not heal and does not spread. Which part is damaged decides the type of movement problem.",
        student: "Periventricular white matter (spastic diplegia), one hemisphere (hemiplegia), widespread cortex (quadriplegia), basal ganglia (dyskinetic), cerebellum (ataxic).",
      },
      claims: ["NEU-CP-010"],
    },
    {
      id: "tone",
      kind: "sign",
      label: "Abnormal tone, brisk reflexes, persistent primitive reflexes",
      from: [{ id: "lesion", verb: "removes descending control, causing", type: "causes" }],
      why: {
        beginner: "The brain can no longer calm the reflexes in the spinal cord, so muscles become stiff. Young babies may be floppy first.",
        student: "Upper motor neurone pattern: velocity-dependent spasticity, hyperreflexia, clonus, extensor plantars; scissoring and toe walking. Early hypotonia often precedes spasticity. Dyskinetic CP gives fluctuating tone with dystonia or chorea.",
      },
      claims: ["NEU-CP-010"],
    },
    {
      id: "delay",
      kind: "symptom",
      label: "Delayed motor milestones and feeding difficulty",
      from: [{ id: "lesion", verb: "is noticed as", type: "causes" }],
      why: "Not sitting by 8 months or walking by 18 months, early hand preference, poor head control, slow feeding, choking and drooling from oromotor incoordination.",
      claims: ["NEU-CP-010"],
    },
    {
      id: "msk",
      kind: "complication",
      label: "Contractures, hip displacement, scoliosis; epilepsy and learning difficulty",
      from: [
        { id: "tone", verb: "with growth leads to", type: "risk" },
        { id: "lesion", verb: "is associated with", type: "risk" },
      ],
      why: "Spastic muscles fail to lengthen as bones grow. Associated problems reflect wider brain injury: epilepsy, learning disability, visual and hearing impairment, communication difficulty, reflux, aspiration, constipation, pain and poor sleep.",
      claims: ["NEU-CP-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Preterm birth", "Intrauterine infection", "Perinatal stroke", "Brain malformation", "Hypoxia-ischaemia at birth", "Meningitis", "Kernicterus"] },
    { label: "Types", items: ["Spastic hemiplegia", "Spastic diplegia", "Spastic quadriplegia", "Dyskinetic", "Ataxic"] },
    { label: "Early signs", items: ["Delayed sitting or walking", "Hand preference before 12 months", "Stiffness or floppiness", "Persistent primitive reflexes", "Feeding difficulty"] },
    { label: "Associated problems", items: ["Epilepsy", "Learning disability", "Visual impairment", "Hearing impairment", "Drooling", "Reflux and aspiration", "Constipation", "Pain"] },
    { label: "Team", items: ["Paediatrician", "Physiotherapist", "Occupational therapist", "Speech and language therapist", "Dietitian", "Orthopaedic surgeon"] },
  ],
  presentation: {
    symptoms: [
      { text: "Delayed motor milestones", node: "delay", presents: ["abnormal-development-developmental-delay"] },
      { text: "Slow feeding, choking, gagging or drooling", node: "delay", presents: ["infant-feeding-problems", "swallowing-problems"] },
      { text: "Using one hand in preference to the other before 12 months", node: "lesion" },
      { text: "Newborn who is floppy, drowsy or fitting after a difficult birth", node: "enceph", presents: ["fits-seizures", "the-sick-child"] },
    ],
    signs: [
      { text: "Increased tone, brisk reflexes, scissoring of the legs, toe walking", node: "tone", presents: ["abnormal-gait"] },
      { text: "Persistent primitive reflexes such as the Moro reflex", node: "tone" },
      { text: "Involuntary writhing or dystonic movements", node: "lesion", presents: ["involuntary-movements"] },
      { text: "Contractures, hip displacement, scoliosis", node: "msk", presents: ["musculoskeletal-deformities"] },
    ],
    labs: [
      { text: "Newborn: metabolic acidosis on cord or early blood gas", node: "acid" },
      { text: "MRI brain: periventricular white matter, basal ganglia or cortical injury", node: "lesion" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Cerebral palsy: history of pregnancy, birth and development, with neurological and developmental examination",
        shows: {
          beginner: "The diagnosis comes from the story and from watching how the child moves.",
          student: "CP is a clinical diagnosis. Document tone, pattern of limb involvement, primitive reflexes and functional level (the Gross Motor Function Classification System, levels I to V).",
        },
        node: "tone",
        claims: ["NEU-CP-001"],
      },
      { test: "HIE: cord and early blood gases, Apgar scores, glucose, and structured neurological assessment in the first hours", shows: "Evidence of a perinatal insult and the grade of encephalopathy, which decide eligibility for cooling. Hypoglycaemia must be excluded and treated.", node: "acid", claims: ["NEU-CP-020"] },
    ],
    confirmatory: [
      { test: "HIE: amplitude-integrated EEG (cerebral function monitoring)", shows: "Background suppression and seizures, many of which are clinically silent; supports the decision to cool and guides prognosis.", node: "enceph", claims: ["NEU-CP-020"] },
      { test: "Hearing and vision assessment; hip radiographs on a surveillance programme", shows: "Associated impairments and early hip migration, before dislocation.", node: "msk", claims: ["NEU-CP-020"] },
    ],
    definitive: [
      { test: "MRI brain", shows: "In CP, the site and likely timing of the lesion. In HIE, performed in the first weeks, the pattern and severity of injury. Normal imaging, a family history or loss of skills should prompt metabolic and genetic testing.", node: "lesion", claims: ["NEU-CP-001", "NEU-CP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "HIE: effective newborn resuscitation, then supportive intensive care: ventilation, blood pressure, glucose, fluid balance, treatment of seizures", claims: ["NEU-CP-020"] },
      { action: "HIE, moderate or severe, at or near term: therapeutic hypothermia to a core temperature of 33 to 34 °C for 72 hours, started within 6 hours of birth, then slow rewarming", detail: "Passive cooling is started and the regional cooling centre contacted early; transfer should not delay the start.", claims: ["NEU-CP-020"] },
    ],
    firstLine: [
      { action: "Cerebral palsy: early referral to a child development service; physiotherapy, occupational therapy, speech and language therapy, with an agreed plan centred on the child's and family's goals", claims: ["NEU-CP-001", "NEU-CP-020"] },
      { action: "Feeding and nutrition: swallowing assessment, positioning, thickened feeds, and gastrostomy when oral feeding is unsafe or insufficient", claims: ["NEU-CP-020"] },
    ],
    definitive: [
      { action: "Spasticity: stretching, orthoses and positioning; oral baclofen for generalised spasticity; botulinum toxin type A injections for focal spasticity", claims: ["NEU-CP-020"] },
      { action: "Treat associated problems: epilepsy, drooling (an antimuscarinic such as glycopyrronium), constipation, reflux, pain, sleep; educational support and planned transition to adult services", claims: ["NEU-CP-020"] },
    ],
    escalation: [
      { action: "Severe spasticity or dystonia: intrathecal baclofen pump; selective dorsal rhizotomy in selected children; orthopaedic surgery for fixed contractures, hip displacement or scoliosis", claims: ["NEU-CP-020"] },
    ],
  },
  reasoning: [
    { answer: "The developing brain needs constant oxygen and glucose, and motor control matures in a set sequence as descending pathways myelinate." },
    { answer: "An insult before, around or soon after birth leaves a fixed lesion; in HIE much of the injury comes from delayed secondary energy failure." },
    { answer: "Loss of descending control gives spasticity or dyskinesia; with growth come contractures and hip displacement, alongside epilepsy and learning, sensory and feeding problems." },
    { answer: "HIE: an encephalopathic newborn with acidosis after a difficult birth. CP: delayed motor milestones, abnormal tone, early hand preference." },
    { answer: "Progressive disorders (metabolic, neurodegenerative, spinal cord lesion, tumour), neuromuscular disease, hereditary spastic paraplegia, dopa-responsive dystonia." },
    { answer: "Regression of skills, a family history, or worsening signs mean the diagnosis is not CP. In the newborn, seizures and untreated hypoglycaemia are emergencies." },
    { answer: "HIE: support the organs and cool within the window. CP: maximise function and participation, manage tone, prevent deformity, treat associated problems." },
    { answer: "Mild encephalopathy or birth before 36 weeks changes eligibility for cooling; the child's functional level and goals set the intensity of spasticity treatment." },
  ],
  twist: {
    change: "A 3-year-old labelled as having spastic diplegia was born at term after an uneventful pregnancy, walked at 13 months, and over the past six months has started falling and has stopped climbing stairs.",
    consequence: "Loss of skills is not cerebral palsy. He needs urgent assessment for a progressive cause, including spinal cord and brain imaging and metabolic and genetic investigation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why therapeutic hypothermia must be started within about 6 hours of birth to be effective in HIE.",
      prompt: "Describe the two phases of injury.",
      keyPoints: ["Primary energy failure during the insult", "Latent phase after reperfusion", "Secondary energy failure with excitotoxicity and apoptosis", "Cooling lowers metabolism and interrupts the secondary cascade"],
      model: "The insult causes primary energy failure. After resuscitation, energy stores recover for a latent period of several hours, before secondary energy failure sets in with excitotoxicity, inflammation and programmed cell death. Cooling reduces metabolic demand and dampens these processes, so it works only if started during the latent phase.",
      rule: "Cool in the gap between the two waves.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-month-old girl reaches for toys only with her left hand and keeps her right hand fisted. She was born at term and is otherwise developing well.",
      prompt: "What does this suggest and what is the likely cause?",
      keyPoints: ["Hand preference before 12 months is abnormal", "Right hemiplegic cerebral palsy", "Likely perinatal stroke in the left hemisphere", "Refer to a child development service"],
      model: "Early hand preference indicates weakness of the other side: right spastic hemiplegia, commonly from a perinatal stroke in the left middle cerebral artery territory. She should be referred for assessment and early therapy.",
      answerLabel: "Hemiplegic cerebral palsy",
      rule: "Babies should not be right- or left-handed.",
    },
    q3: {
      kind: "management",
      stem: "A baby born at 40 weeks after a placental abruption needed prolonged resuscitation. At one hour he is lethargic and hypotonic with a weak suck, and has had a seizure. Cord pH was very low. Blood glucose is normal.",
      lead: "Which treatment is most likely to improve his long-term neurological outcome?",
      options: [
        { text: "Therapeutic hypothermia started within 6 hours", why: "Correct. Cooling for 72 hours reduces death and disability in moderate to severe HIE." },
        { text: "Prophylactic phenobarbital alone", why: "Treats seizures but does not alter the underlying injury.", errorType: "mechanism" },
        { text: "Intravenous dexamethasone", why: "No role in HIE.", errorType: "knowledge" },
        { text: "Keeping him warm under a radiant heater", why: "Hyperthermia worsens outcome after hypoxia-ischaemia.", errorType: "application" },
        { text: "Cooling started at 24 hours once he is stable", why: "The therapeutic window has passed.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "He meets the picture of moderate HIE with evidence of a perinatal insult. Cooling is started early while supportive care continues.",
      rule: "Moderate or severe HIE at term: cool within 6 hours.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 4-year-old born at term after an acute, profound asphyxial event has fluctuating tone, slow writhing movements of the limbs and face, and difficulty speaking. Her understanding seems good.",
      lead: "Which structure is most likely to have been injured?",
      options: [
        { text: "Basal ganglia and thalami", why: "Correct. Dyskinetic cerebral palsy follows injury to deep grey matter." },
        { text: "Periventricular white matter", why: "Gives spastic diplegia, typically after preterm birth.", errorType: "discrimination" },
        { text: "Cerebellum", why: "Gives ataxic cerebral palsy with hypotonia and incoordination.", errorType: "discrimination" },
        { text: "Anterior horn cells", why: "A lower motor neurone lesion gives flaccid weakness, not dyskinesia.", errorType: "mechanism" },
        { text: "One cerebral hemisphere", why: "Gives a hemiplegia.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Deep grey matter is the most metabolically active tissue at term and is hit first by acute profound asphyxia. Kernicterus injures the same region.",
      rule: "Writhing and fluctuating tone: basal ganglia.",
    },
    q5: {
      kind: "management",
      stem: "A 6-year-old with spastic diplegia walks with a frame. Tight calf muscles are causing toe walking that limits her, despite regular stretching and ankle-foot orthoses. Tone elsewhere is manageable.",
      lead: "Which is the most appropriate next treatment?",
      options: [
        { text: "Botulinum toxin type A injections into the calf muscles", why: "Correct. Suited to focal spasticity that limits function, alongside therapy." },
        { text: "Intrathecal baclofen pump", why: "Reserved for severe generalised spasticity or dystonia.", errorType: "sequencing" },
        { text: "Oral diazepam long term", why: "Sedating, and used short term for pain or spasms, not as regular focal treatment.", errorType: "application" },
        { text: "Immediate tendon-lengthening surgery", why: "Considered for fixed contracture after conservative options.", errorType: "sequencing" },
        { text: "Stop physiotherapy as it has failed", why: "Therapy continues alongside any other treatment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Focal problems are treated focally; generalised spasticity is treated with oral baclofen and, if severe, intrathecal baclofen.",
      rule: "Focal spasticity: botulinum toxin.",
    },
  },
  levels: {
    "Injury to the developing brain": { beginner: "The growing brain is harmed" },
    "Primary energy failure, then a latent phase": { beginner: "Brain cells run out of fuel, then seem to recover" },
    "Secondary energy failure and delayed cell death": { beginner: "A second wave of damage hours later" },
    "Neonatal encephalopathy: altered tone, consciousness, seizures": { beginner: "A floppy, drowsy or fitting newborn" },
    "Cord acidosis; abnormal amplitude-integrated EEG and MRI": { beginner: "Blood tests and brain monitoring show the injury" },
    "Fixed lesion of motor pathways": { beginner: "A lasting scar in the movement wiring" },
    "Abnormal tone, brisk reflexes, persistent primitive reflexes": { beginner: "Stiff muscles and baby reflexes that stay" },
    "Delayed motor milestones and feeding difficulty": { beginner: "Late to sit and walk; trouble feeding" },
    "Contractures, hip displacement, scoliosis; epilepsy and learning difficulty": { beginner: "Tight joints, hip and spine problems, fits, learning difficulty" },
  },
  enquiry: {
    opening: "The brain lesion in cerebral palsy is fixed on the day it happens, yet the diagnosis is often not made until the second year of life.",
    questions: [
      {
        question: "Why does a baby with a brain injury at birth often look floppy at first and become stiff only months later?",
        status: "established",
        answer: {
          beginner: "A young baby's movements are run mostly by the lower parts of the nervous system. The damaged wiring from the upper brain only shows once it is due to take over.",
          student: "Corticospinal pathways are immature and unmyelinated at birth, so a lesion in them is clinically silent or shows only as hypotonia. As the pathways would normally mature over the first one to two years, the loss of descending inhibition is unmasked as spasticity, and dyskinesia may emerge later still.",
          advanced: "Spasticity also reflects secondary reorganisation: altered spinal reflex circuits and changes in the muscle itself. This is why the same static lesion produces an evolving picture, and why early assessment of spontaneous movements and MRI are used to identify high-risk infants before tone changes are obvious.",
        },
        discriminate: "A static lesion predicts skills gained more slowly but never lost. Loss of skills points to a progressive disorder instead.",
        limits: "How much of later stiffness is neural and how much is change within muscle is not fully worked out, and it varies between children.",
        claims: ["NEU-CP-010"],
      },
    ],
  },
  sources: [S.ng62, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-CP-010", text: "Definition, causes and timing of cerebral palsy; types and their anatomical correlates; early signs and associated problems; upper motor neurone signs and evolution of tone with maturation; primary and secondary energy failure in hypoxic-ischaemic encephalopathy, grading of neonatal encephalopathy, multi-organ injury and patterns of injury on MRI. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-CP-001", text: "NICE NG62: independent risk factors for cerebral palsy are preterm birth (risk rising as gestation falls), chorioamnionitis, maternal respiratory or genitourinary infection treated in hospital, low birth weight, neonatal encephalopathy, neonatal sepsis (especially under 1.5 kg) and meningitis; children with them need enhanced multidisciplinary developmental follow-up to 2 years corrected age, and the General Movement Assessment can be considered at 0 to 3 months. Early features include abnormal or asymmetric movements, abnormal tone (hypotonia, spasticity, dystonia), late head control, rolling or crawling, and feeding difficulty; common delayed milestones are not sitting by 8 months, not walking by 18 months and hand preference before 1 year. Refer all children with delayed motor milestones or persistent toe walking, and all with suspected cerebral palsy, to a child development service for urgent multidisciplinary assessment. On MRI, white matter damage (about 45%) is commonest and more frequent after preterm birth; basal ganglia damage is linked to dyskinetic cerebral palsy, as is perinatal hypoxic-ischaemic injury. Offer MRI if the cause is not clear from the history and examination, noting it cannot time a hypoxic-ischaemic injury. Red flags for another neurological disorder needing paediatric neurology referral: no known risk factors, a family history of progressive neurological disease, loss of skills, new focal signs, or MRI findings not in keeping with cerebral palsy.", source: "nice-ng62", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "NEU-CP-020", text: "Functional classification; hip surveillance, hearing and vision assessment; oral baclofen, botulinum toxin type A, intrathecal baclofen, selective dorsal rhizotomy and orthopaedic surgery for spasticity; management of feeding, drooling and other associated problems; in hypoxic-ischaemic encephalopathy, resuscitation, supportive care, amplitude-integrated EEG and therapeutic hypothermia at 33 to 34 °C for 72 hours started within 6 hours for moderate or severe encephalopathy at or near term. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
