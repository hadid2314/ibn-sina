import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vision change and loss, acute and gradual: how vision depends on clear media, a working retina and macula, the optic
 * nerve and the visual pathway, and how speed of onset, pain, laterality and field pattern localise the cause, from
 * cataract, macular degeneration and glaucoma to retinal artery occlusion, giant cell arteritis, optic neuritis,
 * pituitary tumour and stroke. Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const visionChangeLossAcuteAndGradual: TopicPage = {
  slug: "vision-change-loss-acute-and-gradual",
  vignette: {
    text:
      "A 76-year-old woman woke this morning unable to see out of her left eye. It is painless. For the past 3 weeks she has felt generally unwell, with a new headache over her temples, pain in her jaw when chewing and stiffness in her shoulders. Left visual acuity is hand movements only, with a left relative afferent pupillary defect. The left optic disc is pale and swollen. Right eye vision is 6/9.",
    question: "What is causing her loss of vision, and what should be done first?",
    reveal:
      "Arteritic anterior ischaemic optic neuropathy from giant cell arteritis (GCA). Inflammation of medium and large arteries has blocked the posterior ciliary arteries that supply the optic nerve head, infarcting it: sudden painless loss with a pale, swollen disc and an RAPD. Headache, jaw claudication and polymyalgic symptoms make GCA very likely. Start high-dose corticosteroid immediately, without waiting for tests, to protect the other eye; take ESR and CRP, and refer the same day for ophthalmology and confirmation by temporal artery ultrasound or biopsy.",
  },
  summary: {
    beginner:
      "Seeing needs a clear path for light, a healthy light-sensing layer at the back of the eye, a working nerve to the brain, and the brain's vision areas. Sudden loss of sight is an emergency because the cause, such as a blocked blood vessel, can permanently damage the eye or signal a stroke. Slow loss is often from cataract, macular degeneration or glaucoma, which are common with age and treatable or manageable if found early.",
    student:
      "Localise by speed, pain, laterality and pattern. Sudden painless loss in one eye: retinal artery or vein occlusion, anterior ischaemic optic neuropathy (including GCA), vitreous haemorrhage, retinal detachment, wet age-related macular degeneration (AMD); transient loss (amaurosis fugax) is a transient ischaemic attack (TIA). Sudden painful loss: acute angle closure, optic neuritis, keratitis, uveitis, endophthalmitis. Gradual loss: refractive error, cataract, dry AMD, diabetic maculopathy, chronic open-angle glaucoma, compressive optic neuropathy. Field defects in both eyes point behind the eye: bitemporal hemianopia (chiasm, for example pituitary adenoma) or homonymous hemianopia (stroke or tumour behind the chiasm). Pinhole acuity, the RAPD, fundoscopy and confrontation fields localise most causes.",
    advanced:
      "An RAPD needs asymmetric optic nerve or extensive retinal disease; it is absent with cataract, vitreous haemorrhage alone or macular disease of modest size, which helps separate media and macular problems from optic nerve and widespread retinal disease. Central retinal artery occlusion is a form of stroke: many people have a cardioembolic or carotid source and are at high near-term risk of cerebral stroke.",
  },
  normal: {
    beginner: "Light passes through the clear parts of the eye, is focused on the retina, and the signal travels along the optic nerve to the back of the brain.",
    student:
      "Clear cornea, lens and vitreous focus light on the retina; the macula and fovea provide central, detailed and colour vision. Ganglion cell axons form the optic nerve; nasal fibres cross at the chiasm, so each optic tract and occipital cortex receives the opposite half of the visual field from both eyes. The inner retina is supplied by the central retinal artery and the optic nerve head mainly by the posterior ciliary arteries.",
    advanced: "Because the visual pathway is mapped so precisely, the shape of a field defect localises the lesion: a defect in one eye is in front of the chiasm, a bitemporal defect is at the chiasm, and a defect matching in both eyes on the same side is behind it.",
  },
  keyPoints: [
    "Sudden loss of vision is an emergency; measure acuity with pinhole, test for an RAPD, examine the fundus and the fields.",
    "Over about 50 with sudden loss plus headache, jaw claudication or scalp tenderness: start high-dose steroid for giant cell arteritis immediately.",
    "Central retinal artery occlusion and amaurosis fugax are stroke equivalents: use the stroke pathway.",
    "Sudden distortion or central blur in an older person: possible wet AMD, needing urgent referral for anti-VEGF treatment.",
    "Field defects in both eyes localise to the chiasm or beyond: image the brain.",
  ],
  mechanism: [
    {
      id: "path",
      kind: "trigger",
      label: "Clear media, retina, optic nerve and visual pathway must all work",
      why: {
        beginner: "Sight needs a clear window, a working camera film, a cable to the brain and the brain itself.",
        student: "Loss of vision arises from opacity of the media, retinal or macular disease, vascular occlusion, optic nerve disease or lesions of the chiasm and retrochiasmal pathway. Each level has a characteristic speed, pattern and set of signs.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "media",
      kind: "process",
      label: "Light is blocked or blurred (refractive error, cataract, corneal oedema, vitreous haemorrhage)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The clear parts of the eye cloud over, or the eye focuses light in the wrong place.",
        student: "Refractive error improves with a pinhole. Cataract causes gradual blur, glare and faded colours. Vitreous haemorrhage (proliferative diabetic retinopathy, vein occlusion, retinal tear) causes sudden floaters or fog with a dull red reflex. Corneal oedema in angle closure causes haloes.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "vasc",
      kind: "process",
      label: "Blood supply to the retina or optic nerve is blocked (artery or vein occlusion, ischaemic optic neuropathy)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      predict: "Why does central retinal artery occlusion produce a 'cherry-red spot' at the macula?",
      why: {
        beginner: "A blood vessel supplying the back of the eye blocks, and vision goes suddenly and painlessly.",
        student: "Central retinal artery occlusion (embolus from carotid or heart, or GCA): pale, oedematous retina with a cherry-red spot. Central retinal vein occlusion: widespread haemorrhages, venous dilatation and disc swelling. Anterior ischaemic optic neuropathy: swollen disc; arteritic (GCA) or non-arteritic (vascular risk factors, crowded disc).",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "retina",
      kind: "process",
      label: "The macula or retina is damaged or detached (AMD, diabetic maculopathy, detachment)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The central seeing spot wears out, leaks or swells, or the retina peels off.",
        student: "Dry AMD: gradual central loss with drusen and atrophy. Wet AMD: new choroidal vessels leak and bleed, causing distortion (straight lines look wavy) and central blur over days to weeks. Diabetic maculopathy: leakage and oedema. Retinal detachment: flashes, floaters and a spreading shadow.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "nerve",
      kind: "process",
      label: "The optic nerve is inflamed, compressed or damaged by pressure (optic neuritis, glaucoma)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The cable from eye to brain is inflamed, squeezed or slowly damaged by eye pressure.",
        student: "Optic neuritis: subacute loss over days, pain on eye movement, reduced colour vision and RAPD, often with demyelination. Chronic open-angle glaucoma: painless, gradual peripheral field loss with optic disc cupping, often unnoticed until late. Compression (tumour, thyroid eye disease) and toxic or nutritional neuropathies cause gradual loss.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "The chiasm or brain pathway is damaged (pituitary tumour, stroke)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A growth or stroke affects the vision pathways in the brain, so part of the view is lost from both eyes.",
        student: "Pituitary adenoma compresses crossing nasal fibres at the chiasm: bitemporal hemianopia, often unnoticed. Stroke or tumour behind the chiasm: homonymous hemianopia, with normal acuity and pupils if the lesion is in the occipital cortex.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Speed, pain, RAPD and field pattern localise the lesion",
      from: [
        { id: "media", verb: "shows as", type: "causes" },
        { id: "vasc", verb: "shows as", type: "causes" },
        { id: "retina", verb: "shows as", type: "causes" },
        { id: "nerve", verb: "shows as", type: "causes" },
        { id: "brain", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "How fast sight went, whether it hurts, how the pupils react and which part of the view is missing point to the cause.",
        student: "Pinhole improvement suggests refractive error; a dull red reflex suggests media opacity; an RAPD suggests optic nerve or extensive retinal disease; distortion suggests macular disease; a field defect in both eyes suggests chiasmal or retrochiasmal disease.",
      },
      claims: ["EYP-VIS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Fundoscopy, OCT, fields, inflammatory markers and imaging confirm the cause",
      from: [
        { id: "vasc", verb: "is confirmed by", type: "reveals" },
        { id: "retina", verb: "is confirmed by", type: "reveals" },
        { id: "nerve", verb: "is confirmed by", type: "reveals" },
        { id: "brain", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Looking at the back of the eye, special scans and blood tests show what has gone wrong.",
        student: "Dilated fundoscopy; optical coherence tomography (OCT) for macular fluid and nerve fibre layer; formal visual fields; ESR and CRP for GCA; glucose, blood pressure, lipids, ECG and carotid imaging after arterial occlusion; MRI for optic neuritis, chiasmal and cerebral lesions.",
      },
      claims: ["EYP-VIS-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Second-eye blindness, stroke or permanent severe sight loss",
      from: [
        { id: "vasc", verb: "can lead to", type: "risk" },
        { id: "retina", verb: "untreated, leads to", type: "risk" },
        { id: "nerve", verb: "untreated, leads to", type: "risk" },
      ],
      why: "Untreated GCA can blind the other eye within days; retinal arterial occlusion and amaurosis fugax predict stroke; untreated wet AMD, glaucoma and detachment cause permanent loss.",
      claims: ["EYP-VIS-010"],
    },
  ],
  mindMap: [
    { label: "Sudden, painless", items: ["Central retinal artery occlusion", "Central retinal vein occlusion", "Ischaemic optic neuropathy (GCA or non-arteritic)", "Vitreous haemorrhage", "Retinal detachment", "Wet AMD", "Amaurosis fugax", "Occipital stroke"] },
    { label: "Sudden, painful", items: ["Acute angle closure", "Optic neuritis", "Keratitis", "Anterior uveitis", "Endophthalmitis", "Trauma or chemical injury"] },
    { label: "Gradual", items: ["Refractive error", "Cataract", "Dry AMD", "Diabetic maculopathy", "Chronic open-angle glaucoma", "Compressive optic neuropathy", "Toxic or nutritional optic neuropathy"] },
    { label: "Both eyes, field defects", items: ["Pituitary adenoma (bitemporal)", "Stroke or tumour (homonymous)", "Idiopathic intracranial hypertension (transient obscurations)"] },
    { label: "Red flags", items: ["Sudden loss", "Headache, jaw claudication, scalp tenderness", "RAPD", "Pain on eye movement", "Distortion", "Neurological signs", "Hard red painful eye"] },
    { label: "Key tests", items: ["Acuity with pinhole", "RAPD", "Red reflex and fundoscopy", "Confrontation and formal fields", "Amsler grid", "ESR and CRP", "OCT", "MRI brain and orbits"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden painless loss in one eye, like a curtain or blackout", node: "vasc" },
      { text: "Transient loss in one eye lasting minutes, like a blind coming down", node: "danger", presents: ["blackouts-and-faints"] },
      { text: "New headache, jaw pain on chewing, scalp tenderness or shoulder stiffness", node: "vasc", presents: ["headache"] },
      { text: "Straight lines look wavy, or a central smudge", node: "retina" },
      { text: "Pain on moving the eye and faded colours over a few days", node: "nerve", presents: ["eye-pain-discomfort"] },
      { text: "Gradual blur and glare from headlights", node: "media" },
      { text: "Bumping into things on one side, or missing the edges of the page", node: "brain" },
    ],
    signs: [
      { text: "Acuity improves with pinhole (refractive error)", node: "media" },
      { text: "RAPD with a pale swollen disc, or a cherry-red spot", node: "vasc" },
      { text: "Dull red reflex or no fundal view", node: "media", presents: ["loss-of-red-reflex"] },
      { text: "Optic disc cupping with peripheral field loss", node: "nerve" },
      { text: "Bitemporal or homonymous field defect on confrontation", node: "pattern" },
      { text: "Flashes and floaters with a field defect", node: "retina", presents: ["flashes-and-floaters-in-visual-fields"] },
    ],
    labs: [
      { text: "Raised ESR and CRP (giant cell arteritis)", node: "tests", claims: ["EYP-VIS-020"] },
      { text: "Macular fluid on OCT (wet AMD, diabetic maculopathy)", node: "tests", claims: ["EYP-VIS-020"] },
      { text: "Pituitary mass or occipital infarct on MRI", node: "tests", claims: ["EYP-VIS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity in each eye with glasses and pinhole, pupils for RAPD, red reflex, confrontation fields and fundoscopy",
        shows: {
          beginner: "Shows how much vision is lost and roughly where the problem lies.",
          student: "Pinhole separates refractive error; a dull reflex points to media; RAPD to optic nerve or extensive retina; a field defect in both eyes to the chiasm or brain; fundoscopy shows occlusions, disc swelling and cupping.",
        },
        node: "pattern",
        claims: ["EYP-VIS-020"],
      },
      { test: "ESR, CRP and full blood count in anyone over about 50 with sudden loss or GCA symptoms", shows: "Raised inflammatory markers and platelets support GCA; normal markers make it less likely but do not exclude it.", node: "tests", claims: ["EYP-VIS-001", "EYP-VIS-020"] },
      { test: "Amsler grid for distortion; blood pressure, glucose and lipids", shows: "Macular disease; vascular risk.", node: "retina", claims: ["EYP-VIS-002", "EYP-VIS-020"] },
    ],
    confirmatory: [
      { test: "Same-day ophthalmology assessment with dilated examination and OCT", shows: "Wet AMD, occlusions, detachment, optic disc swelling or cupping.", node: "tests", claims: ["EYP-VIS-020"] },
      { test: "Temporal artery ultrasound or biopsy for suspected GCA", shows: "Arteritis; treatment is started before this.", node: "vasc", claims: ["EYP-VIS-001", "EYP-VIS-020"] },
    ],
    definitive: [
      { test: "Stroke work-up after arterial occlusion or amaurosis fugax (ECG, carotid imaging, brain imaging as indicated); MRI for optic neuritis or field defects in both eyes", shows: "Embolic source; demyelination; pituitary or occipital lesion.", node: "brain", claims: ["EYP-VIS-006", "EYP-VIS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected GCA: start high-dose corticosteroid immediately and refer the same day; do not wait for biopsy", claims: ["EYP-VIS-001", "EYP-VIS-020"] },
      { action: "Central retinal artery occlusion or amaurosis fugax: immediate referral through the stroke and eye emergency pathway", claims: ["EYP-VIS-006", "EYP-VIS-020"] },
      { action: "Sudden painful loss with a hard red eye: treat as acute angle closure and refer as an emergency", claims: ["EYP-VIS-020"] },
    ],
    firstLine: [
      { action: "Suspected wet AMD: urgent referral to a macular service for anti-VEGF intravitreal injections", claims: ["EYP-VIS-002", "EYP-VIS-020"] },
      { action: "Retinal detachment, vitreous haemorrhage, retinal vein occlusion, optic neuritis: same-day or urgent ophthalmology as appropriate", claims: ["EYP-VIS-003", "EYP-VIS-020"] },
      { action: "Gradual loss: optometry review for refraction, then routine referral for cataract or glaucoma as needed", claims: ["EYP-VIS-005", "EYP-VIS-020"] },
    ],
    definitive: [
      { action: "Cataract surgery when it limits daily life; pressure-lowering drops, laser or surgery for glaucoma; laser or anti-VEGF for diabetic maculopathy; neurosurgical or endocrine care for pituitary tumour", claims: ["EYP-VIS-004", "EYP-VIS-020"] },
      { action: "Dry AMD: no proven treatment to restore sight; smoking cessation, low vision aids and support", claims: ["EYP-VIS-002", "EYP-VIS-020"] },
    ],
    escalation: [
      { action: "Advise on driving and the duty to inform the licensing authority when vision may not meet the standard; offer certification of visual impairment and low vision services for permanent loss", claims: ["EYP-VIS-020"] },
    ],
  },
  reasoning: [
    { answer: "Clear media focus light on a healthy retina and macula; the optic nerve and visual pathway carry the signal to the occipital cortex." },
    { answer: "Media opacity, vascular occlusion, retinal or macular disease, optic nerve inflammation, compression or pressure damage, or a chiasmal or brain lesion interrupts this chain." },
    { answer: "Blur, distortion, central or field loss; some causes threaten the other eye or predict stroke; untreated disease can permanently blind." },
    { answer: "Speed of onset, one eye or both, pain, transient or persistent, distortion, field shape, headache and systemic symptoms, vascular risk and diabetes." },
    { answer: "Common: refractive error, cataract, AMD, diabetic eye disease, glaucoma. Dangerous: giant cell arteritis, retinal artery occlusion, amaurosis fugax, acute angle closure, retinal detachment, optic neuritis, pituitary tumour, stroke." },
    { answer: "Sudden loss, GCA symptoms, RAPD, pain on eye movement, hard red eye, distortion, neurological signs, field loss in both eyes." },
    { answer: "Measure acuity and localise; treat GCA immediately; route arterial occlusions to stroke care; send sudden or distorting loss to ophthalmology the same day; manage gradual loss through optometry and planned referral." },
    { answer: "Age and GCA symptoms trigger steroids; vascular findings trigger stroke work-up; field loss in both eyes triggers brain imaging; permanent loss triggers driving advice and support." },
  ],
  twist: {
    change: "Instead, a 68-year-old man notices that straight door frames look bent and there is a grey smudge in the centre of his right eye's vision over the last week. He is a smoker. Acuity is 6/24 and does not improve with pinhole.",
    consequence: "Wet age-related macular degeneration is likely. Refer urgently to a macular service for OCT and anti-VEGF injections; advise stopping smoking and monitoring the other eye with an Amsler grid.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a pituitary tumour causes loss of the outer half of the visual field in both eyes.",
      prompt: "Which fibres cross at the optic chiasm, and what part of the field do they carry?",
      keyPoints: ["Nasal retinal fibres cross at the chiasm", "Nasal retina sees the temporal field", "Pituitary sits below the chiasm", "Compression affects crossing fibres", "Bitemporal hemianopia"],
      model: "Fibres from the nasal half of each retina cross at the optic chiasm; the nasal retina receives light from the temporal visual field. A pituitary tumour growing up from below presses on the crossing fibres, so the temporal field of each eye is lost: a bitemporal hemianopia, often beginning in the upper fields.",
      rule: "Chiasm squeezed: outer fields lost on both sides.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man had sudden painless loss of vision in his right eye 1 hour ago. Acuity is counting fingers. There is an RAPD; the retina is pale with a cherry-red spot at the macula. He has atrial fibrillation and is not anticoagulated.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Sudden painless loss", "RAPD", "Pale retina", "Cherry-red spot", "Central retinal artery occlusion"],
      model: "Central retinal artery occlusion, probably embolic from atrial fibrillation. Manage as a stroke: immediate stroke and eye emergency pathway, exclude GCA, and investigate and treat the embolic source.",
      answerLabel: "Central retinal artery occlusion",
      rule: "Cherry-red spot and sudden loss: eye stroke.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old woman has 4 days of blurred vision in her left eye with pain on moving it. Colours look washed out. There is a left RAPD; the optic disc looks normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Optic neuritis", why: "Correct. Subacute loss, pain on eye movement, reduced colour vision and RAPD in a young woman; the disc is often normal (retrobulbar)." },
        { text: "Central retinal vein occlusion", why: "Painless with widespread retinal haemorrhages.", errorType: "discrimination" },
        { text: "Acute angle closure", why: "Red, hard eye with haloes in an older person.", errorType: "discrimination" },
        { text: "Migraine aura", why: "Binocular, transient, positive phenomena, no RAPD.", errorType: "knowledge" },
        { text: "Cataract", why: "Gradual, painless and no RAPD.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Inflammation of the optic nerve sheath causes pain on eye movement; MRI looks for demyelination.",
      rule: "Young, painful eye movements, faded colours: optic neuritis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 74-year-old woman has transient blurring of vision in her right eye, new temporal headaches and jaw pain on eating.",
      lead: "What is the most important first investigation?",
      options: [
        { text: "ESR and CRP, with steroids started at the same time", why: "Correct. GCA is likely; treatment must not wait for results." },
        { text: "Temporal artery biopsy before any treatment", why: "Steroids should start first; biopsy remains useful for some days after.", errorType: "sequencing" },
        { text: "MRI brain", why: "Not the priority with typical GCA symptoms.", errorType: "application" },
        { text: "Routine optometry review", why: "Far too slow for a sight-threatening emergency.", errorType: "threshold" },
        { text: "Intraocular pressure measurement only", why: "Does not address GCA.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Transient visual symptoms in GCA can precede permanent loss; treat on suspicion and confirm afterwards.",
      rule: "GCA suspected: bloods and steroids now.",
    },
    q5: {
      kind: "management",
      stem: "A 78-year-old woman has 2 years of gradually worsening blurred vision in both eyes, with glare from car headlights at night. Pinhole does not help. Red reflexes are dull and the fundus is hard to see.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Refer for cataract surgery assessment if it limits her daily life, and advise about driving", why: "Correct. Gradual blur, glare and dull red reflexes suggest cataract." },
        { text: "Emergency same-day ophthalmology", why: "Gradual, painless loss without red flags does not need emergency care.", errorType: "threshold" },
        { text: "Start pressure-lowering drops", why: "Nothing suggests glaucoma.", errorType: "discrimination" },
        { text: "Anti-VEGF injections", why: "For wet AMD, which causes distortion and central loss.", errorType: "discrimination" },
        { text: "Start corticosteroid for GCA", why: "No features of GCA.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cataract surgery is offered when the cataract affects quality of life; driving fitness depends on meeting the visual standard.",
      rule: "Slow blur and glare: think cataract.",
    },
  },
  levels: {
    "Clear media, retina, optic nerve and visual pathway must all work": { beginner: "Window, film, cable and brain" },
    "Light is blocked or blurred (refractive error, cataract, corneal oedema, vitreous haemorrhage)": { beginner: "The clear parts cloud over" },
    "Blood supply to the retina or optic nerve is blocked (artery or vein occlusion, ischaemic optic neuropathy)": { beginner: "A blood vessel in the eye blocks" },
    "The macula or retina is damaged or detached (AMD, diabetic maculopathy, detachment)": { beginner: "The seeing layer is damaged" },
    "The optic nerve is inflamed, compressed or damaged by pressure (optic neuritis, glaucoma)": { beginner: "The nerve to the brain is hurt" },
    "The chiasm or brain pathway is damaged (pituitary tumour, stroke)": { beginner: "The brain's vision pathway is hurt" },
    "Speed, pain, RAPD and field pattern localise the lesion": { beginner: "Clues show where the problem is" },
    "Fundoscopy, OCT, fields, inflammatory markers and imaging confirm the cause": { beginner: "Tests confirm the cause" },
    "Second-eye blindness, stroke or permanent severe sight loss": { beginner: "Sight can be lost for good" },
  },
  enquiry: {
    opening: "Chronic glaucoma can destroy much of the visual field before a person notices anything wrong.",
    questions: [
      {
        question: "Why do people with glaucoma often not notice their field loss until it is advanced?",
        status: "established",
        answer: {
          beginner: "Glaucoma eats away at side vision slowly, and the brain fills in the gaps, while the other eye covers the missing parts.",
          student: "Early glaucomatous loss is peripheral and in one eye more than the other; overlapping fields from the two eyes hide it, central acuity is preserved until late, and the brain perceptually fills in missing areas. This is why detection relies on optometric checks of pressure, discs and fields.",
          advanced: "How best to screen for glaucoma in the population, given modest test accuracy and the cost of false positives, remains debated; targeted testing of higher-risk groups (family history, older age, African-Caribbean heritage) is the usual approach.",
        },
        discriminate: "Would population screening with imaging of the optic nerve find enough unrecognised glaucoma to outweigh false positives?",
        limits: "Screening trials are few and the natural history of early glaucoma varies.",
        claims: ["EYP-VIS-010"],
      },
    ],
  },
  sources: [S.ng128, S.ng81, S.ng77, S.cksRD, S.ng82, S.cksGCA, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-VIS-010", text: "Optics, retina, macula, optic nerve and visual pathway with chiasmal crossing; blood supply of retina and optic nerve head; refractive error, cataract and vitreous haemorrhage; retinal artery and vein occlusion and ischaemic optic neuropathy including giant cell arteritis; dry and wet AMD, diabetic maculopathy, retinal detachment; optic neuritis, glaucoma and compressive neuropathy; pituitary and retrochiasmal lesions; localising signs (pinhole, red reflex, RAPD, field pattern); complications including second-eye loss and stroke; unnoticed glaucomatous field loss. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-VIS-001", text: "Giant cell arteritis is a granulomatous vasculitis of medium and large arteries, usually over 50; cranial disease involves extracranial carotid branches and large-vessel disease the aorta and its branches. Complications: vision loss, aortic aneurysm, dissection and stenosis, stroke. Suspect at 50 or over with new headache, temporal artery abnormalities, visual disturbance, scalp tenderness, jaw or tongue claudication, systemic features, PMR features or large-vessel signs. New vision loss or diplopia: same-day ophthalmology (the specialist may advise a one-off high-dose steroid in primary care). Without visual involvement: urgent specialist discussion and fast-track referral, and start oral prednisolone 40 to 60 mg daily if strongly suspected; FBC, ESR and CRP before or straight after starting, without delaying referral. Specialist follow-up, tapering once in remission, monitoring for relapse and steroid adverse effects; reconsider the diagnosis if no rapid response.", source: "nice-cks-giant-cell-arteritis", locator: "CKS Giant cell arteritis: Summary", review: "unreviewed" },
    { id: "EYP-VIS-002", text: "NICE NG82: do not call late AMD (wet inactive) dry AMD; do not refer asymptomatic early AMD; refer late dry AMD only for certification, low-vision access or new symptoms. Suspected late wet active AMD: urgent referral to a macula service, normally within 1 working day; OCT for all, fluorescein angiography only if OCT does not exclude neovascularisation; treat within 14 days of referral. Intravitreal anti-VEGF (no clinically significant differences between agents), ranibizumab or aflibercept criteria including acuity 6/12 to 6/96; no photodynamic therapy alone or as first-line adjunct, no intravitreal steroid adjunct; switching has limited benefit; stop if wet inactive with no prospect of improvement. Ongoing OCT monitoring of both eyes; self-monitoring; certification of visual impairment as soon as eligible; low-vision services; be alert to depression.", source: "nice-ng82", locator: "Recommendations 1.1.2, 1.4.3, 1.4.5 to 1.4.10, 1.5.1 to 1.5.6, 1.5.9, 1.5.11 to 1.5.18, 1.6.2, 1.6.4, 1.6.5, 1.7.2 to 1.7.8", review: "unreviewed" },
    { id: "EYP-VIS-003", text: "Retinal detachment separates the neurosensory retina from the pigment epithelium: rhegmatogenous (most common, from a tear as the vitreous separates), exudative and tractional (proliferative diabetic retinopathy). Incidence about 10 to 15 per 100,000 a year. Risk factors: myopia, family history, trauma, cataract surgery, proliferative diabetic retinopathy. Untreated symptomatic detachment leads to permanent visual loss; repair before the macula detaches reduces the risk. Suspect with new floaters or flashes, sudden painless progressive field loss or reduced, blurred or distorted vision. With signs of sight-threatening disease (field loss, reduced acuity, fundal signs of detachment or vitreous haemorrhage): same-day referral to an ophthalmologist with retinal expertise. Without them: urgent review within 24 hours by someone competent in slit-lamp and indirect ophthalmoscopy. Advise on driving, warning signs and eye protection in at-risk sports.", source: "nice-cks-retinal-detachment", locator: "CKS Retinal detachment: Summary", review: "unreviewed" },
    { id: "EYP-VIS-004", text: "NICE NG77: base referral for surgery on how the cataract affects vision and quality of life, whether one or both eyes are affected and the risks and benefits; do not restrict access by visual acuity; second-eye surgery on the same criteria. Optical biometry (ultrasound if not possible) with keratometry to calculate lens power; no multifocal lenses. Sub-Tenon\'s or topical anaesthesia, peribulbar if both contraindicated, never retrobulbar. Intracameral cefuroxime to prevent endophthalmitis; topical steroids and/or NSAIDs afterwards; no routine in-person first-day review after uncomplicated surgery; give information on driving restrictions and warning symptoms after surgery.", source: "nice-ng77", locator: "Recommendations 1.1.5, 1.2.1, 1.2.2, 1.3.1 to 1.3.3, 1.4.2, 1.6.2, 1.7.1 to 1.7.3, 1.8.5, 1.8.8, 1.9.3", review: "unreviewed" },
    { id: "EYP-VIS-005", text: "Pre-referral tests (perimetry, stereoscopic disc examination, Goldmann-type tonometry, gonioscopy or van Herick); no referral on non-contact tonometry alone; referral at 24 mmHg or more or disc or field damage, after repeat; diagnostic tests including central corneal thickness and baseline disc image; 360° selective laser trabeculoplasty first for new non-advanced COAG and ocular hypertension at 24 mmHg or more with lifetime risk; generic prostaglandin analogue otherwise; drop technique; adding another class (beta-blocker, carbonic anhydrase inhibitor, sympathomimetic), laser or augmented surgery; surgery for advanced disease.", source: "nice-ng81", locator: "Recommendations 1.1.1 to 1.1.7, 1.2.1, 1.2.4, 1.2.6, 1.4.3 to 1.4.8, 1.4.14 to 1.4.23", review: "unreviewed" },
    { id: "EYP-VIS-006", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "EYP-VIS-020", text: "Acuity with pinhole, RAPD, red reflex, confrontation fields and fundoscopy; ESR, CRP and blood count; Amsler grid and vascular risk assessment; same-day ophthalmology with OCT; temporal artery ultrasound or biopsy; stroke work-up and MRI; immediate high-dose corticosteroid for suspected GCA; stroke and eye emergency pathway for retinal artery occlusion and amaurosis fugax; emergency referral for angle closure; urgent anti-VEGF referral for wet AMD; urgent referral for detachment, haemorrhage, vein occlusion and optic neuritis; optometry and routine referral for gradual loss; cataract surgery, glaucoma treatment, diabetic maculopathy treatment, pituitary care; dry AMD support; driving advice, certification of visual impairment and low vision services. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
