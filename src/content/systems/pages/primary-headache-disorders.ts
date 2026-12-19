import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Primary headache disorders: migraine, tension-type headache and cluster headache. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; acute and preventive treatments not yet checked against UK guidance.
 */
export const primaryHeadacheDisorders: TopicPage = {
  slug: "primary-headache-disorders",
  vignette: {
    text:
      "A 27-year-old solicitor has had headaches since her teens, now two or three times a month. Each begins with twenty minutes of shimmering zigzag lines that spread across one side of her vision. A throbbing pain then builds over the left temple; she feels sick, cannot stand light or noise and has to lie in a dark room for the rest of the day. Between attacks she is entirely well. Examination, including the optic discs, is normal. She takes the combined oral contraceptive pill.",
    question: "What produces the zigzag lines, and why does her contraception need to change?",
    reveal:
      "Migraine with aura. The visual disturbance is a slow wave of altered activity crossing the visual cortex; the headache follows from activation of the trigeminal pain pathways around the meningeal vessels. She can treat attacks early with a triptan plus a non-steroidal anti-inflammatory drug and an antiemetic. Migraine with aura carries a small increase in stroke risk that is multiplied by oestrogen, so combined hormonal contraception is contraindicated.",
  },
  summary: {
    beginner:
      "Most headaches are not caused by anything dangerous; the headache itself is the condition. There are three main kinds. Tension-type headache feels like a tight band on both sides. Migraine is a throbbing, often one-sided headache with sickness and dislike of light, sometimes with a visual warning. Cluster headache is a rare, very severe pain around one eye, with a watering eye, that comes in bouts. The first job is to check for warning signs of a serious cause; after that, each kind has its own treatment.",
    student:
      "Primary headaches have no underlying structural cause. Tension-type headache: bilateral, pressing, mild to moderate, not worsened by activity, no nausea. Migraine: unilateral, pulsating, moderate to severe, worse with activity, with nausea, photophobia or phonophobia, lasting 4 to 72 hours; about a third have aura (fully reversible visual, sensory or speech symptoms developing over minutes and lasting up to an hour). Cluster headache: strictly unilateral orbital or temporal pain, 15 minutes to 3 hours, with ipsilateral autonomic features and restlessness, in bouts. Exclude red flags, then treat: simple analgesia for tension-type headache; a triptan with a non-steroidal anti-inflammatory drug (NSAID) or paracetamol for migraine, with prophylaxis such as propranolol, amitriptyline or topiramate; high-flow oxygen and a subcutaneous or nasal triptan for cluster attacks, with verapamil prophylaxis. Regular analgesic use causes medication overuse headache.",
    advanced:
      "Migraine is a disorder of brain excitability with a strong polygenic heritability. Aura corresponds to cortical spreading depression, a slowly propagating wave of depolarisation followed by suppressed activity; the pain phase involves the trigeminovascular system with release of calcitonin gene-related peptide (CGRP), and vasodilatation is now regarded as an accompaniment rather than the cause. Cluster headache and the other trigeminal autonomic cephalalgias involve posterior hypothalamic activation, which fits their circadian timing, with pain and autonomic features linked through the trigeminal-autonomic reflex. Central sensitisation explains cutaneous allodynia and the reduced effect of triptans taken late.",
  },
  normal: {
    beginner: "The brain itself cannot feel pain. Pain in the head comes from its coverings and blood vessels, which are wired to a nerve called the trigeminal nerve.",
    student:
      "The dura, large intracranial vessels and venous sinuses are pain-sensitive and innervated mainly by the ophthalmic division of the trigeminal nerve; afferents synapse in the trigeminocervical complex of the brainstem and upper cervical cord, which is modulated by descending brainstem pathways.",
    advanced: "Convergence of trigeminal and upper cervical input explains referral of head pain to the neck and occiput.",
  },
  keyPoints: [
    "First exclude red flags: thunderclap onset, fever with neck stiffness, new neurological signs, papilloedema, new headache over 50.",
    "Migraine: throbbing, nausea, light sensitivity, wants to lie still.",
    "Cluster: one eye, excruciating, watering eye, restless and pacing.",
    "Avoid opioids; frequent analgesia causes medication overuse headache.",
    "Migraine with aura: no combined hormonal contraception.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Susceptible brain meets a trigger",
      why: {
        beginner: "Some people inherit a sensitive brain. Stress, missed meals, poor sleep, hormones or alcohol can then set off an attack.",
        student: "Family history is common in migraine. Triggers include stress or relaxation after stress, sleep change, fasting, dehydration, menstruation and alcohol; alcohol also triggers attacks during a cluster bout.",
      },
      claims: ["NEU-HA-010"],
    },
    {
      id: "csd",
      kind: "process",
      label: "Cortical spreading depression",
      from: [{ id: "trigger", verb: "in some migraine attacks sets off", type: "causes" }],
      why: {
        beginner: "A slow wave of disturbed activity creeps across the surface of the brain.",
        student: "A wave of neuronal and glial depolarisation moves across the cortex at a few millimetres per minute, followed by reduced activity.",
      },
      claims: ["NEU-HA-010"],
    },
    {
      id: "aura",
      kind: "symptom",
      label: "Aura: spreading zigzags, scotoma, tingling",
      from: [{ id: "csd", verb: "crossing the visual or sensory cortex gives", type: "causes" }],
      why: {
        beginner: "As the wave passes through the seeing part of the brain, shimmering lines spread across the vision, then fade.",
        student: "Positive symptoms (scintillations, paraesthesiae) followed by negative ones (scotoma, numbness) that march over minutes and resolve within an hour. The gradual spread distinguishes aura from a transient ischaemic attack.",
      },
      claims: ["NEU-HA-010"],
    },
    {
      id: "tv",
      kind: "process",
      label: "Trigeminovascular activation and CGRP release",
      from: [
        { id: "trigger", verb: "activates", type: "causes" },
        { id: "csd", verb: "can also activate", type: "causes" },
      ],
      predict: "If pain signals from the meninges keep arriving, what happens to the sensitivity of the pathway, and why might a triptan taken late work less well?",
      why: {
        beginner: "Pain nerves around the brain's blood vessels fire and release chemicals that keep the pain going.",
        student: "Trigeminal afferents release CGRP and other peptides around meningeal vessels, causing neurogenic inflammation and sensitisation of first- and then second-order neurones. Triptans (5-HT1B/1D agonists) inhibit peptide release and are most effective before central sensitisation is established.",
      },
      claims: ["NEU-HA-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Throbbing headache with nausea and photophobia",
      from: [{ id: "tv", verb: "produces", type: "causes" }],
      why: "Sensitised afferents fire with each arterial pulse and with movement; brainstem connections produce nausea and sensitivity to light, sound and smell.",
      claims: ["NEU-HA-010"],
    },
    {
      id: "tac",
      kind: "sign",
      label: "Cluster attack: orbital pain with tearing, red eye, ptosis",
      from: [{ id: "trigger", verb: "with hypothalamic activation drives the trigeminal-autonomic reflex, giving", type: "causes" }],
      why: {
        beginner: "In cluster headache a body-clock centre switches on a reflex that links eye pain to a watering, red eye and a blocked nostril on the same side.",
        student: "Trigeminal activation reflexly drives cranial parasympathetic outflow (lacrimation, conjunctival injection, rhinorrhoea), with a partial Horner syndrome (ptosis, miosis). Hypothalamic involvement accounts for attacks at the same time each night and seasonal bouts.",
      },
      claims: ["NEU-HA-010"],
    },
    {
      id: "normal",
      kind: "lab",
      label: "Normal examination between attacks; imaging not needed",
      from: [{ id: "tv", verb: "leaves no structural trace, so", type: "reveals" }],
      why: {
        beginner: "Nothing is damaged, so the examination and scans are normal. The diagnosis comes from the story.",
        student: "Primary headaches are diagnosed from the history and a normal neurological examination with fundoscopy. Imaging is for red flags or atypical features, not for reassurance alone.",
      },
      claims: ["NEU-HA-020"],
    },
    {
      id: "moh",
      kind: "complication",
      label: "Medication overuse headache and chronic daily headache",
      from: [{ id: "pain", verb: "treated with frequent analgesia leads to", type: "risk" }],
      why: {
        beginner: "Taking painkillers on many days of the month makes the headache more frequent, not less.",
        student: "Headache on 15 or more days a month that develops or worsens with regular use, for more than three months, of triptans, opioids or combination analgesics on 10 or more days a month, or simple analgesics on 15 or more days a month.",
      },
      claims: ["NEU-HA-020"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Small excess risk of ischaemic stroke in migraine with aura",
      from: [{ id: "aura", verb: "is associated with", type: "risk" }],
      uncertain: true,
      why: "The absolute risk is low but is increased further by oestrogen-containing contraception and smoking; the mechanism is not established.",
      claims: ["NEU-HA-010"],
    },
  ],
  mindMap: [
    { label: "Tension-type", items: ["Bilateral", "Pressing or tight band", "Mild to moderate", "No nausea", "Carries on with activity"] },
    { label: "Migraine", items: ["Unilateral, pulsating", "Nausea or vomiting", "Photophobia and phonophobia", "Worse with movement", "4 to 72 hours", "Aura in about a third"] },
    { label: "Cluster", items: ["Strictly one-sided, around the eye", "15 minutes to 3 hours", "Watering red eye, blocked nose, ptosis", "Restless, pacing", "Bouts lasting weeks", "Commoner in men and smokers"] },
    { label: "Red flags", items: ["Thunderclap onset", "Fever, neck stiffness or rash", "New neurological deficit or seizure", "Papilloedema", "Worse lying down or on coughing", "New headache over 50, jaw claudication", "Cancer or immunosuppression", "Pregnancy or postpartum", "Recent head injury"] },
    { label: "Treatment", items: ["Simple analgesia", "Triptan plus NSAID", "Antiemetic", "Propranolol, amitriptyline or topiramate", "High-flow oxygen", "Verapamil"] },
  ],
  presentation: {
    symptoms: [
      { text: "Recurrent throbbing one-sided headache, worse on movement, lasting hours to days", node: "pain", presents: ["headache"] },
      { text: "Nausea, vomiting, sensitivity to light and sound", node: "pain", presents: ["nausea", "vomiting"] },
      { text: "Spreading visual zigzags or tingling for under an hour before the headache", node: "aura", presents: ["vision-change-loss-acute-and-gradual", "altered-sensation-numbness-and-tingling"] },
      { text: "Bilateral band-like pressure without other features (tension-type)", node: "trigger", presents: ["headache"] },
      { text: "Excruciating pain around one eye, waking from sleep at the same time each night (cluster)", node: "tac", presents: ["eye-pain-discomfort", "facial-pain"] },
      { text: "Daily headache with painkillers taken on most days", node: "moh", presents: ["headache"] },
    ],
    signs: [
      { text: "Normal neurological examination and optic discs between attacks", node: "normal" },
      { text: "During a cluster attack: ipsilateral red watering eye, nasal stuffiness, ptosis and miosis; agitation", node: "tac", presents: ["red-eye", "ptosis"] },
      { text: "Scalp tenderness or allodynia during migraine", node: "tv" },
    ],
    labs: [
      { text: "No diagnostic test; a headache diary shows pattern, triggers and medication days", node: "normal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, neurological examination, fundoscopy, blood pressure and temperature",
        shows: {
          beginner: "The pattern of the headache gives the diagnosis. The examination is to make sure nothing more serious is going on.",
          student: "Classifies the headache by site, character, duration, associated features and behaviour during an attack, and screens for red flags.",
        },
        node: "normal",
        claims: ["NEU-HA-001", "NEU-HA-020"],
      },
      { test: "Headache diary for at least 8 weeks (2 cycles for menstrual migraine)", shows: "Frequency, duration, severity, triggers, relation to menstruation and the number of days on which acute medicines are taken.", node: "moh", claims: ["NEU-HA-001"] },
    ],
    confirmatory: [
      { test: "No imaging when the history is typical and examination normal", shows: "Do not refer for neuroimaging solely for reassurance once a primary headache or medication overuse headache is diagnosed; incidental findings are common and cause anxiety.", node: "normal", claims: ["NEU-HA-001", "NEU-HA-020"] },
    ],
    definitive: [
      { test: "Urgent investigation directed by red flags", shows: "CT head for thunderclap headache; erythrocyte sedimentation rate or C-reactive protein for suspected giant cell arteritis; brain imaging for focal signs, papilloedema or a progressive headache. The need for imaging in a first bout of cluster headache is discussed with a neurologist or GP with a special interest.", node: "normal", claims: ["NEU-HA-001", "NEU-HA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any red flag (fever, maximum intensity within 5 minutes, new deficit, cognitive or personality change, reduced consciousness, head injury within 3 months, cough, exertion or posture triggers, giant cell arteritis or acute glaucoma features, a big change in pattern): evaluate for a secondary cause and consider investigation or referral", claims: ["NEU-HA-001"] },
      { action: "Acute cluster attack: 100% oxygen at 12 L/min or more through a non-rebreathing mask (with home and ambulatory supply) and/or a subcutaneous or nasal triptan; no paracetamol, NSAIDs, opioids, ergots or oral triptans", claims: ["NEU-HA-001"] },
    ],
    firstLine: [
      { action: "Acute migraine: offer an oral triptan with an NSAID or paracetamol (nasal triptan at 12 to 17 years), or one drug alone if preferred (triptan, NSAID, aspirin 900 mg or paracetamol); consider an antiemetic even without nausea, and non-oral metoclopramide or prochlorperazine if oral treatment fails. Paracetamol first in pregnancy", claims: ["NEU-HA-001", "NEU-HA-020"] },
      { action: "Tension-type headache: consider aspirin (not under 16), paracetamol or an NSAID; consider up to 10 acupuncture sessions for chronic tension-type headache; with explanation and attention to sleep, stress and posture", claims: ["NEU-HA-001", "NEU-HA-020"] },
      { action: "No opioids or ergots for migraine or tension-type headache. Medication overuse headache is likely with triptans, opioids, ergots or combination analgesics on 10 or more days a month, or simple analgesics on 15 or more days a month, for 3 months", claims: ["NEU-HA-001"] },
    ],
    definitive: [
      { action: "Migraine prophylaxis after discussing impact and risks: consider propranolol, topiramate or amitriptyline, trying the others in turn if needed; no gabapentin; riboflavin 400 mg daily may help; review the need 3 to 6 months after starting", detail: "Topiramate causes fetal malformations and reduces the effectiveness of hormonal contraception; it is used in women of childbearing potential only with a pregnancy prevention programme. Propranolol is avoided in asthma and used with caution in depression because of its danger in overdose.", claims: ["NEU-HA-001", "NEU-HA-020"] },
      { action: "Cluster prophylaxis during a bout: consider verapamil, taking specialist advice on ECG monitoring if unfamiliar; specialist advice if it fails", claims: ["NEU-HA-001"] },
      { action: "Medication overuse headache: stop all overused acute medicines abruptly for at least 1 month (not routinely as an inpatient); the headache worsens before it improves; consider prophylaxis for the underlying headache and review at 4 to 8 weeks", claims: ["NEU-HA-001"] },
    ],
    escalation: [
      { action: "After 3 preventive medicines have failed or are unsuitable: CGRP inhibitors (at least 4 migraine days a month) or, for chronic migraine, botulinum toxin type A, under NICE technology appraisals", claims: ["NEU-HA-001"] },
      { action: "Migraine with aura: do not routinely offer combined hormonal contraception; offer an alternative method", claims: ["NEU-HA-001"] },
    ],
  },
  reasoning: [
    { answer: "Head pain arises from the meninges and vessels through the trigeminal nerve; the brain itself is insensitive." },
    { answer: "In a susceptible person the pain pathway is activated without any structural lesion." },
    { answer: "Attacks of pain with nausea or autonomic features; cortical spreading depression produces aura; frequent treatment can make headache chronic." },
    { answer: "Recurrent stereotyped attacks over months or years with normal health and examination in between." },
    { answer: "Subarachnoid haemorrhage, meningitis, raised intracranial pressure, giant cell arteritis, acute glaucoma, venous sinus thrombosis, trigeminal neuralgia, medication overuse." },
    { answer: "Thunderclap onset, fever with neck stiffness, focal signs, papilloedema, new headache after 50 or a change in a long-standing pattern." },
    { answer: "Rule out secondary causes, name the headache type, treat attacks early with the right agent and prevent frequent attacks." },
    { answer: "Aura changes contraception; pregnancy plans change prophylaxis; medication days above the threshold mean withdrawal, not more analgesia." },
  ],
  twist: {
    change: "The patient is a 72-year-old woman with a new temporal headache over three weeks, scalp tenderness when brushing her hair and aching in her jaw when chewing.",
    consequence: "A new headache at this age with jaw claudication is giant cell arteritis until proven otherwise. She needs inflammatory markers and high-dose corticosteroid started immediately to prevent irreversible visual loss, not a triptan.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A patient's visual aura starts as a small shimmering spot near the centre of vision and expands into a crescent over twenty minutes before fading. Explain why it spreads slowly.",
      prompt: "What is travelling across the visual cortex, and how fast?",
      keyPoints: ["Cortical spreading depression", "Wave of depolarisation then suppressed activity", "Moves a few millimetres per minute across the cortex", "Positive then negative symptoms; fully reversible"],
      model: "Aura is produced by cortical spreading depression: a wave of depolarisation that moves slowly across the visual cortex, exciting neurones at its front (scintillations) and leaving them briefly silent behind (scotoma). Because the cortex maps the visual field, the slow movement of the wave is seen as a slowly expanding shape. Ischaemia from an embolus, by contrast, causes sudden loss that is maximal at onset.",
      rule: "Aura marches; a transient ischaemic attack strikes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 38-year-old man who smokes is woken at 2 am every night for three weeks by an agonising pain behind his right eye lasting 45 minutes. He paces the room. His right eye waters and reddens during the pain.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Strictly unilateral orbital pain", "Short attacks at the same time each night", "Ipsilateral autonomic features", "Restlessness"],
      model: "Cluster headache. The circadian timing, short duration, autonomic features and restlessness separate it from migraine, in which patients lie still for hours.",
      answerLabel: "Cluster headache",
      rule: "Migraine lies still; cluster paces.",
    },
    q3: {
      kind: "management",
      stem: "The man in the previous case attends the emergency department during an attack.",
      lead: "Which is the most appropriate acute treatment?",
      options: [
        { text: "High-flow oxygen and subcutaneous sumatriptan", why: "Correct. Both act within minutes, which matches the short attack." },
        { text: "Oral paracetamol", why: "Ineffective for cluster attacks.", errorType: "knowledge" },
        { text: "Oral sumatriptan", why: "Absorbed too slowly for an attack lasting under an hour.", errorType: "application" },
        { text: "Oral morphine", why: "Opioids are not used for primary headaches.", errorType: "knowledge" },
        { text: "Verapamil", why: "A preventive for the bout, not treatment of an attack.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Acute attacks need rapid-onset treatment; prophylaxis is started in parallel under specialist advice.",
      rule: "Cluster attack: oxygen and an injected triptan.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 45-year-old woman with a history of migraine now has a dull headache every day. She has taken co-codamol on about 20 days a month for the past six months.",
      lead: "What is the most likely cause of the daily headache?",
      options: [
        { text: "Medication overuse headache", why: "Correct. Opioid-containing analgesics on 10 or more days a month for over three months." },
        { text: "Brain tumour", why: "No progressive features, focal signs or papilloedema are described.", errorType: "reading" },
        { text: "Cluster headache", why: "Cluster attacks are short, severe and strictly unilateral.", errorType: "discrimination" },
        { text: "Giant cell arteritis", why: "She is under 50 with no jaw or scalp symptoms.", errorType: "threshold" },
        { text: "Idiopathic intracranial hypertension", why: "No postural features or visual obscurations are described.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The treatment is to withdraw the overused medicine, with support and later review of prophylaxis.",
      rule: "Count the tablet days before adding more tablets.",
    },
    q5: {
      kind: "management",
      stem: "A 24-year-old woman with asthma has four disabling migraines a month despite a triptan. She is planning a pregnancy next year.",
      lead: "Which preventive is the most suitable to discuss first?",
      options: [
        { text: "Amitriptyline", why: "Correct. It avoids the specific problems of the other two standard options in this patient; any medicine should be reviewed again before conception." },
        { text: "Propranolol", why: "Beta-blockers can provoke bronchospasm in asthma.", errorType: "application" },
        { text: "Topiramate", why: "Teratogenic and unsuitable when pregnancy is planned.", errorType: "application" },
        { text: "Regular codeine", why: "Opioids are not used and would cause medication overuse headache.", errorType: "knowledge" },
        { text: "Daily sumatriptan", why: "Triptans are acute treatments; daily use causes medication overuse headache.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Choice of prophylaxis is driven by comorbidity and reproductive plans.",
      rule: "Asthma rules out propranolol; pregnancy plans rule out topiramate.",
    },
  },
  levels: {
    "Susceptible brain meets a trigger": { beginner: "A sensitive brain meets a trigger" },
    "Cortical spreading depression": { beginner: "A slow wave crosses the brain's surface" },
    "Aura: spreading zigzags, scotoma, tingling": { beginner: "Shimmering lines or tingling as a warning" },
    "Trigeminovascular activation and CGRP release": { beginner: "Pain nerves around the brain fire" },
    "Throbbing headache with nausea and photophobia": { beginner: "Throbbing headache, sickness, light hurts" },
    "Cluster attack: orbital pain with tearing, red eye, ptosis": { beginner: "Severe pain round one eye, which waters" },
    "Normal examination between attacks; imaging not needed": { beginner: "Examination is normal; no scan needed" },
    "Medication overuse headache and chronic daily headache": { beginner: "Too many painkillers cause daily headache" },
    "Small excess risk of ischaemic stroke in migraine with aura": { beginner: "Slightly higher stroke risk with aura" },
  },
  enquiry: {
    opening: "For most of the last century migraine was taught as a disorder of blood vessels; the treatments that work now point somewhere else.",
    questions: [
      {
        question: "Is migraine pain caused by dilated blood vessels?",
        status: "established",
        answer: {
          beginner: "That was the old idea, because the pain throbs with the pulse. It is now thought that the nerves around the vessels are the source, and that widening of the vessels is a side effect.",
          student: "The vascular theory held that aura was vasoconstriction and headache was rebound vasodilatation. Imaging shows that vessel calibre does not track the pain, and treatments that block CGRP or its receptor relieve or prevent migraine without constricting vessels, so migraine is now regarded as a neuronal disorder of the trigeminovascular system.",
          advanced: "Triptans were developed as cranial vasoconstrictors but also inhibit trigeminal peptide release and central transmission, which is likely to be how they work. What initiates an attack, and how spreading depression relates to pain in attacks without aura, remain open; premonitory symptoms such as yawning and food craving suggest early hypothalamic involvement.",
        },
        discriminate: "Whether a drug with no vascular action aborts attacks, and whether vessel diameter on imaging correlates with pain.",
        limits: "The initiating event of a migraine attack has not been identified.",
        claims: ["NEU-HA-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-HA-010", text: "Pain-sensitive intracranial structures and trigeminal innervation, cortical spreading depression and aura, trigeminovascular activation and CGRP, the trigeminal-autonomic reflex and hypothalamic involvement in cluster headache, clinical features distinguishing the three primary headaches, the association of migraine with aura and stroke, and the move away from the vascular theory. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-HA-001", text: "Red flag features needing evaluation; headache diary for 8 weeks; diagnostic features of tension-type, migraine and cluster headache; aura criteria; medication overuse thresholds; no imaging solely for reassurance; acute treatment of tension-type headache, migraine and cluster headache; no opioids or ergots; migraine prophylaxis with propranolol, topiramate or amitriptyline, review at 3 to 6 months; CGRP inhibitors and botulinum toxin after 3 preventives; no routine combined hormonal contraception in migraine with aura; verapamil for cluster prophylaxis; abrupt withdrawal for medication overuse headache.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.4, 1.2.1 to 1.2.7, table 1, 1.3.3, 1.3.7 to 1.3.30, 1.3.32, 1.3.34 to 1.3.48", review: "unreviewed" },
    { id: "NEU-HA-020", text: "Examination elements (fundoscopy, blood pressure, temperature); specific tests for each red flag; contraindications of individual preventives. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
