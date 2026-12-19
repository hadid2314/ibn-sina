import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hearing loss: how sound is conducted and transduced, how conductive, cochlear, sudden and retrocochlear losses
 * arise, how tuning forks and audiometry separate them, and which losses are urgent (sudden sensorineural loss,
 * unilateral loss with neurological signs). Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hearingLoss: TopicPage = {
  slug: "hearing-loss",
  vignette: {
    text:
      "A 44-year-old man woke two days ago with his left ear feeling full and much quieter, and a new high-pitched ringing on that side. He has no pain, discharge or recent cold. Otoscopy is normal on both sides. With a 512 Hz tuning fork, Rinne is positive on both sides and Weber is heard in the right ear.",
    question: "What type of hearing loss is this, and how urgent is it?",
    reveal:
      "Sudden sensorineural hearing loss in the left ear. The canal and drum are normal, Rinne is positive (air conduction better than bone, as expected when the middle ear works) and Weber lateralises to the better (right) ear, which points to a sensorineural loss on the left. It is an otological emergency: refer to ENT the same day for audiometry and consideration of corticosteroid treatment, which is time-sensitive. He will also need MRI of the internal auditory meati to exclude a vestibular schwannoma or other retrocochlear cause.",
  },
  summary: {
    beginner:
      "Hearing can be lost because sound cannot get through the ear canal and middle ear (for example wax or fluid), or because the inner ear or hearing nerve is damaged (for example ageing or loud noise). Most hearing loss comes on slowly. Sudden loss in one ear is an emergency that needs same-day specialist care.",
    student:
      "Conductive loss (outer or middle ear): wax, otitis externa, otitis media with effusion (glue ear), acute otitis media, perforation, cholesteatoma, otosclerosis. Sensorineural loss (cochlea or auditory nerve): age-related (presbyacusis, bilateral, high-frequency), noise-induced, ototoxic drugs (aminoglycosides, platinum chemotherapy, high-dose loop diuretics), Ménière disease, infection (meningitis, congenital cytomegalovirus), sudden sensorineural loss, and vestibular schwannoma (unilateral, with tinnitus). Tuning forks: Rinne negative (bone louder than air) means conductive loss in that ear; Weber goes to the ear with conductive loss or away from the ear with sensorineural loss. Pure tone audiometry confirms the type and degree.",
    advanced:
      "Weber and Rinne are screening tests with limited sensitivity for mild losses, and a dead ear can give a false negative Rinne because bone conduction is heard in the other cochlea. Asymmetric sensorineural loss needs MRI because a small minority have vestibular schwannoma. Untreated hearing loss in midlife is associated with later dementia; whether hearing aids reduce that risk is under study.",
  },
  normal: {
    beginner: "Sound travels down the ear canal, vibrates the eardrum and three tiny bones, then the inner ear turns it into nerve signals.",
    student:
      "The external canal funnels sound to the tympanic membrane; the ossicles (malleus, incus, stapes) amplify and transmit it to the oval window. Fluid waves in the cochlea move the basilar membrane, bending stereocilia of hair cells; inner hair cells release glutamate onto the cochlear nerve (cranial nerve VIII). High frequencies are detected at the base of the cochlea, low at the apex.",
    advanced: "Outer hair cells actively amplify basilar membrane motion; their loss (noise, ageing, ototoxicity) raises thresholds and reduces frequency selectivity, which is why people with sensorineural loss struggle in background noise even with amplification.",
  },
  keyPoints: [
    "Sudden sensorineural loss: same-day ENT referral; treatment is time-sensitive.",
    "Rinne negative in an ear means conductive loss there; Weber goes to the conductive ear or away from the sensorineural ear.",
    "Unilateral or asymmetric sensorineural loss: MRI internal auditory meati for vestibular schwannoma.",
    "Children with glue ear and speech or school difficulties need hearing assessment.",
    "Commonest causes in adults: wax and age-related loss.",
  ],
  mechanism: [
    {
      id: "path",
      kind: "trigger",
      label: "Sound is conducted to the cochlea and transduced by hair cells",
      why: {
        beginner: "Hearing needs a clear ear canal, a working eardrum and middle ear, a healthy inner ear and a working nerve.",
        student: "Canal, tympanic membrane and ossicles conduct sound to the oval window; cochlear hair cells transduce it; cranial nerve VIII carries it to the brainstem.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "conductive",
      kind: "process",
      label: "Wax, fluid, perforation or fixed ossicles block conduction",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Wax, fluid behind the eardrum, a hole in the drum or stiff ear bones stop sound getting through.",
        student: "Impacted wax, otitis externa, otitis media with effusion, perforation, cholesteatoma and otosclerosis (stapes fixation) attenuate sound reaching the cochlea; the cochlea itself is normal.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "cochlear",
      kind: "process",
      label: "Hair cells lost through ageing, noise or ototoxic drugs",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Getting older, loud noise and some medicines damage the tiny hair cells in the inner ear.",
        student: "Presbyacusis and noise damage begin at the high-frequency base; aminoglycosides, platinum drugs and high-dose loop diuretics are ototoxic; Ménière disease causes fluctuating low-frequency loss.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "sudden",
      kind: "process",
      label: "Sudden cochlear failure (often unexplained, possibly vascular or viral)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Sometimes one inner ear stops working over hours or days, often without a clear reason.",
        student: "Sudden sensorineural hearing loss is usually idiopathic; viral, vascular and immune mechanisms are proposed. A minority have an identifiable cause, including vestibular schwannoma.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "retro",
      kind: "process",
      label: "A tumour or lesion compresses the cochlear nerve (retrocochlear)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Rarely a slow-growing, non-cancerous lump presses on the hearing nerve.",
        student: "Vestibular schwannoma in the internal auditory meatus or cerebellopontine angle causes progressive unilateral loss with tinnitus and imbalance; large tumours affect cranial nerves V and VII.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "fork",
      kind: "sign",
      label: "Rinne and Weber separate conductive from sensorineural loss",
      from: [
        { id: "conductive", verb: "is shown by", type: "reveals" },
        { id: "cochlear", verb: "is shown by", type: "reveals" },
      ],
      predict: "In a left conductive loss, which ear will hear the Weber tuning fork louder, and why?",
      why: {
        beginner: "A tuning fork placed beside the ear and on the head shows whether the problem is in the middle ear or the inner ear.",
        student: "Conductive: Rinne negative (bone louder than air) on the affected side, Weber to the affected side (masking of room noise). Sensorineural: Rinne positive, Weber to the better ear.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "onesided",
      kind: "symptom",
      label: "Sudden or progressive one-sided loss with tinnitus or fullness",
      from: [
        { id: "sudden", verb: "is felt as", type: "causes" },
        { id: "retro", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Hearing drops in one ear, often with ringing or a blocked feeling.",
        student: "Sudden loss over up to three days, often noticed on waking, with tinnitus, aural fullness and sometimes vertigo; or gradual asymmetric loss in schwannoma.",
      },
      claims: ["ENP-HRL-010"],
    },
    {
      id: "audio",
      kind: "lab",
      label: "Audiogram shows an air-bone gap or a sensorineural pattern; MRI shows a schwannoma",
      from: [
        { id: "conductive", verb: "is measured by", type: "reveals" },
        { id: "retro", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A hearing test measures how much and what kind of loss; a scan looks for a lump on the nerve.",
        student: "Pure tone audiometry: an air-bone gap means conductive loss; equal air and bone thresholds raised means sensorineural. Tympanometry shows flat traces in middle ear effusion. MRI of the internal auditory meati detects schwannoma.",
      },
      claims: ["ENP-HRL-020"],
    },
    {
      id: "impact",
      kind: "complication",
      label: "Permanent loss, speech delay in children, isolation and low mood",
      from: [
        { id: "sudden", verb: "if untreated may become", type: "risk" },
        { id: "conductive", verb: "in children can cause", type: "risk" },
      ],
      why: "Sudden sensorineural loss may not recover; persistent glue ear in young children can delay speech and affect learning and behaviour; untreated adult hearing loss is associated with isolation, depression and cognitive decline.",
      claims: ["ENP-HRL-010"],
    },
  ],
  mindMap: [
    { label: "Conductive", items: ["Ear wax", "Otitis externa", "Otitis media with effusion", "Acute otitis media", "Perforation", "Cholesteatoma", "Otosclerosis"] },
    { label: "Sensorineural", items: ["Age-related (presbyacusis)", "Noise-induced", "Ototoxic drugs", "Ménière disease", "Meningitis", "Congenital (genetic, cytomegalovirus)"] },
    { label: "Sudden or one-sided", items: ["Sudden sensorineural hearing loss", "Vestibular schwannoma", "Head injury", "Stroke (rare)"] },
    { label: "Red flags", items: ["Sudden loss within the past month", "Unilateral loss with neurological signs", "Facial weakness", "Loss after head injury", "Child with speech delay", "Painful discharging ear with loss in diabetes"] },
    { label: "Key tests", items: ["Otoscopy", "Rinne and Weber", "Pure tone audiometry", "Tympanometry", "MRI internal auditory meati", "Newborn hearing screen"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual bilateral difficulty following speech, especially in noise", node: "cochlear" },
      { text: "Muffled hearing after a cold, or with blocked ears", node: "conductive", presents: ["painful-ear", "ear-and-nasal-discharge"] },
      { text: "Sudden loss in one ear, with ringing or fullness", node: "onesided", presents: ["tinnitus"] },
      { text: "Progressive one-sided loss with tinnitus and unsteadiness", node: "retro", presents: ["unsteadiness", "vertigo"] },
      { text: "Child not responding, speech delay, poor school progress", node: "impact", presents: ["speech-and-language-problems"] },
      { text: "Recent aminoglycoside, cisplatin or high-dose loop diuretic", node: "cochlear" },
    ],
    signs: [
      { text: "Wax, discharge, perforation, retracted or dull drum with fluid level", node: "conductive" },
      { text: "Rinne negative and Weber to the same side: conductive loss", node: "fork" },
      { text: "Rinne positive and Weber to the opposite side: sensorineural loss", node: "fork" },
      { text: "Reduced corneal reflex or facial weakness on the side of the loss", node: "retro", presents: ["facial-weakness"] },
    ],
    labs: [
      { text: "Air-bone gap on pure tone audiometry; flat tympanogram", node: "audio", claims: ["ENP-HRL-020"] },
      { text: "Asymmetric sensorineural thresholds; schwannoma on MRI", node: "audio", claims: ["ENP-HRL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Otoscopy and tuning fork tests (Rinne and Weber with a 512 Hz fork); cranial nerve examination",
        shows: {
          beginner: "Looks in the ear and uses a tuning fork to tell middle ear from inner ear problems.",
          student: "Wax, perforation, effusion; conductive versus sensorineural pattern; facial nerve, corneal reflex and cerebellar signs.",
        },
        node: "fork",
        claims: ["ENP-HRL-001"],
      },
      { test: "Pure tone audiometry and tympanometry", shows: "Type, degree and frequency pattern of loss; middle ear pressure and compliance.", node: "audio", claims: ["ENP-HRL-020"] },
    ],
    confirmatory: [
      { test: "Same-day ENT assessment with audiometry for sudden sensorineural loss", shows: "Confirms sudden sensorineural loss and its severity.", node: "onesided", claims: ["ENP-HRL-020"] },
    ],
    definitive: [
      { test: "MRI of the internal auditory meati for unilateral or asymmetric sensorineural loss or unilateral tinnitus", shows: "Vestibular schwannoma or other retrocochlear lesion.", node: "audio", claims: ["ENP-HRL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden loss within the past 30 days not explained by an outer or middle ear cause, unilateral loss with focal neurology, loss after head or neck injury, or a possibly serious infective cause: immediate ENT or emergency referral; sudden loss more than 30 days ago or rapidly progressive: urgent ENT referral", claims: ["ENP-HRL-001"] },
      { action: "Sudden loss with other neurological deficits: assess as possible stroke", claims: ["ENP-HRL-020"] },
    ],
    firstLine: [
      { action: "Impacted wax: softening drops, then irrigation or microsuction if it persists", claims: ["ENP-HRL-001", "ENP-HRL-020"] },
      { action: "Children with otitis media with effusion: a period of active observation and repeat hearing test; hearing aids or grommets if persistent with hearing or developmental impact", claims: ["ENP-HRL-020"] },
      { action: "Gradual age-related loss: refer for audiology assessment and hearing aids; advise on communication tactics", claims: ["ENP-HRL-001"] },
    ],
    definitive: [
      { action: "Sudden sensorineural loss: ENT consideration of oral or intratympanic corticosteroid, with MRI", claims: ["ENP-HRL-020"] },
      { action: "Severe to profound loss not helped by aids: cochlear implant assessment; otosclerosis: hearing aid or stapes surgery; cholesteatoma: surgery", claims: ["ENP-HRL-020"] },
    ],
    escalation: [
      { action: "Asymmetric loss or schwannoma: ENT and skull base team for monitoring, radiotherapy or surgery. Stop or review ototoxic drugs with the prescriber. Children: paediatric audiology", claims: ["ENP-HRL-001", "ENP-HRL-020"] },
    ],
  },
  reasoning: [
    { answer: "Canal, drum and ossicles conduct sound to the cochlea; hair cells transduce it; the cochlear nerve carries it to the brainstem." },
    { answer: "Conduction is blocked (wax, fluid, perforation, otosclerosis), hair cells are lost (ageing, noise, drugs), the cochlea fails suddenly, or the nerve is compressed." },
    { answer: "Reduced hearing, tinnitus, imbalance, speech and learning delay in children, isolation and low mood in adults." },
    { answer: "Speed of onset, one or both ears, tinnitus, vertigo, discharge, noise or drug exposure, and the tuning fork pattern." },
    { answer: "Common: wax, glue ear in children, age-related loss, noise-induced loss. Dangerous or urgent: sudden sensorineural loss, vestibular schwannoma, cholesteatoma, meningitis, stroke, temporal bone fracture." },
    { answer: "Sudden loss within the past month, unilateral loss with neurological signs, facial weakness, loss after head injury, a child with speech delay." },
    { answer: "Separate conductive from sensorineural, refer recent sudden loss immediately, remove wax, and support with aids or surgery as needed." },
    { answer: "Audiometry decides type and degree; asymmetry adds MRI; sudden onset adds urgent steroid treatment; profound loss adds implant assessment." },
  ],
  twist: {
    change: "The same man's audiogram shows a left sensorineural loss, and over the next months he develops unsteadiness and numbness of the left side of his face.",
    consequence: "A vestibular schwannoma large enough to affect the trigeminal nerve is now likely. MRI of the internal auditory meati and referral to the skull base team are needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why, in a right-sided conductive hearing loss, the Weber tuning fork sounds louder in the right ear.",
      prompt: "What does the blocked ear no longer hear?",
      keyPoints: ["Weber is bone conducted to both cochleas", "Conductive block reduces room noise reaching the affected cochlea", "Less masking on the affected side", "Bone-conducted sound also escapes less from the blocked ear", "Sound perceived louder on the conductive side"],
      model: "The fork on the forehead vibrates both cochleas equally by bone conduction. In the blocked right ear, ambient noise is reduced, so it masks the fork less, and sound energy escapes less through the blocked canal. The right ear therefore perceives the fork as louder.",
      rule: "Weber goes to the blocked ear, away from the dead one.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old woman noticed on waking yesterday that she cannot hear on the right. Otoscopy is normal; Weber lateralises to the left and Rinne is positive bilaterally.",
      prompt: "What is the diagnosis and the urgency?",
      keyPoints: ["Sudden onset", "Normal otoscopy", "Weber away from the affected ear", "Rinne positive", "Sudden sensorineural hearing loss: same-day ENT"],
      model: "Right sudden sensorineural hearing loss. Refer for same-day ENT assessment with audiometry; time-sensitive corticosteroid treatment may be offered, and MRI is needed to exclude a retrocochlear cause.",
      answerLabel: "Sudden sensorineural hearing loss",
      rule: "Sudden, normal drum, Weber away: emergency.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 31-year-old woman has gradually worsening hearing in both ears over several years, worse during pregnancy. Her mother had the same. Otoscopy is normal; Rinne is negative on both sides.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Otosclerosis", why: "Correct. Young adult, family history, worse in pregnancy, normal drums with conductive loss." },
        { text: "Presbyacusis", why: "Sensorineural (Rinne positive) and in older people.", errorType: "reading" },
        { text: "Otitis media with effusion", why: "Would usually show a dull or retracted drum.", errorType: "discrimination" },
        { text: "Vestibular schwannoma", why: "Unilateral and sensorineural.", errorType: "discrimination" },
        { text: "Noise-induced loss", why: "Sensorineural, with a noise history.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bilateral conductive loss behind normal drums in a young adult with a family history and worsening in pregnancy suggests otosclerosis fixing the stapes.",
      rule: "Normal drum, conductive loss, young: otosclerosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man has a year of worsening hearing and ringing in his left ear only. Audiometry shows an asymmetric sensorineural loss worse on the left.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "MRI of the internal auditory meati", why: "Correct. Excludes vestibular schwannoma in asymmetric sensorineural loss." },
        { text: "CT sinuses", why: "Not relevant to sensorineural loss.", errorType: "knowledge" },
        { text: "Tympanometry alone", why: "Assesses the middle ear, which is not the problem.", errorType: "application" },
        { text: "Hearing aid fitting without further tests", why: "Misses a retrocochlear lesion.", errorType: "sequencing" },
        { text: "Repeat audiometry in five years", why: "Delays diagnosis of a possible tumour.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Unilateral or asymmetric sensorineural loss or tinnitus needs MRI to look for vestibular schwannoma.",
      rule: "One-sided nerve loss: MRI the meati.",
    },
    q5: {
      kind: "management",
      stem: "A 76-year-old man has gradual loss of hearing in both ears. Otoscopy shows both canals completely blocked with hard wax.",
      lead: "What is the most appropriate first management?",
      options: [
        { text: "Softening ear drops, then irrigation or microsuction if needed", why: "Correct. Treats the conductive cause first; then reassess hearing." },
        { text: "Immediate hearing aid fitting", why: "Aids cannot be fitted or assessed over impacted wax.", errorType: "sequencing" },
        { text: "Urgent MRI", why: "No asymmetry or red flags; the cause is visible.", errorType: "threshold" },
        { text: "Oral corticosteroids", why: "For sudden sensorineural loss, not wax.", errorType: "discrimination" },
        { text: "Cotton bud cleaning at home", why: "Pushes wax deeper and risks injury.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Remove wax first, then reassess; residual loss in an older person is likely age-related and needs audiology.",
      rule: "See wax, clear wax, then test again.",
    },
  },
  levels: {
    "Sound is conducted to the cochlea and transduced by hair cells": { beginner: "Sound travels to the inner ear" },
    "Wax, fluid, perforation or fixed ossicles block conduction": { beginner: "Something blocks the sound" },
    "Hair cells lost through ageing, noise or ototoxic drugs": { beginner: "Inner ear hair cells are damaged" },
    "Sudden cochlear failure (often unexplained, possibly vascular or viral)": { beginner: "The inner ear stops suddenly" },
    "A tumour or lesion compresses the cochlear nerve (retrocochlear)": { beginner: "A lump presses on the hearing nerve" },
    "Rinne and Weber separate conductive from sensorineural loss": { beginner: "Tuning fork tests" },
    "Sudden or progressive one-sided loss with tinnitus or fullness": { beginner: "One ear goes quiet and rings" },
    "Audiogram shows an air-bone gap or a sensorineural pattern; MRI shows a schwannoma": { beginner: "Hearing test and scan" },
    "Permanent loss, speech delay in children, isolation and low mood": { beginner: "Lasting loss and its effects" },
  },
  enquiry: {
    opening: "Hearing loss in midlife is one of the most commonly cited modifiable risk factors for dementia.",
    questions: [
      {
        question: "Does treating hearing loss with hearing aids reduce the risk of dementia?",
        status: "emerging",
        answer: {
          beginner: "People with untreated hearing loss are more likely to develop dementia later; researchers are testing whether hearing aids lower that risk.",
          student: "Observational studies link hearing loss with cognitive decline, possibly through reduced brain stimulation, social isolation or greater listening effort. Trials of hearing intervention have reported mixed results, with possible benefit in higher-risk groups.",
          advanced: "Shared causes (vascular disease, ageing of neural tissue) could explain the association without a causal link; randomised evidence is limited and outcomes take years to appear.",
        },
        discriminate: "In a randomised trial, does hearing aid provision slow cognitive decline compared with health education, and does benefit depend on baseline risk?",
        limits: "Hearing aid use is hard to blind and adherence varies; cognitive tests themselves depend on hearing.",
        claims: ["ENP-HRL-010"],
      },
    ],
  },
  sources: [S.cksHearingLoss, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-HRL-010", text: "Physiology of sound conduction and cochlear transduction; causes of conductive loss (wax, otitis externa, otitis media with effusion, perforation, cholesteatoma, otosclerosis) and sensorineural loss (presbyacusis, noise, ototoxic drugs, Ménière disease, infection, sudden sensorineural loss, vestibular schwannoma); Rinne and Weber interpretation; complications including permanent loss, speech delay, isolation and the association with dementia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-HRL-001", text: "Adult hearing loss is conductive or sensorineural; sudden means developing within 72 hours; ageing and noise are the commonest causes; complications include isolation, depression, dementia and falls. Assess history (ototoxic drugs, family history), otoscopy, cranial nerves, cerebellar signs and the head and neck, with tuning fork tests. Immediate ENT or emergency referral: sudden loss within the past 30 days not explained by outer or middle ear causes, unilateral loss with focal neurology, loss with head or neck injury, or a possibly serious infection. Urgent ENT: sudden loss over 30 days ago or rapidly progressive. Suspected cancer pathway for a possible head or neck malignancy. Routine ENT: unilateral or asymmetric gradual loss, fluctuating loss without URTI, hyperacusis, troublesome or pulsatile tinnitus, recurrent vertigo, or loss not due to age. Routine audiology for other sensorineural loss. Manage wax and infection in primary care.", source: "nice-cks-hearing-loss-in-adults", locator: "Summary", review: "unreviewed" },
    { id: "ENP-HRL-020", text: "Audiometry and tympanometry findings; MRI internal auditory meati; steroids for sudden sensorineural loss; stroke assessment; wax removal methods; otitis media with effusion in children; cochlear implants, stapes surgery and cholesteatoma surgery; schwannoma management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
