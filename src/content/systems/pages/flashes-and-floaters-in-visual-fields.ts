import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Flashes and floaters: how vitreous changes and retinal traction produce floaters and photopsia, and how to separate
 * benign posterior vitreous detachment from retinal tear and detachment, vitreous haemorrhage, inflammation and
 * migraine aura. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const flashesAndFloatersInVisualFields: TopicPage = {
  slug: "flashes-and-floaters-in-visual-fields",
  vignette: {
    text:
      "A 58-year-old woman who is very short-sighted noticed brief flashes of light at the edge of her right visual field two days ago, followed by a cobweb-like floater. This morning she saw a sudden shower of black dots, and over the last few hours a dark shadow has crept up from the bottom of her vision in that eye. Visual acuity is 6/9 in the right eye and 6/6 in the left. She has no pain and the eye is white.",
    question: "What is happening in her eye, and how urgent is it?",
    reveal:
      "A rhegmatogenous retinal detachment. The vitreous gel separated from the retina (posterior vitreous detachment), pulled a hole in it, and fluid has passed through the tear to lift the retina off, causing a spreading shadow. A shadow from below starts in the upper retina. Short sight is a risk factor. She needs same-day ophthalmology: while the macula is still attached and central vision preserved, prompt surgery gives the best chance of keeping it.",
  },
  summary: {
    beginner:
      "Floaters are small specks or threads that drift across your vision; flashes are brief sparks of light. Both often happen as the jelly inside the eye shrinks with age. Usually this is harmless, but it can tear the seeing layer at the back of the eye. A sudden shower of new floaters, a dark curtain or blurred vision means it needs checking the same day.",
    student:
      "Most new flashes and floaters in middle age are due to posterior vitreous detachment (PVD): the liquefying vitreous separates from the retina, and traction where it is still attached stimulates photoreceptors (flashes). PVD can tear the retina, and fluid through the tear causes rhegmatogenous retinal detachment. Red flags: a shower of floaters, a curtain or shadow, reduced acuity, and risk factors (high myopia, previous cataract surgery, trauma, previous detachment or family history). Other causes are vitreous haemorrhage (proliferative diabetic retinopathy, vein occlusion), posterior uveitis or vitritis, and migraine aura, which is binocular and visual-cortical. Urgent dilated fundoscopy by an eye specialist is the key test.",
    advanced:
      "Symptoms do not reliably separate an uncomplicated PVD from one with a tear, which is why new symptoms are examined promptly; pigment cells in the anterior vitreous ('tobacco dust') and vitreous haemorrhage raise the probability of a tear. Detachments enlarge under gravity, so the location of the break predicts how fast the macula is threatened.",
  },
  normal: {
    beginner: "The eye is filled with a clear jelly that sits against the seeing layer at the back.",
    student:
      "The vitreous is a collagen and hyaluronic acid gel attached most firmly at the vitreous base, the optic disc, the macula and along retinal vessels. The neurosensory retina is held against the pigment epithelium by pump function and the vitreous. Photoreceptors signal only light, so any stimulus, including mechanical traction, is perceived as light.",
    advanced: "With age the gel liquefies (syneresis) and collagen fibres clump, casting shadows on the retina as floaters; this happens earlier in myopic eyes.",
  },
  keyPoints: [
    "Flashes come from traction on the retina; floaters from vitreous opacities, blood or pigment.",
    "A shower of floaters, a curtain or shadow, or reduced vision with flashes: same-day ophthalmology for retinal tear or detachment.",
    "High myopia, previous cataract surgery, trauma or previous detachment raise the risk.",
    "Zigzag flashes in both eyes lasting under an hour, followed by headache: migraine aura.",
    "Floaters in a person with diabetes may be a vitreous haemorrhage from proliferative retinopathy.",
  ],
  mechanism: [
    {
      id: "vit",
      kind: "trigger",
      label: "A clear gel fills the eye and touches a light-only retina",
      why: {
        beginner: "The eye's jelly is clear and the retina only knows how to signal light.",
        student: "Anything that casts a shadow in the vitreous is seen as a floater; anything that tugs on photoreceptors is seen as a flash. Flashes in one eye point to the retina; flashes in both visual fields point to the visual cortex.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "pvd",
      kind: "process",
      label: "Vitreous liquefies and peels off the retina (posterior vitreous detachment)",
      from: [{ id: "vit", verb: "changes when", type: "causes" }],
      why: {
        beginner: "With age the jelly becomes watery and pulls away from the back of the eye.",
        student: "Liquefied vitreous collapses forward; the ring of attachment at the disc may be seen as a large ring-shaped floater. Traction at adherent points stimulates photoreceptors, producing flashes, often noticed in dim light.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Traction tears the retina and fluid lifts it off (retinal detachment)",
      from: [{ id: "pvd", verb: "can cause", type: "causes" }],
      predict: "If a shadow starts at the top of the visual field, where in the retina has the detachment begun?",
      why: {
        beginner: "The jelly pulls a hole in the retina, and fluid seeps under it and peels it away.",
        student: "A tear releases pigment and sometimes blood into the vitreous. Liquid vitreous then passes through the break, separating the neurosensory retina from the pigment epithelium (rhegmatogenous detachment). The detached retina stops working, giving a field defect opposite its position.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "haem",
      kind: "process",
      label: "Bleeding into the vitreous (new vessels, vein occlusion, tear)",
      from: [{ id: "vit", verb: "is clouded when", type: "causes" }],
      why: {
        beginner: "Fragile blood vessels bleed into the jelly, causing many dark spots or a sudden fog.",
        student: "Proliferative diabetic retinopathy and retinal vein occlusion grow fragile new vessels that bleed into the vitreous; a tear can tear a vessel. Inflammation (posterior uveitis, endophthalmitis) fills the vitreous with cells, also causing floaters.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "migr",
      kind: "process",
      label: "Spreading cortical activity produces aura (migraine)",
      from: [{ id: "vit", verb: "is mimicked when", type: "causes" }],
      why: {
        beginner: "In migraine the brain itself creates shimmering zigzag lights in both eyes, which fade within an hour.",
        student: "Cortical spreading depolarisation in the occipital cortex gives positive phenomena (scintillating zigzags) that drift across the field of both eyes, usually lasting 5 to 60 minutes, often followed by headache. Persistent or new aura in an older person needs consideration of a vascular cause.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "floaters",
      kind: "symptom",
      label: "New floaters and flashes in one eye, sometimes a sudden shower",
      from: [
        { id: "pvd", verb: "is felt as", type: "causes" },
        { id: "tear", verb: "is felt as", type: "causes" },
        { id: "haem", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Spots, threads or cobwebs drift as the eye moves, and brief flashes appear at the edge of vision.",
        student: "A single ring or cobweb floater fits PVD; a shower of many dots suggests pigment or blood from a tear or haemorrhage. Flashes from traction are brief, in one eye, and in the peripheral field.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "curtain",
      kind: "symptom",
      label: "A curtain or shadow spreading across the field",
      from: [{ id: "tear", verb: "progresses to", type: "causes" }],
      why: {
        beginner: "A dark shadow creeps in from one edge of vision as the retina peels away.",
        student: "The field defect enlarges as the detachment spreads; central vision falls when the macula detaches. A relative afferent pupillary defect appears with large detachments.",
      },
      claims: ["EYP-FLF-010"],
    },
    {
      id: "fundus",
      kind: "lab",
      label: "Dilated fundoscopy shows tear, detachment, blood or pigment",
      from: [
        { id: "tear", verb: "is shown by", type: "reveals" },
        { id: "haem", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "An eye specialist widens the pupil with drops and looks at the whole retina.",
        student: "Slit-lamp and indirect ophthalmoscopy with scleral indentation find peripheral tears; pigment in the anterior vitreous suggests a tear. B-scan ultrasound shows a detachment when blood hides the view.",
      },
      claims: ["EYP-FLF-020"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Macula detaches and central vision is lost",
      from: [{ id: "tear", verb: "can lead to", type: "risk" }],
      why: "Once the macula detaches, photoreceptors starve of their supply from the choroid; even after successful repair, central acuity often does not fully return. Untreated detachments progress to total detachment and blindness in that eye.",
      claims: ["EYP-FLF-010"],
    },
  ],
  mindMap: [
    { label: "Vitreous", items: ["Posterior vitreous detachment", "Age-related vitreous syneresis", "Asteroid hyalosis"] },
    { label: "Retinal", items: ["Retinal tear", "Rhegmatogenous retinal detachment"] },
    { label: "Blood and inflammation", items: ["Vitreous haemorrhage (proliferative diabetic retinopathy, vein occlusion)", "Posterior uveitis", "Endophthalmitis after surgery or injection"] },
    { label: "Neurological", items: ["Migraine aura", "Occipital ischaemia or seizure"] },
    { label: "Risk factors", items: ["High myopia", "Previous cataract surgery", "Eye trauma", "Previous or family history of detachment"] },
    { label: "Red flags", items: ["Shower of floaters", "Curtain or shadow", "Reduced acuity", "RAPD", "Flashes with a field defect"] },
    { label: "Key tests", items: ["Visual acuity", "Confrontation fields", "Red reflex", "Dilated fundoscopy by an eye specialist", "B-scan ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Brief flashes at the edge of vision in one eye, often in dim light", node: "pvd" },
      { text: "A ring or cobweb floater that moves with the eye", node: "floaters" },
      { text: "A sudden shower of many black dots", node: "floaters" },
      { text: "A dark curtain or shadow spreading across the vision", node: "curtain", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Shimmering zigzag lights in both eyes for 20 to 30 minutes, then headache", node: "migr", presents: ["headache"] },
    ],
    signs: [
      { text: "Reduced acuity or a field defect on confrontation", node: "curtain" },
      { text: "Dull or absent red reflex with vitreous haemorrhage", node: "haem", presents: ["loss-of-red-reflex"] },
      { text: "Relative afferent pupillary defect in a large detachment", node: "loss" },
      { text: "Pigment cells in the anterior vitreous on slit lamp", node: "fundus" },
    ],
    labs: [
      { text: "Retinal break or detachment on dilated examination", node: "fundus", claims: ["EYP-FLF-020"] },
      { text: "Detached retina on B-scan when the view is obscured", node: "fundus", claims: ["EYP-FLF-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity in each eye, confrontation visual fields, pupils and red reflex",
        shows: {
          beginner: "Checks central and side vision and looks for signs of a detached retina or blood in the eye.",
          student: "A field defect, reduced acuity or RAPD suggests detachment; a poor red reflex suggests haemorrhage. Normal findings do not exclude a tear.",
        },
        node: "curtain",
        claims: ["EYP-FLF-020"],
      },
      { test: "History of one eye or both, duration, pattern of floaters, myopia, surgery, trauma and diabetes", shows: "Separates monocular retinal causes from binocular cortical aura and identifies risk.", node: "floaters", claims: ["EYP-FLF-001", "EYP-FLF-020"] },
    ],
    confirmatory: [
      { test: "Urgent dilated fundoscopy by an eye specialist (slit lamp, indirect ophthalmoscopy)", shows: "PVD, retinal tear, detachment and whether the macula is on or off.", node: "fundus", claims: ["EYP-FLF-001", "EYP-FLF-020"] },
    ],
    definitive: [
      { test: "B-scan ultrasound when vitreous haemorrhage hides the retina; optical coherence tomography of the macula", shows: "Hidden detachment; macular status.", node: "fundus", claims: ["EYP-FLF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "New flashes or floaters with a curtain, reduced vision or a shower of floaters: same-day referral to eye services", claims: ["EYP-FLF-001"] },
      { action: "New flashes or floaters without red flags: prompt assessment by an eye specialist or optometrist within the local urgent pathway, with clear safety-netting", claims: ["EYP-FLF-001", "EYP-FLF-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated PVD: explain, reassure that floaters usually become less noticeable, and safety-net to return the same day with a shower of floaters, curtain or blurred vision", claims: ["EYP-FLF-020"] },
      { action: "Retinal tear without detachment: laser retinopexy or cryotherapy to seal the tear", claims: ["EYP-FLF-020"] },
    ],
    definitive: [
      { action: "Retinal detachment: surgical repair (vitrectomy, scleral buckle or pneumatic retinopexy), most urgent while the macula is still attached", claims: ["EYP-FLF-001", "EYP-FLF-020"] },
      { action: "Vitreous haemorrhage: treat the cause (for example retinal laser for proliferative diabetic retinopathy); vitrectomy if it does not clear", claims: ["EYP-FLF-020"] },
    ],
    escalation: [
      { action: "Macula-on detachment: emergency vitreoretinal referral; binocular aura with persistent deficit or atypical features: assess for stroke or other neurological cause", claims: ["EYP-FLF-020"] },
    ],
  },
  reasoning: [
    { answer: "A clear vitreous gel lies against a retina that signals light only; it is firmly attached at the base, disc, macula and vessels." },
    { answer: "The gel liquefies and peels away, and traction can tear the retina; blood or inflammatory cells can cloud the gel; the visual cortex can generate aura." },
    { answer: "Floaters and flashes; a tear lets fluid detach the retina, causing a spreading field defect and, if the macula detaches, loss of central vision." },
    { answer: "One eye or both, onset, type of floaters, flashes, curtain, acuity, myopia, previous surgery or trauma, diabetes and headache." },
    { answer: "Common: posterior vitreous detachment, migraine aura. Dangerous: retinal tear, retinal detachment, vitreous haemorrhage, posterior uveitis or endophthalmitis, occipital ischaemia." },
    { answer: "Shower of floaters, curtain or shadow, reduced acuity, RAPD, flashes with a field defect, recent eye surgery or injection." },
    { answer: "Assess acuity and fields, send red flags the same day, have every new symptom examined promptly with dilated fundoscopy, seal tears and repair detachments." },
    { answer: "Macular status sets surgical urgency; diabetes or vein occlusion redirects to the cause of bleeding; binocular symptoms redirect to neurology." },
  ],
  twist: {
    change: "Instead, a 30-year-old woman describes a shimmering zigzag line that appeared in both eyes, grew over 20 minutes and faded, followed by a throbbing headache. Her eye examination is normal.",
    consequence: "Migraine with aura, a cortical phenomenon. No urgent eye referral is needed; discuss migraine management, and consider contraception choices, since migraine with aura affects the safety of combined hormonal contraception.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why posterior vitreous detachment causes flashes of light even though no light is present.",
      prompt: "What does a photoreceptor do when it is pulled?",
      keyPoints: ["Vitreous liquefies with age", "Gel separates but stays stuck at points", "Traction pulls on the retina", "Photoreceptors respond to mechanical stimulus", "Brain interprets any signal as light"],
      model: "As the vitreous liquefies and peels away, it remains adherent at some points and pulls on the retina as the eye moves. Photoreceptors can only signal light, so mechanical traction is perceived as a brief flash, usually in the peripheral field and more noticeable in dim light.",
      rule: "Traction on the retina is seen as light.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old man had cataract surgery last year. For 3 days he has had flashes and floaters in his left eye, and today a grey shadow is spreading from the side of his vision.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Previous cataract surgery is a risk factor", "Flashes and floaters", "Spreading shadow", "Field loss from detached retina", "Rhegmatogenous retinal detachment"],
      model: "Rhegmatogenous retinal detachment. Same-day ophthalmology referral; urgent surgery, especially if the macula is still attached.",
      answerLabel: "Retinal detachment",
      rule: "Flashes, floaters and a curtain: retinal detachment.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 66-year-old woman with long-standing poorly controlled type 2 diabetes has a sudden painless shower of dark floaters in her right eye, then hazy vision. There were no flashes. The red reflex is dull.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Vitreous haemorrhage from proliferative diabetic retinopathy", why: "Correct. New vessels bleed into the vitreous, dulling the red reflex." },
        { text: "Uncomplicated posterior vitreous detachment", why: "Would not dull the red reflex and usually comes with flashes.", errorType: "reading" },
        { text: "Migraine aura", why: "Binocular, positive phenomena, resolves within an hour.", errorType: "discrimination" },
        { text: "Acute angle closure", why: "Painful red eye with haloes, not floaters.", errorType: "knowledge" },
        { text: "Cataract", why: "Develops gradually and does not cause sudden floaters.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In diabetes, sudden floaters and a dull red reflex suggest bleeding from new vessels; B-scan excludes an underlying detachment.",
      rule: "Diabetes plus sudden floaters: think vitreous haemorrhage.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old short-sighted man has 1 day of new floaters and flashes in one eye. Acuity and confrontation fields are normal.",
      lead: "What is the key investigation?",
      options: [
        { text: "Prompt dilated fundal examination by an eye specialist", why: "Correct. Symptoms alone cannot exclude a retinal tear." },
        { text: "MRI brain", why: "Monocular symptoms point to the eye, not the brain.", errorType: "application" },
        { text: "No examination needed if acuity is normal", why: "A tear can be present with normal acuity and fields.", errorType: "threshold" },
        { text: "ESR and CRP", why: "Giant cell arteritis causes sudden visual loss, not flashes and floaters.", errorType: "knowledge" },
        { text: "Undilated direct ophthalmoscopy in primary care only", why: "Cannot see the peripheral retina where tears occur.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Peripheral tears need a dilated view with indirect ophthalmoscopy; treating a tear early prevents detachment.",
      rule: "New flashes and floaters: dilate and look.",
    },
    q5: {
      kind: "management",
      stem: "A 60-year-old woman has a superior retinal detachment in her left eye. Her central vision is still 6/6 and the macula is attached.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Urgent vitreoretinal surgery", why: "Correct. Repair before the macula detaches preserves central vision." },
        { text: "Routine outpatient review in 6 weeks", why: "The detachment can spread to the macula within hours to days.", errorType: "threshold" },
        { text: "Laser retinopexy alone", why: "Laser seals tears; it does not reattach an established detachment.", errorType: "knowledge" },
        { text: "Topical steroid drops", why: "No role in rhegmatogenous detachment.", errorType: "knowledge" },
        { text: "Reassure that floaters settle", why: "Appropriate for uncomplicated PVD only.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A macula-on detachment, especially a superior one that gravity will spread downwards, is a surgical emergency.",
      rule: "Macula on: operate soon.",
      safetyCritical: true,
    },
  },
  levels: {
    "A clear gel fills the eye and touches a light-only retina": { beginner: "Clear jelly against the retina" },
    "Vitreous liquefies and peels off the retina (posterior vitreous detachment)": { beginner: "The jelly pulls away" },
    "Traction tears the retina and fluid lifts it off (retinal detachment)": { beginner: "The retina tears and peels off" },
    "Bleeding into the vitreous (new vessels, vein occlusion, tear)": { beginner: "Blood in the jelly" },
    "Spreading cortical activity produces aura (migraine)": { beginner: "The brain makes zigzag lights" },
    "New floaters and flashes in one eye, sometimes a sudden shower": { beginner: "New spots and flashes" },
    "A curtain or shadow spreading across the field": { beginner: "A dark curtain across vision" },
    "Dilated fundoscopy shows tear, detachment, blood or pigment": { beginner: "A specialist looks at the retina" },
    "Macula detaches and central vision is lost": { beginner: "Central vision can be lost" },
  },
  enquiry: {
    opening: "Almost everyone develops a posterior vitreous detachment eventually, yet only a minority tear their retina.",
    questions: [
      {
        question: "Why does posterior vitreous detachment tear the retina in some people but not others?",
        status: "emerging",
        answer: {
          beginner: "In some eyes the jelly is stuck more firmly in places, or the retina is thinner, so it tears instead of letting go cleanly.",
          student: "Tears happen where the vitreous is abnormally adherent, such as at lattice degeneration, or where the gel separates before it has fully liquefied, so traction is strong. Myopic eyes have thinner peripheral retina and earlier vitreous change.",
          advanced: "The idea of 'anomalous PVD', where gel liquefaction and weakening of vitreoretinal adhesion are out of step, explains many complications; how to measure that mismatch in an individual eye before a tear occurs is not yet established.",
        },
        discriminate: "Can imaging of the vitreoretinal interface predict which eyes will tear during PVD?",
        limits: "Studies are mostly cross-sectional and follow people only after symptoms start.",
        claims: ["EYP-FLF-010"],
      },
    ],
  },
  sources: [S.cksRD, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-FLF-010", text: "Vitreous structure and attachments; syneresis and posterior vitreous detachment; traction-induced photopsia; retinal tear and rhegmatogenous detachment with field loss opposite the detachment; vitreous haemorrhage from new vessels; migraine aura from cortical spreading depolarisation; risk factors; macular detachment and central vision loss; anomalous posterior vitreous detachment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-FLF-001", text: "Retinal detachment separates the neurosensory retina from the pigment epithelium: rhegmatogenous (most common, from a tear as the vitreous separates), exudative and tractional (proliferative diabetic retinopathy). Incidence about 10 to 15 per 100,000 a year. Risk factors: myopia, family history, trauma, cataract surgery, proliferative diabetic retinopathy. Untreated symptomatic detachment leads to permanent visual loss; repair before the macula detaches reduces the risk. Suspect with new floaters or flashes, sudden painless progressive field loss or reduced, blurred or distorted vision. With signs of sight-threatening disease (field loss, reduced acuity, fundal signs of detachment or vitreous haemorrhage): same-day referral to an ophthalmologist with retinal expertise. Without them: urgent review within 24 hours by someone competent in slit-lamp and indirect ophthalmoscopy. Advise on driving, warning signs and eye protection in at-risk sports.", source: "nice-cks-retinal-detachment", locator: "CKS Retinal detachment: Summary", review: "unreviewed" },
    { id: "EYP-FLF-020", text: "Acuity, confrontation fields, pupils and red reflex; history of monocular versus binocular symptoms and risk factors; urgent dilated fundoscopy by an eye specialist; B-scan ultrasound and optical coherence tomography; same-day referral with red flags and prompt assessment otherwise; reassurance and safety-netting for uncomplicated PVD; laser retinopexy or cryotherapy for tears; surgical repair of detachment with urgency set by macular status; treatment of the cause of vitreous haemorrhage; neurological assessment for atypical aura; combined hormonal contraception caution in migraine with aura. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
