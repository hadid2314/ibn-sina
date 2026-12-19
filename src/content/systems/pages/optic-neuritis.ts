import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Optic neuritis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const opticNeuritis: TopicPage = {
  slug: "optic-neuritis",
  vignette: {
    text:
      "A 29-year-old woman has had worsening vision in her left eye for three days. It began as a dull ache behind the eye that is sharper when she looks to the side. Now there is a grey smudge in the centre of what she sees with that eye, and a red post box looks washed-out and pinkish compared with the right eye. The eye looks normal and white. She reads only the third line of the chart with the left eye. When a torch is swung from the right eye to the left, the left pupil widens. The optic disc looks normal. Last year she had two weeks of tingling in one leg that went away by itself.",
    question: "Why is there pain on moving the eye and a pupil abnormality when the eye and optic disc look normal?",
    reveal:
      "Optic neuritis: inflammation that strips the insulating myelin from the optic nerve behind the eye. Signals from that eye are slowed and blocked, giving a central blur, faded colours and a pupil that reacts less to light on that side. Eye movements tug on the inflamed nerve sheath, so they hurt. The disc looks normal because the inflammation is behind it. Vision usually recovers over weeks. With her earlier tingling this may be a first sign of multiple sclerosis, so she needs urgent eye and neurology assessment and an MRI scan.",
  },
  summary: {
    beginner:
      "The optic nerve is the cable that carries sight from the eye to the brain. In optic neuritis the body's own defences inflame it and damage its insulation, so sight in one eye fades over a few days, colours look dull and it hurts to move the eye. Sight mostly returns over several weeks. It can be the first sign of multiple sclerosis, so a brain scan is usually done.",
    student:
      "Optic neuritis is acute inflammatory demyelination of the optic nerve, typically in adults aged about 20 to 40 and more often in women. Features: unilateral visual loss developing over hours to days, pain on eye movement, reduced colour vision (red desaturation), a central scotoma and a relative afferent pupillary defect (RAPD). The disc is normal in about two-thirds (retrobulbar neuritis) and swollen in the rest. It is strongly associated with multiple sclerosis (MS); MRI of the brain and orbits with contrast confirms the nerve lesion and looks for demyelinating lesions that predict MS. Vision usually begins to recover within a few weeks. High-dose corticosteroids speed recovery but do not change the final visual outcome. Atypical features (bilateral, severe, painless, or no recovery) prompt testing for aquaporin-4 and myelin oligodendrocyte glycoprotein (MOG) antibodies and other causes.",
    advanced:
      "Typical MS-associated optic neuritis must be separated from neuromyelitis optica spectrum disorder (NMOSD) and MOG antibody-associated disease, in which attacks are often severe, bilateral or long-segment, may recover poorly without prompt treatment and call for different long-term immunotherapy; some MS drugs can worsen NMOSD. Recovery of acuity overstates recovery of the nerve: contrast, colour and motion perception often stay impaired and the nerve fibre layer thins on optical coherence tomography.",
  },
  normal: {
    beginner: "About a million nerve fibres carry signals from the retina to the brain. Behind the eye each fibre is wrapped in an insulating layer that lets signals travel fast.",
    student:
      "Retinal ganglion cell axons become myelinated by oligodendrocytes behind the lamina cribrosa, so the optic nerve is a central nervous system tract surrounded by meninges. Myelin permits fast saltatory conduction. The afferent limb of the pupillary light reflex runs in the optic nerve; fibres from the macula (the papillomacular bundle) serve central and colour vision.",
    advanced: "At the orbital apex the nerve sheath is attached to the origins of the superior and medial rectus muscles at the common tendinous ring.",
  },
  keyPoints: [
    "Young adult, one eye, vision falling over hours to days, pain on eye movement.",
    "Reduced colour vision (red looks washed out), central scotoma and a relative afferent pupillary defect.",
    "The disc is often normal: 'the patient sees nothing and the doctor sees nothing'.",
    "MRI of the brain and orbits with contrast: confirms the lesion and estimates the risk of multiple sclerosis.",
    "Steroids speed recovery but do not change the final vision. Atypical features need a search for other causes.",
  ],
  mechanism: [
    {
      id: "immune",
      kind: "trigger",
      label: "Autoimmune attack on optic nerve myelin",
      why: {
        beginner: "The immune system mistakenly attacks the insulation of the optic nerve. Often it is linked to multiple sclerosis; sometimes it follows an infection or has no known cause.",
        student: "Most often idiopathic or MS-associated. Antibody-mediated forms target aquaporin-4 on astrocytes (NMOSD) or MOG. Less common causes: sarcoidosis, lupus, syphilis and other infections.",
      },
      uncertain: true,
      claims: ["EYE-ON-010"],
    },
    {
      id: "demyelination",
      kind: "process",
      label: "Inflammation and demyelination of the optic nerve",
      from: [{ id: "immune", verb: "causes", type: "causes" }],
      why: {
        beginner: "The nerve swells and patches of its insulation are stripped away.",
        student: "Perivascular lymphocytic inflammation, oedema and loss of myelin, with some axonal injury. It usually lies behind the globe.",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Conduction slows and fails",
      from: [{ id: "demyelination", verb: "interrupts saltatory conduction, so", type: "causes" }],
      predict: "Signals from one eye now arrive late and weakened. What will happen to that pupil when you swing a torch onto it from the healthy eye?",
      why: {
        beginner: "Without insulation the signals leak away, slow down or stop.",
        student: "Demyelinated segments conduct slowly or block completely. Conduction worsens with a rise in body temperature (Uhthoff phenomenon). The papillomacular bundle is particularly affected.",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "vision",
      kind: "symptom",
      label: "Vision in one eye fades over days; colours look washed out",
      from: [{ id: "block", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "The centre of vision blurs or greys out and colours, red above all, look faded.",
        student: "Acuity ranges from near normal to no perception of light, reaching its worst within about two weeks. Colour and contrast are affected out of proportion to acuity; the field defect is typically a central scotoma.",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain on eye movement",
      from: [{ id: "demyelination", verb: "inflames the nerve sheath, which is pulled by the eye muscles, causing", type: "causes" }],
      why: {
        beginner: "The muscles that move the eye are attached next to the nerve's covering. When they pull on the inflamed covering it hurts.",
        student: "Traction on the inflamed, pain-sensitive sheath at the orbital apex by the rectus muscle origins. Present in most typical cases; its absence is an atypical feature.",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "rapd",
      kind: "sign",
      label: "Relative afferent pupillary defect; disc normal or swollen",
      from: [{ id: "block", verb: "weakens the light signal from that eye, shown as", type: "causes" }],
      why: {
        beginner: "Shining a light in the affected eye sends a weaker signal, so both pupils widen when the torch swings onto it. The back of the eye often looks normal.",
        student: "The swinging torch test compares afferent input from the two eyes; an RAPD is expected in unilateral optic neuritis. The disc is normal in retrobulbar neuritis and swollen if the lesion is anterior (papillitis).",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI: enhancing optic nerve, with or without brain lesions",
      from: [{ id: "demyelination", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows the inflamed nerve lighting up with dye, and whether there are similar patches in the brain.",
        student: "Gadolinium enhancement and high signal in the nerve on fat-suppressed sequences. White matter lesions typical of demyelination raise the likelihood of MS; a clear scan lowers it. Visual evoked potentials show a delayed response.",
      },
      claims: ["EYE-ON-020"],
    },
    {
      id: "recovery",
      kind: "compensation",
      label: "Inflammation settles and vision recovers over weeks",
      from: [{ id: "block", verb: "is partly reversed as", type: "compensates" }],
      why: {
        beginner: "The swelling goes down and the nerve repairs some of its insulation, so sight returns.",
        student: "Resolution of oedema, redistribution of sodium channels along demyelinated axons and partial remyelination restore conduction. Improvement typically starts within a few weeks and continues for months.",
      },
      claims: ["EYE-ON-010"],
    },
    {
      id: "ms",
      kind: "complication",
      label: "Multiple sclerosis; optic atrophy",
      from: [
        { id: "immune", verb: "may recur elsewhere in the nervous system as", type: "risk" },
        { id: "demyelination", verb: "with axon loss leaves", type: "risk" },
      ],
      why: {
        beginner: "The same process can later affect other parts of the brain and spinal cord. The nerve may be left a little pale and thin.",
        student: "Optic neuritis is a common first presentation of MS; the risk is higher when the baseline MRI shows brain lesions. Axonal loss leaves a pale disc (most obvious temporally) and residual deficits in colour and contrast.",
      },
      claims: ["EYE-ON-010"],
    },
  ],
  mindMap: [
    { label: "Typical features", items: ["Age about 20 to 40", "One eye", "Pain on eye movement", "Reduced colour vision", "Central scotoma", "RAPD", "Recovery within weeks"] },
    { label: "Causes", items: ["Idiopathic", "Multiple sclerosis", "NMOSD (aquaporin-4 antibody)", "MOG antibody disease", "Sarcoidosis, lupus", "Infection (syphilis and others)"] },
    { label: "Atypical features", items: ["Both eyes", "No pain", "Very severe loss", "No recovery", "Age over 50", "Marked disc swelling with haemorrhages"] },
    { label: "Differentials", items: ["Ischaemic optic neuropathy, including giant cell arteritis", "Compressive lesion", "Toxic or nutritional (ethambutol, B12 deficiency)", "Leber hereditary optic neuropathy", "Retinal or macular disease"] },
    { label: "Investigations", items: ["MRI brain and orbits with contrast", "Aquaporin-4 and MOG antibodies", "Visual evoked potentials", "Lumbar puncture in selected cases"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loss of vision in one eye developing over hours to days", node: "vision", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Ache behind the eye, worse on eye movement", node: "pain", presents: ["eye-pain-discomfort"] },
      { text: "Colours look dull or washed out in the affected eye", node: "vision" },
      { text: "Vision temporarily worse after exercise or a hot bath", node: "block" },
    ],
    signs: [
      { text: "Reduced visual acuity and colour vision (Ishihara plates, red desaturation)", node: "vision" },
      { text: "Relative afferent pupillary defect", node: "rapd" },
      { text: "Central scotoma on field testing", node: "vision" },
      { text: "Optic disc normal, or mildly swollen; pale weeks later", node: "rapd" },
    ],
    labs: [
      { text: "MRI: enhancement of the optic nerve; periventricular white matter lesions in some", node: "mri" },
      { text: "Delayed visual evoked potential", node: "mri" },
      { text: "Aquaporin-4 or MOG antibodies in atypical cases", node: "immune" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, colour vision, visual fields, swinging torch test and fundoscopy; full neurological examination",
        shows: {
          beginner: "How much sight and colour are affected, the pupil sign, and whether other parts of the nervous system are involved.",
          student: "The diagnosis is clinical. An RAPD localises the problem to the optic nerve. Look for signs of other demyelinating lesions (eye movement disorder, sensory level, pyramidal signs).",
        },
        node: "rapd",
        claims: ["EYE-ON-020"],
      },
      { test: "In anyone over 50: ESR, CRP and questions about headache, jaw claudication and scalp tenderness", shows: "Giant cell arteritis, which causes ischaemic optic neuropathy and must not be missed.", node: "vision", claims: ["EYE-ON-020"] },
    ],
    confirmatory: [
      { test: "MRI of the brain and orbits with gadolinium", shows: "Optic nerve inflammation, exclusion of a compressive lesion, and brain lesions that indicate the risk of multiple sclerosis.", node: "mri", claims: ["EYE-ON-020"] },
    ],
    definitive: [
      { test: "Serum aquaporin-4 and MOG antibodies when features are atypical; bloods for inflammatory, infective and nutritional causes as indicated", shows: "NMOSD or MOG antibody disease, which change treatment and prognosis.", node: "immune", claims: ["EYE-ON-020"] },
      { test: "Lumbar puncture for oligoclonal bands and visual evoked potentials in selected cases", shows: "Supporting evidence of central nervous system demyelination for a diagnosis of MS.", node: "ms", claims: ["EYE-ON-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent referral to ophthalmology (or neurology) for acute visual loss with a relative afferent pupillary defect", claims: ["EYE-ON-020"] },
      { action: "Suspected giant cell arteritis in an older patient: treat as an emergency with high-dose corticosteroids without waiting for tests", claims: ["EYE-ON-020"] },
    ],
    firstLine: [
      { action: "Typical optic neuritis: explain the expected recovery; offer a short course of high-dose methylprednisolone when faster recovery matters (severe loss, pain, poor vision in the other eye, occupational need)", detail: "Steroids shorten the attack but do not improve final visual outcome. Low-dose oral prednisolone alone is not used.", claims: ["EYE-ON-020"] },
      { action: "Advise about driving while vision is reduced, and safety-net for failure to improve", claims: ["EYE-ON-020"] },
    ],
    definitive: [
      { action: "Neurology follow-up with the MRI result; discuss the risk of multiple sclerosis honestly; start disease-modifying treatment when MS is diagnosed", claims: ["EYE-ON-001", "EYE-ON-020"] },
    ],
    escalation: [
      { action: "Atypical, severe or bilateral attacks, or positive aquaporin-4 or MOG antibodies: prompt high-dose steroids, plasma exchange if there is no response, and long-term immunosuppression under specialist care", claims: ["EYE-ON-020"] },
      { action: "No recovery after several weeks or continuing progression: reconsider the diagnosis and re-image for compression or infiltration", claims: ["EYE-ON-020"] },
    ],
  },
  reasoning: [
    { answer: "Myelinated ganglion cell axons carry vision and the pupillary light signal from the eye to the brain." },
    { answer: "Immune-mediated inflammation strips myelin from a segment of the optic nerve." },
    { answer: "Conduction slows and blocks; the inflamed sheath hurts on movement; some axons are lost." },
    { answer: "A young adult with painful loss of vision and colour in one eye over days, an RAPD and often a normal disc." },
    { answer: "Ischaemic optic neuropathy (including giant cell arteritis), compression, NMOSD and MOG antibody disease, toxic, nutritional and hereditary optic neuropathy, retinal detachment or macular disease, acute glaucoma." },
    { answer: "Age over 50, no pain, both eyes, profound loss, or no recovery: not typical, look for another cause urgently." },
    { answer: "Confirm with MRI, let typical attacks recover (steroids only speed this), and identify MS or antibody-mediated disease for long-term treatment." },
    { answer: "Atypical features or positive antibodies call for more aggressive early treatment and different long-term therapy." },
  ],
  twist: {
    change: "The patient is 74. The loss of vision was sudden and painless on waking, the disc is pale and swollen, and she has had headaches and jaw pain when chewing for a fortnight.",
    consequence: "This is ischaemic optic neuropathy from giant cell arteritis, not optic neuritis. High-dose corticosteroids are given at once to protect the other eye, with urgent inflammatory markers and specialist assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with optic neuritis has a relative afferent pupillary defect even though both pupils are equal in size in room light.",
      prompt: "Trace the light reflex from each eye and compare the signals.",
      keyPoints: ["Afferent limb runs in the optic nerve", "Each eye drives both pupils equally via bilateral midbrain connections", "Demyelination weakens the signal from the affected eye", "Swinging the light to that eye makes both pupils dilate"],
      model: "The light reflex has an afferent limb in each optic nerve and a bilateral efferent output, so either eye constricts both pupils and they stay equal. Demyelination weakens the afferent signal from the affected eye. When the torch swings from the good eye to the affected eye, the midbrain receives less input than a moment before and both pupils dilate.",
      rule: "RAPD compares the two optic nerves.",
    },
    q2: {
      kind: "recognition",
      stem: "A 32-year-old woman has four days of blurred vision in the right eye, pain when looking sideways and red objects that look pale. The eye is white, there is a right RAPD and the disc is normal.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Young adult", "Subacute unilateral loss", "Pain on eye movement", "Reduced colour vision with RAPD and normal disc"],
      model: "Optic neuritis (retrobulbar): painful subacute loss of vision and colour in one eye with an RAPD and a normal disc.",
      answerLabel: "Optic neuritis",
      rule: "Painful eye movement plus faded red: optic neuritis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 27-year-old has typical unilateral optic neuritis and asks whether she will develop multiple sclerosis.",
      lead: "Which investigation best informs that risk?",
      options: [
        { text: "MRI of the brain with contrast", why: "Correct. Demyelinating brain lesions on the baseline scan are the strongest predictor of later MS." },
        { text: "CT of the head", why: "Insensitive for demyelinating lesions.", errorType: "knowledge" },
        { text: "Visual evoked potentials", why: "Confirm slowed optic nerve conduction but say little about lesions elsewhere.", errorType: "discrimination" },
        { text: "ESR and CRP", why: "Screen for giant cell arteritis in older patients; not a predictor of MS.", errorType: "application" },
        { text: "Fluorescein angiography", why: "Images the retinal circulation, not the brain or optic nerve.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "MRI confirms optic nerve inflammation and shows whether there are other demyelinating lesions, which stratifies the risk of MS.",
      rule: "Optic neuritis: MRI the brain.",
    },
    q4: {
      kind: "management",
      stem: "A patient with typical optic neuritis asks what intravenous methylprednisolone will do for her eyesight.",
      lead: "Which statement is accurate?",
      options: [
        { text: "It speeds recovery but does not change the final visual outcome", why: "Correct. This is the standard teaching on steroids in typical optic neuritis." },
        { text: "It is needed to prevent permanent blindness", why: "Typical attacks recover well without treatment.", errorType: "knowledge" },
        { text: "It prevents multiple sclerosis in the long term", why: "It does not alter the long-term risk of MS.", errorType: "mechanism" },
        { text: "It works as well as low-dose oral prednisolone", why: "Low-dose oral prednisolone alone is not recommended.", errorType: "application" },
        { text: "It should be delayed until vision has stopped improving", why: "If used, it is given early in the attack.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In typical demyelinating optic neuritis, high-dose steroids shorten the attack; final acuity is similar with or without them.",
      rule: "Steroids: faster, not better.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 38-year-old has severe loss of vision in both eyes over a week with little pain. Three weeks after high-dose steroids there is almost no recovery. MRI shows inflammation along a long length of both optic nerves.",
      lead: "Which test is most likely to give the diagnosis?",
      options: [
        { text: "Serum aquaporin-4 antibody", why: "Correct. Bilateral, severe, long-segment optic neuritis with poor recovery suggests NMOSD." },
        { text: "Oligoclonal bands in cerebrospinal fluid", why: "Support MS, which rarely gives this picture.", errorType: "discrimination" },
        { text: "Temporal artery biopsy", why: "For giant cell arteritis, which affects older patients.", errorType: "application" },
        { text: "Serum vitamin B12", why: "Nutritional neuropathy is gradual and painless and does not enhance on MRI.", errorType: "discrimination" },
        { text: "Intraocular pressure", why: "Glaucoma does not cause this presentation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Atypical optic neuritis needs antibody testing: aquaporin-4 (NMOSD) and MOG. The result changes acute and long-term treatment.",
      rule: "Bilateral, severe, no recovery: test the antibodies.",
    },
  },
  levels: {
    "Autoimmune attack on optic nerve myelin": { beginner: "The immune system attacks the nerve's insulation" },
    "Inflammation and demyelination of the optic nerve": { beginner: "The nerve swells and loses insulation" },
    "Conduction slows and fails": { beginner: "Signals slow down or stop" },
    "Vision in one eye fades over days; colours look washed out": { beginner: "Sight and colours fade in one eye" },
    "Pain on eye movement": { beginner: "It hurts to move the eye" },
    "Relative afferent pupillary defect; disc normal or swollen": { beginner: "The pupil reacts poorly on that side" },
    "MRI: enhancing optic nerve, with or without brain lesions": { beginner: "A scan shows the inflamed nerve" },
    "Inflammation settles and vision recovers over weeks": { beginner: "Sight returns over weeks" },
    "Multiple sclerosis; optic atrophy": { beginner: "It may be a first sign of multiple sclerosis" },
  },
  enquiry: {
    opening: "Steroids calm the inflammation and vision comes back sooner, yet months later the treated and untreated eyes see about the same.",
    questions: [
      {
        question: "Why would a treatment that speeds recovery not improve the final result?",
        status: "debated",
        answer: {
          beginner: "Much of the early loss of sight comes from swelling and blocked signals, which recover anyway. Steroids clear the swelling faster. The lasting loss comes from nerve fibres that have died, and steroids given in the usual way do not seem to save them.",
          student: "Acute visual loss is largely conduction block from inflammation and oedema, which is reversible with or without treatment. Final outcome depends on axonal loss. In typical optic neuritis, steroid treatment shortens the attack without a clear effect on long-term acuity.",
          advanced: "One explanation is that axonal injury is determined early, before patients are usually treated; whether very early treatment protects axons is not established. The conclusion also comes from typical demyelinating optic neuritis and should not be carried over to aquaporin-4 or MOG antibody disease, where delay in treatment is associated with worse outcome. Drugs intended to protect axons or promote remyelination remain under study.",
        },
        discriminate: "If timing were the explanation, patients treated within the first day or two should keep a thicker nerve fibre layer on optical coherence tomography than those treated later.",
        limits: "Letter-chart acuity is an insensitive outcome; the people studied mostly had typical optic neuritis treated days after onset.",
        claims: ["EYE-ON-010", "EYE-ON-020"],
      },
    ],
  },
  sources: [S.ng220, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-ON-010", text: "Myelination and anatomy of the optic nerve and the pupillary light reflex; inflammatory demyelination, conduction block and Uhthoff phenomenon; typical age and sex distribution; clinical features (pain on eye movement, dyschromatopsia, central scotoma, relative afferent pupillary defect, normal disc in about two-thirds); time course of loss and recovery; association with multiple sclerosis; aquaporin-4 and MOG antibody disease; optic atrophy; differential diagnosis; effect of corticosteroids on speed of recovery but not final outcome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-ON-001", text: "NG220: do not suspect MS from fatigue, depression, dizziness or vague sensory symptoms alone; confirm a neurological episode, exclude commoner causes and refer to a consultant neurologist; diagnose with history, examination, MRI and laboratory findings using the 2024 revised McDonald criteria; refer isolated optic neuritis to neurology. Relapse: new or worsening symptoms over 24 hours after stability without infection; exclude UTI and chest infection; not a relapse beyond 3 months; treat disabling relapses within 14 days with oral methylprednisolone 0.5 g daily for 5 days, IV 1 g daily for 3 to 5 days if oral fails or admission needed; no lower doses, no home supply. Fatigue: look for other causes, self-management, exercise, consider amantadine or modafinil via a specialist; no vitamin B12 injections or hyperbaric oxygen. Spasticity: oral baclofen first, gabapentin second, combination, then specialist team. Oscillopsia: gabapentin then memantine. Encourage exercise; annual comprehensive review including bone health. Disease-modifying treatment follows NICE technology appraisals.", source: "nice-ng220", locator: "Recommendations 1.1.3 to 1.1.9, 1.4.1, 1.5.3 to 1.5.35, 1.6.1 to 1.6.10, 1.7.1 to 1.7.10, 1.8.1", review: "unreviewed" },
    { id: "EYE-ON-020", text: "Clinical assessment with acuity, colour vision, fields, swinging torch test and fundoscopy; inflammatory markers and emergency steroids for suspected giant cell arteritis in older patients; MRI of brain and orbits with gadolinium; aquaporin-4 and MOG antibody testing for atypical features; lumbar puncture and visual evoked potentials in selected cases; urgent ophthalmology or neurology referral; high-dose methylprednisolone to speed recovery and avoidance of low-dose oral prednisolone alone; driving advice; neurology follow-up and disease-modifying treatment for multiple sclerosis; plasma exchange and immunosuppression for antibody-mediated disease; re-evaluation when there is no recovery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
