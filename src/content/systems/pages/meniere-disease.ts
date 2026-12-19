import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ménière disease. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const meniereDisease: TopicPage = {
  slug: "meniere-disease",
  vignette: {
    text:
      "A 47-year-old accountant has had four attacks in six months. Each begins with a feeling of pressure in her left ear and a low roaring noise, and her hearing on that side becomes muffled. Within minutes the room spins and she vomits; she has to lie still for two to three hours. Afterwards she is washed out but well, and her hearing mostly returns. She is never dizzy between attacks and turning over in bed does not bring one on. Between attacks her eardrums and neurological examination are normal, but a hearing test shows a left-sided loss in the low frequencies.",
    question: "What single disorder of the inner ear explains the fullness, the roaring, the hearing loss and the vertigo arriving together?",
    reveal:
      "Ménière disease. Too much endolymph distends the membranous labyrinth, which houses both the hearing and the balance organs, so both fail together in attacks lasting minutes to hours. The diagnosis is clinical, supported by audiometry showing a fluctuating low-frequency sensorineural loss, and she should be referred to ear, nose and throat (ENT) to confirm it and exclude other causes. Attacks are treated with a short course of a vestibular sedative; betahistine is commonly tried to reduce their frequency. She must stop driving and tell the licensing agency.",
  },
  summary: {
    beginner:
      "The inner ear contains fluid-filled tubes that sense both sound and movement. In Ménière disease there is too much of one of these fluids. The pressure causes sudden attacks of spinning lasting minutes to hours, with ringing or roaring, a blocked feeling and muffled hearing in one ear. Attacks come and go unpredictably. Over years the spinning tends to settle but the hearing in that ear slowly gets worse.",
    student:
      "Ménière disease is an inner ear disorder associated with endolymphatic hydrops. It causes recurrent spontaneous vertigo lasting about 20 minutes to several hours (not more than a day), with fluctuating sensorineural hearing loss, tinnitus and aural fullness in the affected ear. It usually starts in middle age and is unilateral at first. Hearing loss is initially low-frequency and reversible, later permanent. Diagnosis is clinical with audiometry, made in ENT after excluding other causes; magnetic resonance imaging (MRI) of the internal acoustic meatus excludes vestibular schwannoma. Acute attacks: prochlorperazine or an antihistamine, by a buccal or parenteral route if vomiting. Prevention: a trial of betahistine and lifestyle measures; specialist options include intratympanic corticosteroid or gentamicin and surgery. The person must stop driving and inform the Driver and Vehicle Licensing Agency (DVLA).",
    advanced:
      "Hydrops is found in the temporal bones of people with Ménière disease, but it is also found in people who never had symptoms, so it is better regarded as a marker than a sufficient cause. The classical rupture theory holds that distended membranes tear, letting potassium-rich endolymph bathe the hair cells and nerve endings and paralyse them until the membrane heals. The evidence for betahistine and for dietary salt restriction is weak. Ablative treatments trade residual vestibular function, and with gentamicin some risk to hearing, for control of vertigo, and bilateral disease developing later limits their use.",
  },
  normal: {
    beginner: "The inner ear is a set of tubes within tubes. The inner tube holds a special fluid that bathes the cells that detect sound and movement. The fluid is made and removed at the same rate, so its volume stays constant.",
    student:
      "The membranous labyrinth (cochlear duct, saccule, utricle and semicircular ducts) contains endolymph, which is high in potassium and is produced by the stria vascularis and the vestibular dark cells. It is thought to be resorbed in the endolymphatic duct and sac. Perilymph, which resembles extracellular fluid, surrounds it.",
    advanced: "The high potassium concentration and positive endocochlear potential provide the driving force for hair cell transduction, so mixing of endolymph and perilymph abolishes it.",
  },
  keyPoints: [
    "Episodic vertigo lasting minutes to hours with hearing loss, tinnitus and fullness in one ear.",
    "Hearing loss fluctuates and is low-frequency sensorineural at first.",
    "Well between attacks; no positional trigger.",
    "Refer to ENT to confirm; MRI excludes vestibular schwannoma.",
    "Attacks: short course of prochlorperazine or an antihistamine. Prevention: betahistine is commonly tried.",
    "Stop driving and inform the DVLA.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Unknown cause; genetic, autoimmune, allergic and migraine links proposed",
      why: {
        beginner: "Nobody knows exactly why it starts. It sometimes runs in families and is more common in people with migraine.",
        student: "Idiopathic by definition. The same syndrome secondary to a known inner ear insult is sometimes called Ménière syndrome.",
      },
      uncertain: true,
      claims: ["ENT-MEN-010"],
    },
    {
      id: "hydrops",
      kind: "process",
      label: "Endolymphatic hydrops: excess endolymph distends the membranous labyrinth",
      from: [{ id: "cause", verb: "is associated with", type: "causes" }],
      why: {
        beginner: "Too much fluid builds up in the inner tube of the inner ear and stretches it.",
        student: "Attributed to impaired resorption by the endolymphatic sac or overproduction. The cochlear duct and saccule distend first.",
      },
      uncertain: true,
      claims: ["ENT-MEN-010"],
    },
    {
      id: "fullness",
      kind: "symptom",
      label: "Aural fullness and roaring tinnitus before an attack",
      from: [{ id: "hydrops", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The stretched inner ear gives a blocked, pressured feeling and a low roaring sound.",
        student: "Distension of the cochlear duct disturbs basilar membrane mechanics, affecting the apex (low frequencies) first.",
      },
      claims: ["ENT-MEN-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Membrane rupture or leak lets endolymph mix with perilymph",
      from: [{ id: "hydrops", verb: "is thought to lead to", type: "causes" }],
      predict: "Hair cells sit with their tops in high-potassium fluid and their bases in low-potassium fluid. What happens if the high-potassium fluid floods the base?",
      why: {
        beginner: "The stretched wall is thought to give way, so the two inner ear fluids mix and the sensing cells stop working for a while.",
        student: "Potassium-rich endolymph depolarises and then blocks the hair cells and afferent nerve endings until the membrane seals and the gradients are restored. This is a theory, not an observed event.",
      },
      uncertain: true,
      claims: ["ENT-MEN-010"],
    },
    {
      id: "vertigo",
      kind: "symptom",
      label: "Spontaneous vertigo for 20 minutes to hours, with vomiting",
      from: [{ id: "rupture", verb: "abruptly unbalances the vestibular input, causing", type: "causes" }],
      why: {
        beginner: "The balance organ on one side suddenly misfires, so the brain feels violent spinning until it recovers.",
        student: "An acute unilateral vestibular disturbance gives rotatory vertigo and horizontal nystagmus whose direction may change during the attack. It ends as the ear recovers.",
      },
      claims: ["ENT-MEN-010"],
    },
    {
      id: "audiogram",
      kind: "lab",
      label: "Audiometry: fluctuating low-frequency sensorineural hearing loss",
      from: [{ id: "hydrops", verb: "is recorded as", type: "reveals" }],
      why: {
        beginner: "A hearing test shows that low-pitched sounds are affected in one ear, and the result varies from test to test.",
        student: "Unilateral, low to mid frequency sensorineural loss that recovers between early attacks. Weber lateralises to the better ear and Rinne remains positive.",
      },
      claims: ["ENT-MEN-010"],
    },
    {
      id: "damage",
      kind: "process",
      label: "Repeated attacks cause cumulative hair cell and neuronal loss",
      from: [{ id: "rupture", verb: "when repeated leads to", type: "causes" }],
      why: {
        beginner: "Each attack does a little lasting harm to the sensing cells.",
        student: "Hearing loss stops fluctuating, spreads to all frequencies and vestibular function on that side declines.",
      },
      claims: ["ENT-MEN-010"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Permanent hearing loss, chronic imbalance, drop attacks, bilateral disease",
      from: [{ id: "damage", verb: "over years results in", type: "risk" }],
      why: {
        beginner: "After years the hearing in that ear may be poor for good, balance may be unsteady, and a few people have sudden falls without warning. The other ear is affected in some.",
        student: "Vertigo often burns out as vestibular function is lost. Sudden falls without loss of consciousness (Tumarkin otolithic crises) are attributed to sudden otolith dysfunction. Anxiety and depression are common.",
      },
      claims: ["ENT-MEN-010"],
    },
  ],
  mindMap: [
    { label: "The attack", items: ["Aural fullness", "Roaring tinnitus", "Muffled hearing", "Vertigo for 20 minutes to hours", "Nausea and vomiting", "Well between attacks"] },
    { label: "Vertigo by duration", items: ["Seconds, positional: benign paroxysmal positional vertigo", "Minutes to hours: Ménière disease, vestibular migraine", "Days: vestibular neuritis, labyrinthitis, stroke"] },
    { label: "Unilateral hearing loss with tinnitus", items: ["Ménière disease", "Vestibular schwannoma", "Sudden sensorineural hearing loss", "Labyrinthitis"] },
    { label: "Acute treatment", items: ["Prochlorperazine", "Antihistamine such as cyclizine or cinnarizine", "Buccal or injected route if vomiting", "Rest until it passes"] },
    { label: "Longer term", items: ["Betahistine trial", "Lifestyle measures", "Hearing aids and tinnitus support", "Vestibular rehabilitation", "Intratympanic corticosteroid or gentamicin", "Surgery in refractory disease", "Driving and occupational advice"] },
  ],
  presentation: {
    symptoms: [
      { text: "Recurrent sudden spinning lasting 20 minutes to several hours", node: "vertigo", presents: ["vertigo", "dizziness"] },
      { text: "Nausea and vomiting during attacks", node: "vertigo", presents: ["nausea", "vomiting"] },
      { text: "Hearing loss in one ear that varies, worse around attacks", node: "audiogram", presents: ["hearing-loss"] },
      { text: "Tinnitus, often low-pitched and roaring, in the same ear", node: "fullness", presents: ["tinnitus"] },
      { text: "A feeling of pressure or fullness in the ear", node: "fullness" },
      { text: "Sudden falls without loss of consciousness in established disease", node: "late", presents: ["falls"] },
    ],
    signs: [
      { text: "Normal examination between attacks, with a normal eardrum", node: "hydrops" },
      { text: "During an attack: horizontal nystagmus and unsteadiness", node: "vertigo", presents: ["unsteadiness"] },
      { text: "Weber's test lateralises to the unaffected ear; Rinne's test positive on both sides", node: "audiogram" },
    ],
    labs: [
      { text: "Pure tone audiogram: unilateral low-frequency sensorineural loss, flattening with time", node: "audiogram" },
      { text: "MRI of the internal acoustic meatus normal", node: "audiogram" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the attacks (duration, ear symptoms, triggers) with otoscopy, tuning fork tests, neurological examination and a positional test",
        shows: {
          beginner: "The pattern of attacks is the main clue. The examination checks for other causes of dizziness.",
          student: "Duration separates Ménière disease from positional vertigo (seconds) and neuritis (days). A negative Dix-Hallpike test and normal neurology support the diagnosis.",
        },
        node: "vertigo",
        claims: ["ENT-MEN-001", "ENT-MEN-020"],
      },
    ],
    confirmatory: [
      { test: "Pure tone audiometry, repeated over time", shows: "Documents sensorineural loss in the affected ear, typically low to mid frequency and fluctuating; required to make the diagnosis.", node: "audiogram", claims: ["ENT-MEN-001"] },
      { test: "ENT assessment to confirm the diagnosis", shows: "The diagnosis rests on clinical criteria (recurrent vertigo of typical duration, documented hearing loss, fluctuating aural symptoms) and exclusion of other causes.", node: "hydrops", claims: ["ENT-MEN-001"] },
    ],
    definitive: [
      { test: "MRI of the internal acoustic meatus", shows: "Excludes vestibular schwannoma and other retrocochlear lesions as the cause of asymmetric hearing loss and tinnitus.", node: "audiogram", claims: ["ENT-MEN-020"] },
      { test: "Specialist vestibular function tests where needed", shows: "Reduced function on the affected side; helps before ablative treatment.", node: "damage", claims: ["ENT-MEN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute attack: a short course of prochlorperazine or an antihistamine (cyclizine, cinnarizine or promethazine), given by a buccal or intramuscular route if vomiting", claims: ["ENT-MEN-001"] },
      { action: "Admit if vomiting is severe enough to need intravenous fluids", claims: ["ENT-MEN-001"] },
    ],
    firstLine: [
      { action: "Refer to ENT to confirm the diagnosis and exclude other causes", claims: ["ENT-MEN-001"] },
      { action: "A trial of betahistine to reduce the frequency and severity of attacks", detail: "Widely used in the UK although the trial evidence for benefit is weak.", claims: ["ENT-MEN-001"] },
      { action: "Safety advice: stop driving and inform the DVLA; consider risks at work, on ladders, with machinery and when swimming; keep rescue medicine to hand", claims: ["ENT-MEN-001", "ENT-MEN-020"] },
      { action: "Hearing aids, tinnitus support, vestibular rehabilitation for imbalance between attacks, and attention to anxiety and low mood", claims: ["ENT-MEN-020"] },
    ],
    definitive: [
      { action: "Specialist treatment for frequent disabling attacks: intratympanic corticosteroid (hearing-preserving) or intratympanic gentamicin (ablates vestibular function, with a risk to hearing)", claims: ["ENT-MEN-020"] },
    ],
    escalation: [
      { action: "Refractory disease: surgery such as endolymphatic sac procedures, vestibular nerve section, or labyrinthectomy when hearing is already lost", claims: ["ENT-MEN-020"] },
      { action: "Sudden hearing loss, focal neurological signs or continuous vertigo lasting more than a day: reassess urgently for another diagnosis", claims: ["ENT-MEN-020"] },
    ],
  },
  reasoning: [
    { answer: "Endolymph of constant volume and high potassium bathes the hair cells of the cochlea and vestibular organs." },
    { answer: "Excess endolymph distends the membranous labyrinth (hydrops), for reasons that are not understood." },
    { answer: "Distension and probable membrane leaks disable hearing and balance on one side in attacks; repetition causes permanent loss." },
    { answer: "Attacks of vertigo lasting minutes to hours with fullness, tinnitus and fluctuating low-frequency hearing loss in one ear, and normal health between." },
    { answer: "Vestibular migraine, benign paroxysmal positional vertigo, vestibular neuritis or labyrinthitis, vestibular schwannoma, and posterior circulation transient ischaemic attack." },
    { answer: "Sudden marked hearing loss, focal neurology, vertigo continuing beyond a day, or progressive one-sided loss without attacks (image for schwannoma)." },
    { answer: "Control attacks with a short course of a vestibular sedative, try to prevent them, support hearing and balance, and keep the person safe." },
    { answer: "Disabling attacks despite this lead to intratympanic or surgical treatment; whether useful hearing remains and whether the other ear is involved decide how destructive this can be." },
  ],
  twist: {
    change: "The same woman's spinning lasts 30 seconds, comes only when she turns over in bed or looks up, and she has no hearing loss, tinnitus or fullness.",
    consequence: "Brief positional vertigo without ear symptoms is benign paroxysmal positional vertigo. It is confirmed with the Dix-Hallpike test and treated with a repositioning manoeuvre, not with betahistine.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hearing and balance symptoms occur together in Ménière disease.",
      prompt: "Which compartment do the cochlea and vestibular organs share?",
      keyPoints: ["Cochlear duct and vestibular organs are one endolymph-filled membranous labyrinth", "Hydrops distends it", "Cochlear distension gives fullness, tinnitus and low-frequency loss", "Membrane leak is thought to disable vestibular hair cells, giving vertigo"],
      model: "The cochlear duct, saccule, utricle and semicircular ducts form one continuous endolymph-filled system. Excess endolymph distends all of it. In the cochlea this causes fullness, tinnitus and low-frequency hearing loss; when the distended membranes leak, potassium-rich endolymph is thought to disable the hair cells and nerve endings, giving an attack of vertigo until the ear recovers.",
      rule: "One shared fluid space, so both senses fail together.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man has recurrent two-hour episodes of spinning with vomiting, preceded by pressure and roaring in the right ear. His right-sided hearing is worse around attacks.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Episodic vertigo lasting hours", "Unilateral tinnitus and aural fullness", "Fluctuating hearing loss", "Well between attacks"],
      model: "Ménière disease: recurrent vertigo of minutes to hours with fluctuating unilateral hearing loss, tinnitus and aural fullness.",
      answerLabel: "Ménière disease",
      rule: "Vertigo for hours plus one noisy, full, deaf ear.",
    },
    q3: {
      kind: "discrimination",
      stem: "Three patients have recurrent vertigo. One has attacks of under a minute on rolling over in bed; one has attacks of several hours with a blocked, roaring ear; one had a single episode lasting four days after a cold.",
      lead: "Which feature best identifies the patient with Ménière disease?",
      options: [
        { text: "Attacks lasting hours with fluctuating hearing loss in one ear", why: "Correct. Duration of minutes to hours with cochlear symptoms defines the syndrome." },
        { text: "Attacks lasting seconds provoked by head position", why: "Benign paroxysmal positional vertigo.", errorType: "discrimination" },
        { text: "A single attack lasting days with normal hearing", why: "Vestibular neuritis.", errorType: "discrimination" },
        { text: "Vomiting during the attack", why: "Common to all acute vestibular disorders.", errorType: "reading" },
        { text: "Nystagmus during the attack", why: "Present in any acute vestibular disturbance.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Classify vertigo by how long it lasts and whether the hearing is involved.",
      rule: "Seconds, hours, days: positional, Ménière, neuritis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old has typical attacks of Ménière disease. Audiometry confirms a left sensorineural loss.",
      lead: "Which investigation is used to exclude an important alternative cause of her unilateral hearing loss and tinnitus?",
      options: [
        { text: "MRI of the internal acoustic meatus", why: "Correct. It excludes vestibular schwannoma." },
        { text: "CT of the head without contrast", why: "Insensitive for small lesions of the cerebellopontine angle.", errorType: "knowledge" },
        { text: "Tympanometry", why: "Assesses the middle ear, which is normal here.", errorType: "application" },
        { text: "Dix-Hallpike test", why: "Diagnoses positional vertigo, not a retrocochlear lesion.", errorType: "discrimination" },
        { text: "Carotid Doppler ultrasound", why: "Not relevant to unilateral cochlear symptoms.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Asymmetric sensorineural hearing loss or unilateral tinnitus should prompt imaging for a vestibular schwannoma.",
      rule: "Asymmetric sensorineural loss: image the nerve.",
    },
    q5: {
      kind: "management",
      stem: "A 52-year-old van driver has been told by ENT that he has Ménière disease after three sudden, unpredictable attacks of vertigo.",
      lead: "What advice about driving is correct?",
      options: [
        { text: "He must stop driving and inform the DVLA", why: "Correct. Sudden disabling dizziness is notifiable, and driving resumes only when symptoms are controlled and the agency permits." },
        { text: "He may drive provided he carries prochlorperazine", why: "Attacks can be sudden and the medicine is sedating.", errorType: "application" },
        { text: "He may drive short distances only", why: "Risk does not depend on distance.", errorType: "application" },
        { text: "No restriction is needed because he is well between attacks", why: "The unpredictability is the hazard.", errorType: "mechanism" },
        { text: "The doctor should inform his employer directly", why: "The duty to notify the licensing agency lies with the driver; disclosure without consent is a last resort.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Liability to sudden, unprovoked, disabling dizziness means the person must not drive and must notify the DVLA.",
      rule: "Sudden unpredictable vertigo: no driving, tell the DVLA.",
      safetyCritical: true,
    },
  },
  levels: {
    "Unknown cause; genetic, autoimmune, allergic and migraine links proposed": { beginner: "The cause is not known" },
    "Endolymphatic hydrops: excess endolymph distends the membranous labyrinth": { beginner: "Too much fluid stretches the inner ear" },
    "Aural fullness and roaring tinnitus before an attack": { beginner: "A blocked feeling and roaring in the ear" },
    "Membrane rupture or leak lets endolymph mix with perilymph": { beginner: "The stretched wall leaks and the fluids mix" },
    "Spontaneous vertigo for 20 minutes to hours, with vomiting": { beginner: "Spinning and sickness for minutes to hours" },
    "Audiometry: fluctuating low-frequency sensorineural hearing loss": { beginner: "A hearing test shows low sounds are lost, on and off" },
    "Repeated attacks cause cumulative hair cell and neuronal loss": { beginner: "Each attack does a little lasting damage" },
    "Permanent hearing loss, chronic imbalance, drop attacks, bilateral disease": { beginner: "Lasting deafness, unsteadiness and sudden falls" },
  },
  enquiry: {
    opening: "Hydrops is in every textbook diagram of Ménière disease, but the relationship between the fluid and the attacks is less secure than the diagram suggests.",
    questions: [
      {
        question: "Does endolymphatic hydrops cause the attacks, or is it a marker of some other process?",
        status: "debated",
        answer: {
          beginner: "People with Ménière disease have too much inner ear fluid, but so do some people who never had an attack. So the extra fluid may be a sign that the inner ear is unwell without being the whole cause.",
          student: "Temporal bone studies find hydrops in people with Ménière disease, but also in some with no history of the symptoms. Hydrops therefore seems necessary to the definition without being sufficient for attacks, and the rupture theory remains an inference.",
          advanced: "Delayed gadolinium-enhanced MRI can now show hydrops in life, and it is seen in asymptomatic contralateral ears and in other inner ear disorders. Competing ideas for the attack include membrane rupture, sudden longitudinal endolymph flow, and vascular or migraine-related mechanisms acting on an ear already compromised by hydrops. The weak evidence for treatments aimed at fluid volume is consistent with hydrops being an epiphenomenon, but does not prove it.",
        },
        discriminate: "Serial inner ear imaging in the same people before, during and after attacks would show whether fluid volume changes precede the vertigo or merely accompany the disease.",
        limits: "Attacks are unpredictable and the labyrinth cannot be sampled, so most evidence comes from post-mortem bones and from imaging between attacks.",
        claims: ["ENT-MEN-010"],
      },
    ],
  },
  sources: [S.cksMeniere, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-MEN-010", text: "Endolymph physiology; endolymphatic hydrops and the membrane rupture theory with their uncertainties; clinical syndrome of episodic vertigo lasting 20 minutes to hours with fluctuating low-frequency sensorineural hearing loss, tinnitus and aural fullness; natural history including burnout of vertigo, permanent hearing loss, drop attacks and bilateral involvement; differential diagnosis by duration of vertigo; hydrops in asymptomatic ears. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-MEN-001", text: "Meniere disease causes episodes of vertigo, fluctuating hearing loss, tinnitus and aural fullness, possibly from endolymphatic hydrops; it is an uncommon cause of vertigo. Definite diagnosis: two or more spontaneous vertigo episodes of 20 minutes to 12 hours, audiometrically documented low-to-medium frequency sensorineural loss in the affected ear, fluctuating aural symptoms, and no better vestibular diagnosis (probable: episodes of 20 minutes to 24 hours with fluctuating aural symptoms). Confirmation needs ENT referral and formal audiology. Advise keeping medicine to hand and considering risks of driving, swimming and machinery. Acute attacks: a short course of prochlorperazine or an antihistamine; admit for intravenous labyrinthine sedatives and fluids if severe. Consider a trial of betahistine to reduce frequency and severity.", source: "nice-cks-menieres-disease", locator: "CKS Meniere's disease: Summary", review: "unreviewed" },
    { id: "ENT-MEN-020", text: "Informing the DVLA; MRI of the internal acoustic meatus and vestibular tests; hearing aids, tinnitus support and vestibular rehabilitation; intratympanic steroid or gentamicin; surgery; reassessment for another diagnosis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
