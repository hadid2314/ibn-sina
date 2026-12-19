import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Squint (strabismus): how binocular alignment develops and is maintained, how refractive error, poor vision in one
 * eye, failure of fusion and cranial nerve palsy each produce a squint, and why a childhood squint matters (amblyopia,
 * and occasionally a serious underlying cause such as retinoblastoma or raised intracranial pressure). Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const squint: TopicPage = {
  slug: "squint",
  vignette: {
    text:
      "A 3-year-old boy is brought to the GP because his parents have noticed his right eye turning in over the last 2 months, mostly when he looks at picture books. He is otherwise well, with no headaches or vomiting, and is developing normally. His father wore glasses from childhood. The corneal light reflection is central on the left and displaced outwards on the right. When the left eye is covered, the right eye moves outwards to take up fixation. Red reflexes are present and equal.",
    question: "What is causing his squint, and what should happen?",
    reveal:
      "A convergent squint (esotropia), most likely accommodative: an uncorrected long-sighted (hypermetropic) child must focus hard to see near objects, and focusing is linked to convergence, so the eyes over-converge and one turns in. The brain suppresses the image from the turned eye, which risks amblyopia. Refer to the orthoptic and paediatric ophthalmology service for cycloplegic refraction and fundoscopy; glasses often straighten the eyes, and patching treats any amblyopia. Equal red reflexes are reassuring, but the fundus must still be examined.",
  },
  summary: {
    beginner:
      "A squint is when the eyes do not point in the same direction. In children it is common and usually caused by long sight or by the eyes not learning to work together. It matters because the brain can start ignoring the turned eye, so that eye never learns to see well. Occasionally a squint is the first sign of an eye disease or a problem in the brain.",
    student:
      "Strabismus can be convergent (esotropia), divergent (exotropia) or vertical, constant or intermittent, and concomitant (same angle in all directions, usually childhood) or incomitant (varies with gaze, suggesting a nerve or muscle problem). Childhood causes include refractive error (hypermetropia driving accommodative esotropia), infantile esotropia, intermittent exotropia, poor vision in one eye (cataract, retinoblastoma, optic nerve disease) and cranial nerve palsy (sixth nerve palsy from raised intracranial pressure). Assess with the corneal light reflex, cover test, eye movements, visual acuity and red reflex; refer constant squints, any squint after the first few months, and any with an abnormal red reflex. Pseudosquint from broad epicanthic folds has symmetrical light reflexes.",
    advanced:
      "Children suppress the image from the deviated eye rather than seeing double, so they rarely complain; the cost is amblyopia, a cortical deficit. Adults with a new squint usually have diplopia because suppression is no longer possible, which is why a new adult squint is investigated as a neurological or orbital problem.",
  },
  normal: {
    beginner: "In the first months of life a baby's eyes learn to point together so the brain can join the two pictures into one.",
    student:
      "Binocular single vision develops over early infancy and needs clear images from both eyes, intact extraocular muscles and nerves, and a cortical drive to fuse the images. Accommodation (focusing) and convergence are linked: focusing on a near object also turns the eyes inwards.",
    advanced: "Newborns often show brief, variable misalignment while fusion develops; a constant or persistent deviation beyond the first few months is not part of normal development.",
  },
  keyPoints: [
    "Use the corneal light reflex and cover test: asymmetric reflexes and a refixation movement confirm a true squint.",
    "Check the red reflex in every child with a squint: retinoblastoma and cataract can present this way.",
    "Sudden squint with headache, vomiting or other neurological signs: suspect a sixth nerve palsy from raised intracranial pressure.",
    "Amblyopia is treated with glasses first, then patching or atropine drops; earlier treatment works better.",
    "Broad epicanthic folds can mimic a squint (pseudosquint) but light reflexes are symmetrical.",
  ],
  mechanism: [
    {
      id: "align",
      kind: "trigger",
      label: "Clear images, healthy muscles and fusion keep the eyes aligned",
      why: {
        beginner: "Both eyes need to see clearly, the eye muscles need to work, and the brain needs to want to join the two pictures.",
        student: "A squint results when any of these fails during development or later: a refractive drive to over-converge, loss of the fusion drive, poor vision in one eye, or a weak nerve or muscle.",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "refr",
      kind: "process",
      label: "Long sight drives over-convergence (accommodative esotropia)",
      from: [{ id: "align", verb: "fails when", type: "causes" }],
      predict: "Why do glasses for long sight often straighten an accommodative squint?",
      why: {
        beginner: "A long-sighted child has to focus hard to see near things, and focusing also pulls the eyes inwards.",
        student: "Uncorrected hypermetropia demands extra accommodation; the linked convergence overwhelms fusion and one eye turns in, typically from about 2 to 3 years and worse for near. Correcting the refractive error removes the drive. Unequal refraction (anisometropia) also causes amblyopia.",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "fusion",
      kind: "process",
      label: "Fusion fails to develop or control the deviation (infantile and intermittent squint)",
      from: [{ id: "align", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Sometimes the brain's ability to keep the eyes together does not develop fully or slips at times.",
        student: "Infantile esotropia appears in the first months with a large constant angle. Intermittent exotropia drifts outwards when tired, daydreaming or in bright light. Squints are commoner in prematurity, cerebral palsy, Down syndrome and with a family history.",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "sensory",
      kind: "process",
      label: "Poor vision in one eye removes the drive to align (sensory squint)",
      from: [{ id: "align", verb: "fails when", type: "causes" }],
      why: {
        beginner: "If one eye cannot see well, the brain stops trying to keep it straight and it wanders.",
        student: "Cataract, retinoblastoma, optic nerve hypoplasia, retinal scarring or high refractive error in one eye deprive fusion of a usable image, so the eye drifts (often outwards in older children).",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "paral",
      kind: "process",
      label: "A nerve or muscle weakness turns the eye (paralytic squint)",
      from: [{ id: "align", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A weak nerve or muscle lets the eye drift, and the squint is worse when looking in one direction.",
        student: "Sixth nerve palsy (raised intracranial pressure, tumour, post-viral), third and fourth nerve palsy, and restrictive orbital disease give an incomitant squint that varies with gaze; older children and adults report diplopia and may adopt a head turn.",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "cover",
      kind: "sign",
      label: "Asymmetric light reflex and refixation on the cover test",
      from: [
        { id: "refr", verb: "shows as", type: "causes" },
        { id: "fusion", verb: "shows as", type: "causes" },
        { id: "sensory", verb: "shows as", type: "causes" },
        { id: "paral", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "A light shone at the eyes reflects off-centre on the turned eye, and covering the straight eye makes the turned eye move to look.",
        student: "Corneal reflex displaced outwards means esotropia and inwards means exotropia. Covering the fixing eye forces the deviated eye to move to take up fixation (manifest squint); the cover-uncover test shows latent squints. Eye movements in all directions separate concomitant from incomitant squint.",
      },
      claims: ["EYP-SQU-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Cycloplegic refraction, red reflex and fundoscopy find the cause",
      from: [
        { id: "refr", verb: "is measured by", type: "reveals" },
        { id: "sensory", verb: "is found by", type: "reveals" },
      ],
      why: {
        beginner: "Eye drops relax focusing so the true glasses strength can be measured, and the back of the eye is checked.",
        student: "Cycloplegic refraction reveals hypermetropia hidden by accommodation. Red reflex and dilated fundoscopy look for cataract, retinoblastoma and optic nerve disease. Orthoptic assessment measures the angle and acuity in each eye.",
      },
      claims: ["EYP-SQU-020"],
    },
    {
      id: "amb",
      kind: "complication",
      label: "The brain suppresses the turned eye: amblyopia",
      from: [{ id: "cover", verb: "if untreated, leads to", type: "risk" }],
      why: "To avoid double vision, the developing brain ignores the image from the deviated eye; the visual pathway from that eye fails to mature, causing reduced acuity that becomes harder to reverse with age.",
      claims: ["EYP-SQU-010"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "A serious underlying cause is missed (retinoblastoma, raised intracranial pressure)",
      from: [
        { id: "sensory", verb: "may hide", type: "risk" },
        { id: "paral", verb: "may hide", type: "risk" },
      ],
      why: "A squint may be the first sign of retinoblastoma, congenital cataract, an intracranial tumour or hydrocephalus; missing these risks sight and life.",
      claims: ["EYP-SQU-010"],
    },
  ],
  mindMap: [
    { label: "Refractive", items: ["Accommodative esotropia (hypermetropia)", "Anisometropia"] },
    { label: "Developmental", items: ["Infantile esotropia", "Intermittent exotropia", "Associated with prematurity, cerebral palsy, Down syndrome"] },
    { label: "Sensory (poor vision)", items: ["Congenital cataract", "Retinoblastoma", "Optic nerve hypoplasia", "Retinal scarring"] },
    { label: "Paralytic and restrictive", items: ["Sixth nerve palsy (raised intracranial pressure)", "Third or fourth nerve palsy", "Thyroid eye disease (adults)", "Orbital fracture"] },
    { label: "Mimics", items: ["Pseudosquint from broad epicanthic folds"] },
    { label: "Red flags", items: ["Abnormal red reflex", "Sudden onset", "Headache, vomiting or neurological signs", "Incomitant squint or head turn", "Reduced vision", "Adult with diplopia"] },
    { label: "Key tests", items: ["Corneal light reflex", "Cover and cover-uncover test", "Eye movements", "Visual acuity per eye", "Red reflex", "Cycloplegic refraction", "Fundoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Parent notices an eye turning in, especially when looking at close objects", node: "refr" },
      { text: "Eye drifts out when tired or in bright sunlight, with one eye closed", node: "fusion" },
      { text: "Squint with a white pupil in photographs", node: "sensory", presents: ["loss-of-red-reflex"] },
      { text: "Sudden squint with headache, morning vomiting or unsteadiness", node: "paral", presents: ["headache", "vomiting", "unsteadiness"] },
      { text: "Adult with a new squint and double vision", node: "paral", presents: ["diplopia"] },
    ],
    signs: [
      { text: "Corneal light reflex off-centre in one eye", node: "cover" },
      { text: "Refixation movement of the deviated eye on covering the other", node: "cover" },
      { text: "Squint angle varying with gaze, or a head turn", node: "paral" },
      { text: "Reduced acuity in one eye", node: "amb" },
      { text: "Abnormal red reflex or papilloedema", node: "danger" },
    ],
    labs: [
      { text: "Significant hypermetropia on cycloplegic refraction", node: "tests", claims: ["EYP-SQU-020"] },
      { text: "Cataract, retinal mass or optic nerve abnormality on fundoscopy", node: "tests", claims: ["EYP-SQU-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Corneal light reflex, cover test, eye movements, visual acuity appropriate to age and red reflex",
        shows: {
          beginner: "Confirms a true squint and checks each eye can see and has a normal red glow.",
          student: "Asymmetric reflex and a refixation movement confirm a manifest squint; incomitance suggests a palsy; an abnormal red reflex or reduced acuity changes urgency.",
        },
        node: "cover",
        claims: ["EYP-SQU-001", "EYP-SQU-020"],
      },
      { test: "Neurological examination and fundoscopy for papilloedema when the squint is sudden or incomitant", shows: "Raised intracranial pressure or other neurological cause.", node: "paral", claims: ["EYP-SQU-020"] },
    ],
    confirmatory: [
      { test: "Orthoptic assessment and cycloplegic refraction", shows: "Type and angle of squint, acuity in each eye, hidden hypermetropia or anisometropia.", node: "tests", claims: ["EYP-SQU-020"] },
    ],
    definitive: [
      { test: "Dilated fundoscopy by ophthalmology; urgent MRI brain for sudden paralytic squint or neurological signs", shows: "Retinoblastoma, cataract, optic nerve disease; intracranial tumour or hydrocephalus.", node: "danger", claims: ["EYP-SQU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden squint with headache, vomiting, papilloedema or other neurological signs: same-day paediatric assessment and urgent brain imaging", claims: ["EYP-SQU-001", "EYP-SQU-020"] },
      { action: "Squint with an abnormal red reflex: urgent paediatric ophthalmology referral", claims: ["EYP-SQU-001", "EYP-SQU-020"] },
    ],
    firstLine: [
      { action: "Constant squint, or any squint persisting beyond the first few months of life: refer to orthoptics and paediatric ophthalmology", claims: ["EYP-SQU-001", "EYP-SQU-020"] },
      { action: "Correct refractive error with glasses, worn full time; this alone may straighten an accommodative squint", claims: ["EYP-SQU-001"] },
    ],
    definitive: [
      { action: "Amblyopia: occlusion of the better eye with a patch or atropine penalisation, monitored by orthoptists, most effective in early childhood", claims: ["EYP-SQU-001", "EYP-SQU-020"] },
      { action: "Strabismus surgery for a squint that persists after optical correction, for function or appearance; botulinum toxin in selected cases", claims: ["EYP-SQU-001"] },
    ],
    escalation: [
      { action: "Adult new squint with diplopia: assess as for diplopia (cranial nerve, myasthenia, thyroid and orbital causes); refer to ophthalmology or neurology accordingly", claims: ["EYP-SQU-020"] },
    ],
  },
  reasoning: [
    { answer: "Clear images from both eyes, healthy extraocular nerves and muscles, and a cortical fusion drive keep the eyes aligned; accommodation and convergence are linked." },
    { answer: "Hypermetropia drives over-convergence, fusion fails to develop, poor vision in one eye removes the drive to align, or a nerve or muscle is weak." },
    { answer: "Children suppress the deviated eye and develop amblyopia; adults see double; some squints signal serious eye or brain disease." },
    { answer: "Age of onset, constant or intermittent, near or distance, family history, prematurity, headaches and vomiting, photographs, and vision." },
    { answer: "Common: accommodative esotropia, infantile esotropia, intermittent exotropia, pseudosquint. Dangerous: retinoblastoma, congenital cataract, sixth nerve palsy from raised intracranial pressure, other cranial nerve palsy." },
    { answer: "Abnormal red reflex, sudden onset, headache, vomiting or neurological signs, incomitant squint or head turn, reduced vision." },
    { answer: "Confirm the squint, check red reflex and vision, refer for orthoptic assessment and cycloplegic refraction, correct refraction, treat amblyopia, and operate if needed." },
    { answer: "Red reflex, onset, comitance and neurological signs decide urgency; refraction decides whether glasses alone will work." },
  ],
  twist: {
    change: "Instead, a 6-year-old girl develops a squint over 1 week: her left eye will not turn out. She has had morning headaches and vomiting for 3 weeks and has become unsteady.",
    consequence: "A left sixth nerve palsy as a false localising sign of raised intracranial pressure, likely from a posterior fossa tumour. Same-day paediatric assessment, fundoscopy for papilloedema and urgent brain imaging, with neurosurgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how uncorrected long sight in a young child can cause one eye to turn in.",
      prompt: "What links focusing and convergence?",
      keyPoints: ["Hypermetropia needs extra accommodation", "Accommodation is linked to convergence", "Excess convergence overwhelms fusion", "One eye turns in", "Glasses remove the extra accommodation"],
      model: "A long-sighted child must accommodate even for distance and more for near. Accommodation is neurologically linked to convergence, so the extra focusing effort drives the eyes inwards. If fusion cannot hold them, one eye turns in. Glasses correct the hypermetropia, reducing accommodation and with it the excess convergence.",
      rule: "Long sight plus near work: the eye turns in.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-year-old has a right eye that has started to turn outwards. In flash photographs the right pupil looks white.",
      prompt: "What must be excluded?",
      keyPoints: ["Young child", "New squint", "White pupil", "Poor vision in that eye", "Retinoblastoma"],
      model: "Retinoblastoma (or another cause of poor vision such as cataract). Urgent paediatric ophthalmology referral with examination of the fundus.",
      answerLabel: "Retinoblastoma",
      rule: "Squint plus white pupil: urgent eye referral.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 9-month-old has broad, flat nasal bridge skin folds and her parents think her eyes turn in. The corneal light reflexes are central and symmetrical, and there is no movement on cover test.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Pseudosquint from epicanthic folds", why: "Correct. Symmetrical reflexes and a normal cover test exclude a true squint." },
        { text: "Infantile esotropia", why: "Would show an asymmetric reflex and refixation on cover test.", errorType: "reading" },
        { text: "Accommodative esotropia", why: "Usually starts later and shows a true deviation.", errorType: "discrimination" },
        { text: "Sixth nerve palsy", why: "Would cause failure of abduction and a true deviation.", errorType: "discrimination" },
        { text: "Retinoblastoma", why: "No squint or reflex abnormality is present.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Skin folds hide the white of the eye on the nasal side, creating an illusion of a squint; the reflex and cover test settle it. Re-check if parents remain concerned.",
      rule: "Symmetrical reflexes, still eyes on cover: pseudosquint.",
    },
    q4: {
      kind: "investigation",
      stem: "A 4-year-old has a convergent squint that is worse for near. The red reflexes are normal.",
      lead: "Which assessment will most directly show the cause?",
      options: [
        { text: "Cycloplegic refraction", why: "Correct. Relaxing accommodation reveals the hypermetropia driving an accommodative squint." },
        { text: "MRI brain", why: "Not first-line for a concomitant childhood squint without red flags.", errorType: "application" },
        { text: "Acetylcholine receptor antibodies", why: "Myasthenia is not suspected.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Thyroid eye disease is an adult cause of restrictive squint.", errorType: "knowledge" },
        { text: "Refraction without cycloplegic drops", why: "Children can accommodate through the test and hide their long sight.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Cycloplegic drops paralyse accommodation so the true refractive error can be measured and prescribed.",
      rule: "Childhood squint: refract under cycloplegia.",
    },
    q5: {
      kind: "management",
      stem: "A 5-year-old wears glasses for long sight. His eyes are now straight in them, but acuity is 6/6 in the left eye and 6/24 in the right.",
      lead: "What is the next step?",
      options: [
        { text: "Patch the left (better) eye for set periods, monitored by orthoptics", why: "Correct. Occlusion of the good eye forces use of the amblyopic eye." },
        { text: "Patch the right eye", why: "Patching the weak eye worsens amblyopia.", errorType: "mechanism" },
        { text: "Stop the glasses", why: "Glasses remain essential.", errorType: "knowledge" },
        { text: "Strabismus surgery now", why: "Eyes are straight; surgery does not treat amblyopia.", errorType: "application" },
        { text: "Wait until age 12 and reassess", why: "Amblyopia responds best in early childhood.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "After refractive correction, residual amblyopia is treated by penalising the better eye with a patch or atropine drops.",
      rule: "Amblyopia: glasses first, then cover the good eye.",
    },
  },
  levels: {
    "Clear images, healthy muscles and fusion keep the eyes aligned": { beginner: "Eyes learn to point together" },
    "Long sight drives over-convergence (accommodative esotropia)": { beginner: "Long sight turns the eye in" },
    "Fusion fails to develop or control the deviation (infantile and intermittent squint)": { beginner: "Eyes don't learn to team up" },
    "Poor vision in one eye removes the drive to align (sensory squint)": { beginner: "A poorly seeing eye wanders" },
    "A nerve or muscle weakness turns the eye (paralytic squint)": { beginner: "A weak nerve or muscle" },
    "Asymmetric light reflex and refixation on the cover test": { beginner: "Simple tests show the squint" },
    "Cycloplegic refraction, red reflex and fundoscopy find the cause": { beginner: "Eye drops and a look inside" },
    "The brain suppresses the turned eye: amblyopia": { beginner: "The brain ignores the turned eye" },
    "A serious underlying cause is missed (retinoblastoma, raised intracranial pressure)": { beginner: "A serious cause can hide" },
  },
  enquiry: {
    opening: "Amblyopia was long thought to be untreatable after early childhood, but that view has softened.",
    questions: [
      {
        question: "Can amblyopia be improved in older children and adults?",
        status: "debated",
        answer: {
          beginner: "Treatment works best in young children, but some older children and adults can still improve a little with the right training.",
          student: "Classical teaching held that the visual cortex loses plasticity after early childhood. Studies show some older children still respond to patching, and newer approaches that train both eyes together (binocular or dichoptic treatment) have shown gains in some trials.",
          advanced: "How much improvement lasts, whether gains in acuity translate into better binocular function, and which patients benefit are unresolved; trial results have been mixed and adherence varies.",
        },
        discriminate: "Do binocular treatments in older children produce lasting gains over glasses alone in well-controlled trials with long follow-up?",
        limits: "Trials are small, follow-up short and outcomes differ between studies.",
        claims: ["EYP-SQU-010"],
      },
    ],
  },
  sources: [S.cksSquint, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-SQU-010", text: "Development of binocular single vision and the accommodation-convergence link; accommodative esotropia from hypermetropia; infantile esotropia and intermittent exotropia and risk factors; sensory squint from poor vision (cataract, retinoblastoma, optic nerve disease); paralytic and restrictive squint; corneal light reflex and cover test; suppression and amblyopia; serious underlying causes; pseudosquint; plasticity and amblyopia treatment in older children. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-SQU-001", text: "Squint (strabismus) is misalignment of the visual axes (esotropia, exotropia, hypertropia, hypotropia), persistent or intermittent; pseudo squint from epicanthic folds; affects about 2 to 3% of children. Most are idiopathic; risk factors include prematurity, low birth weight, maternal smoking, hypermetropia, family history. Causes include refractive error (especially hypermetropia), poor vision (cataract, retinoblastoma, optic neuropathy, amblyopia), neurodevelopmental conditions, and rarely cranial nerve palsies, brain lesions or muscle disease. Untreated squint causes amblyopia, loss of binocular vision and stereopsis, abnormal head posture and psychosocial problems, and usually becomes permanent. Assess with history, inspection, corneal light reflex and cover tests and a general assessment for serious causes. Refer suspected or confirmed squint to the paediatric eye service, urgently if a serious cause is suspected. Treatment: glasses, occlusion or penalisation for amblyopia, surgery or sometimes botulinum toxin.", source: "nice-cks-squint-in-children", locator: "CKS Squint in children: Summary", review: "unreviewed" },
    { id: "EYP-SQU-020", text: "Corneal light reflex, cover test, eye movements, age-appropriate acuity and red reflex; neurological examination and fundoscopy; orthoptic assessment and cycloplegic refraction; dilated fundoscopy and urgent MRI for sudden paralytic squint; same-day assessment for squint with neurological features; urgent referral with abnormal red reflex; referral of constant or persisting squints; full-time glasses; occlusion or atropine penalisation for amblyopia; strabismus surgery and botulinum toxin; adult new squint assessed as diplopia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
