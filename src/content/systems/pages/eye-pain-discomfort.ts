import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Eye pain and discomfort: how the trigeminal supply of the cornea, uvea, sclera and orbit produces surface,
 * deep and orbital pain, and how to separate sight-threatening causes (acute angle closure, keratitis, scleritis,
 * uveitis, optic neuritis, orbital cellulitis, giant cell arteritis) from minor surface irritation. Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been checked
 * against UK guidance.
 */
export const eyePainDiscomfort: TopicPage = {
  slug: "eye-pain-discomfort",
  vignette: {
    text:
      "A 26-year-old man who wears monthly soft contact lenses, and often sleeps in them, has had 2 days of increasing pain in his left eye. He cannot bear bright light and his vision is blurred. The eye is red all round the cornea, and there is a small white spot on the cornea with a hazy surrounding area. He has been using an old bottle of antibiotic drops from a previous infection.",
    question: "What is causing his eye pain, and what should happen first?",
    reveal:
      "Microbial keratitis (an infected corneal ulcer), strongly linked to contact lens wear, especially overnight wear and poor lens hygiene. Pain, photophobia, reduced vision and a white corneal infiltrate are the warning pattern. He needs same-day ophthalmology review for corneal scrapes and intensive topical antibiotics; the lenses and case should be kept for culture and he must stop wearing lenses. Untreated, the ulcer can scar the cornea or perforate.",
  },
  summary: {
    beginner:
      "The front of the eye is one of the most sensitive parts of the body, so a scratch or a speck of grit hurts a lot. A deep ache, pain with bright light, or blurred vision is more worrying than grittiness alone, because it can mean infection, inflammation inside the eye or a sudden rise in eye pressure.",
    student:
      "Sort eye pain by depth. Surface pain (gritty, foreign body sensation): dry eye, blepharitis, conjunctivitis, corneal abrasion, foreign body, keratitis. Deep pain with photophobia: anterior uveitis, scleritis, acute angle closure. Pain on eye movement or behind the eye: optic neuritis, orbital cellulitis. Referred pain: giant cell arteritis (GCA), migraine, cluster headache, sinusitis, shingles in the ophthalmic division of the trigeminal nerve. Red flags are reduced visual acuity, photophobia, a fixed or irregular pupil, a corneal opacity, contact lens wear, chemical or high-velocity injury, and severe pain with headache or vomiting.",
    advanced:
      "Pain severity tracks corneal nerve density more than threat to sight: a small abrasion can be agonising, while a herpetic keratitis with reduced corneal sensation may hurt little. Relief of pain with a topical anaesthetic suggests a surface cause, but topical anaesthetics must never be given for home use because they slow healing and mask injury.",
  },
  normal: {
    beginner: "The clear front window of the eye is packed with nerve endings that make you blink and water at the slightest touch.",
    student:
      "The cornea is supplied by the ophthalmic division of the trigeminal nerve and has one of the highest densities of free nerve endings in the body. The iris, ciliary body, sclera and orbit are also supplied by trigeminal branches. Ciliary muscle spasm in intraocular inflammation causes deep aching and photophobia.",
    advanced: "Light-induced pain in uveitis is thought to arise from iris and ciliary body movement as the pupil reacts, and from trigeminal links with the light reflex pathway; photophobia from surface disease is mediated more directly by corneal nociceptors.",
  },
  keyPoints: [
    "Check visual acuity in every painful eye, and record it.",
    "Contact lens wearer with a painful red eye: microbial keratitis until proven otherwise; same-day eye review.",
    "Painful red eye with haloes, a fixed mid-dilated pupil and vomiting: acute angle closure, an emergency.",
    "Pain on eye movement with reduced vision and colour desaturation: think optic neuritis.",
    "Never give topical anaesthetic drops to take home, and avoid topical steroids unless an eye specialist advises them.",
  ],
  mechanism: [
    {
      id: "fibres",
      kind: "trigger",
      label: "Trigeminal nerve endings in cornea, uvea, sclera and orbit",
      why: {
        beginner: "The eye has many pain nerves, especially on its clear front surface.",
        student: "Corneal free nerve endings respond to touch, drying, chemicals and inflammation; deeper pain arises from ciliary muscle spasm, scleral inflammation, stretched tissues and orbital structures, all carried by the trigeminal nerve.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "surface",
      kind: "process",
      label: "Ocular surface damaged (abrasion, foreign body, keratitis, dry eye)",
      from: [{ id: "fibres", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "A scratch, a speck of grit, infection or dryness irritates the clear window of the eye.",
        student: "Epithelial loss exposes corneal nerves. Infection (bacterial, often with contact lenses; herpes simplex; Acanthamoeba) adds inflammation and stromal infiltrate. Dry eye and blepharitis give chronic grittiness.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "uvea",
      kind: "process",
      label: "Inflammation inside the eye or of the sclera (uveitis, scleritis)",
      from: [{ id: "fibres", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "The coloured part of the eye or the white outer wall becomes inflamed, giving a deep ache.",
        student: "Anterior uveitis inflames the iris and ciliary body, causing ciliary spasm, photophobia and a small pupil; it is associated with HLA-B27 conditions, sarcoidosis and inflammatory bowel disease. Scleritis gives severe boring pain that wakes the person and is linked to rheumatoid arthritis and vasculitis.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "iop",
      kind: "process",
      label: "Aqueous outflow blocked and eye pressure rises (acute angle closure)",
      from: [{ id: "fibres", verb: "are stimulated when", type: "causes" }],
      predict: "Why might an attack of angle closure start in a dark room or after dilating drops?",
      why: {
        beginner: "Fluid inside the eye cannot drain, so the pressure climbs fast and the eye becomes hard and very painful.",
        student: "In a narrow-angled eye (often long-sighted, older, female or of East Asian heritage), mid-dilation pushes the peripheral iris against the trabecular meshwork, blocking outflow. Pressure rises sharply, the cornea swells and the optic nerve is damaged.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "orbit",
      kind: "process",
      label: "Optic nerve or orbit inflamed, or pain referred (optic neuritis, orbital cellulitis, GCA)",
      from: [{ id: "fibres", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "The nerve at the back of the eye, the tissues around the eye, or nearby structures can be the real source.",
        student: "Optic neuritis inflames the nerve sheath, so pain is worse on eye movement. Orbital cellulitis (often from sinusitis) causes painful, restricted movement and proptosis. GCA, migraine, cluster headache, sinusitis and ophthalmic shingles refer pain to the eye.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "stain",
      kind: "lab",
      label: "Fluorescein shows an epithelial defect, dendrite or infiltrate",
      from: [{ id: "surface", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A yellow dye glows green under blue light wherever the surface is scratched or ulcerated.",
        student: "Fluorescein stains exposed basement membrane: a linear or geographic abrasion, vertical scratches from a foreign body under the lid, a branching dendrite in herpes simplex keratitis, or staining over a white infiltrate in bacterial keratitis.",
      },
      claims: ["EYP-EPD-010", "EYP-EPD-020"],
    },
    {
      id: "deep",
      kind: "sign",
      label: "Deep ache, photophobia, ciliary flush and a small pupil",
      from: [{ id: "uvea", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The redness is around the coloured part of the eye, light hurts and the pupil is small.",
        student: "Anterior uveitis: circumcorneal (ciliary) injection, reduced acuity, a small or irregular pupil from posterior synechiae, and cells or a hypopyon in the anterior chamber on slit lamp. Scleritis: a deep violaceous redness tender to touch.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "angle",
      kind: "sign",
      label: "Hard red eye, hazy cornea, fixed mid-dilated pupil, haloes and vomiting",
      from: [{ id: "iop", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The eye feels hard, sight is misty with rainbow rings round lights, and the person may vomit with a headache.",
        student: "Corneal oedema causes haloes and blurring; iris ischaemia fixes the pupil mid-dilated; systemic symptoms can mislead towards a primary headache or abdominal cause.",
      },
      claims: ["EYP-EPD-010"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Corneal perforation, optic nerve damage or spread of infection",
      from: [
        { id: "surface", verb: "can lead to", type: "risk" },
        { id: "iop", verb: "can lead to", type: "risk" },
        { id: "orbit", verb: "can lead to", type: "risk" },
      ],
      why: "Untreated keratitis scars or perforates the cornea; sustained high pressure causes permanent optic nerve damage; orbital cellulitis can spread to the cavernous sinus and brain; GCA can cause sudden blindness.",
      claims: ["EYP-EPD-010"],
    },
  ],
  mindMap: [
    { label: "Surface", items: ["Dry eye and blepharitis", "Conjunctivitis", "Corneal abrasion", "Corneal foreign body", "Bacterial or contact lens keratitis", "Herpes simplex keratitis", "Chemical injury"] },
    { label: "Intraocular and scleral", items: ["Anterior uveitis", "Scleritis", "Episcleritis (mild discomfort)", "Endophthalmitis after surgery"] },
    { label: "Pressure", items: ["Acute angle closure"] },
    { label: "Optic nerve and orbit", items: ["Optic neuritis", "Orbital or preseptal cellulitis", "Thyroid eye disease"] },
    { label: "Referred", items: ["Giant cell arteritis", "Migraine and cluster headache", "Sinusitis", "Herpes zoster ophthalmicus"] },
    { label: "Red flags", items: ["Reduced visual acuity", "Photophobia", "Contact lens wear", "Fixed or irregular pupil", "Corneal opacity", "Chemical or high-velocity injury", "Proptosis or painful eye movement"] },
    { label: "Key tests", items: ["Visual acuity", "Pupil examination", "Fluorescein staining", "Intraocular pressure", "Slit lamp", "ESR and CRP", "CT orbits"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gritty, foreign body sensation, watering and pain on blinking", node: "surface" },
      { text: "Severe pain and photophobia in a contact lens wearer", node: "surface", presents: ["red-eye"] },
      { text: "Deep ache with light sensitivity and blurred vision", node: "deep", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Severe pain with haloes around lights, headache and vomiting", node: "angle", presents: ["headache", "vomiting"] },
      { text: "Pain on moving the eye with dimmed or washed-out colour vision", node: "orbit" },
      { text: "Pain around the eye with temple tenderness or jaw pain on chewing", node: "orbit", presents: ["facial-pain"] },
    ],
    signs: [
      { text: "Reduced visual acuity; record it in each eye with glasses or a pinhole", node: "danger" },
      { text: "Ciliary flush, small or irregular pupil, hypopyon", node: "deep" },
      { text: "Hard eye with hazy cornea and fixed mid-dilated pupil", node: "angle" },
      { text: "White corneal spot, or vesicles on the forehead and nose tip", node: "surface" },
      { text: "Relative afferent pupillary defect (RAPD)", node: "orbit" },
      { text: "Proptosis, lid swelling, restricted and painful eye movements, fever", node: "orbit", presents: ["facial-periorbital-swelling", "fever"] },
    ],
    labs: [
      { text: "Fluorescein staining: abrasion, dendrite or ulcer", node: "stain", claims: ["EYP-EPD-020"] },
      { text: "Markedly raised intraocular pressure", node: "angle", claims: ["EYP-EPD-020"] },
      { text: "Raised ESR and CRP in giant cell arteritis", node: "orbit", claims: ["EYP-EPD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity in each eye, pupils, eye movements, lids (everted for a foreign body) and fluorescein staining",
        shows: {
          beginner: "Checks how well each eye sees and looks for scratches, grit and pupil changes.",
          student: "Reduced acuity, an abnormal pupil or a corneal opacity separates sight-threatening disease from simple surface irritation. Fluorescein shows abrasions, dendrites and ulcers.",
        },
        node: "stain",
        claims: ["EYP-EPD-020"],
      },
      { test: "Intraocular pressure (or gentle palpation through the closed lid if no tonometer)", shows: "A hard eye with high pressure in acute angle closure.", node: "angle", claims: ["EYP-EPD-020"] },
      { test: "ESR and CRP if over about 50 with headache or jaw claudication", shows: "Raised inflammatory markers suggest giant cell arteritis.", node: "orbit", claims: ["EYP-EPD-003", "EYP-EPD-020"] },
    ],
    confirmatory: [
      { test: "Slit-lamp examination by an eye specialist, with gonioscopy where angle closure is suspected", shows: "Anterior chamber cells and flare, keratitic precipitates, infiltrate depth, a narrow or closed angle.", node: "deep", claims: ["EYP-EPD-020"] },
      { test: "Corneal scrapes for microscopy and culture in suspected microbial keratitis", shows: "The organism and its sensitivities.", node: "surface", claims: ["EYP-EPD-020"] },
    ],
    definitive: [
      { test: "CT orbits and sinuses for suspected orbital cellulitis; MRI brain and orbits for optic neuritis", shows: "Orbital abscess or sinus source; optic nerve enhancement and demyelinating lesions.", node: "orbit", claims: ["EYP-EPD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Chemical injury: irrigate immediately and copiously before anything else, then refer", claims: ["EYP-EPD-020"] },
      { action: "Acute angle closure: lie supine, systemic acetazolamide and topical pressure-lowering drops (including pilocarpine), analgesia and antiemetic, with emergency ophthalmology", claims: ["EYP-EPD-020"] },
      { action: "Suspected giant cell arteritis: start high-dose corticosteroid the same day and refer", claims: ["EYP-EPD-003", "EYP-EPD-020"] },
    ],
    firstLine: [
      { action: "Simple corneal abrasion: topical antibiotic ointment or drops, oral analgesia, no contact lenses until healed, and review if not improving", claims: ["EYP-EPD-001", "EYP-EPD-020"] },
      { action: "Superficial corneal foreign body: remove if trained and equipped, otherwise refer; rust rings and penetrating injuries go to eye services", claims: ["EYP-EPD-001", "EYP-EPD-020"] },
      { action: "Dry eye and blepharitis: lid hygiene and lubricants", claims: ["EYP-EPD-004", "EYP-EPD-020"] },
    ],
    definitive: [
      { action: "Microbial keratitis: same-day ophthalmology for scrapes and intensive topical antibiotics; herpes simplex keratitis: topical antiviral and no steroid", claims: ["EYP-EPD-020"] },
      { action: "Anterior uveitis: topical steroid and cycloplegic under ophthalmology; scleritis: systemic treatment and search for associated disease", claims: ["EYP-EPD-002", "EYP-EPD-020"] },
      { action: "Acute angle closure once pressure is controlled: laser peripheral iridotomy to both eyes", claims: ["EYP-EPD-020"] },
    ],
    escalation: [
      { action: "Same-day ophthalmology for reduced acuity, photophobia, contact lens keratitis, corneal opacity, abnormal pupil or high pressure; emergency admission with IV antibiotics, imaging and ENT for orbital cellulitis", claims: ["EYP-EPD-020"] },
    ],
  },
  reasoning: [
    { answer: "The trigeminal nerve supplies dense pain endings to the cornea and deeper endings to the uvea, sclera and orbit." },
    { answer: "Surface damage, intraocular or scleral inflammation, a sudden rise in pressure, or optic nerve and orbital disease stimulate those endings; some pain is referred." },
    { answer: "Surface pain is gritty and sharp; deep disease causes aching and photophobia; the dangerous causes also reduce vision and can permanently damage the cornea or optic nerve." },
    { answer: "Character and depth of pain, photophobia, vision, haloes, contact lens use, trauma or chemicals, pain on eye movement, headache and systemic symptoms." },
    { answer: "Common: dry eye, blepharitis, conjunctivitis, corneal abrasion, foreign body. Dangerous: microbial keratitis, acute angle closure, anterior uveitis, scleritis, optic neuritis, orbital cellulitis, giant cell arteritis, chemical injury." },
    { answer: "Reduced acuity, photophobia, contact lens wear, corneal opacity, fixed or irregular pupil, hard eye, proptosis, painful eye movement, chemical or high-velocity injury." },
    { answer: "Measure acuity, irrigate chemicals first, separate surface from deep pain with fluorescein and pupil examination, treat minor surface causes and send sight-threatening causes the same day." },
    { answer: "Contact lens use, reduced acuity, raised pressure and systemic features change the urgency and the specialty." },
  ],
  twist: {
    change: "Instead, a 68-year-old woman develops severe pain in one eye with haloes, a headache and vomiting after an evening at the cinema. The eye is hard and the pupil is fixed and mid-dilated.",
    consequence: "Acute angle closure. Lower the pressure at once with systemic acetazolamide and topical drops, treat pain and vomiting, and arrange emergency ophthalmology; she will need laser iridotomy to both eyes.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why anterior uveitis causes a deep ache and pain with bright light, while a corneal abrasion causes sharp gritty pain.",
      prompt: "Which structures are inflamed in each, and what moves when light enters the eye?",
      keyPoints: ["Cornea has dense superficial free nerve endings", "Abrasion exposes them: sharp, gritty pain", "Uveitis inflames iris and ciliary body", "Ciliary spasm and pupil movement cause deep aching", "Light triggers pupil constriction, which hurts"],
      model: "A corneal abrasion exposes the dense superficial nerve endings of the cornea, so pain is sharp, gritty and worse on blinking. In anterior uveitis the iris and ciliary body are inflamed; ciliary muscle spasm gives a deep ache, and light makes the inflamed iris constrict, which hurts. Cycloplegic drops relieve this by resting the muscle.",
      rule: "Gritty means surface; aching with photophobia means deeper.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman has a severely painful red right eye, blurred vision with coloured haloes around lights, frontal headache and vomiting. The cornea is hazy and the pupil is fixed and mid-dilated.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Older, likely long-sighted", "Haloes from corneal oedema", "Fixed mid-dilated pupil", "Vomiting and headache", "Acute angle closure"],
      model: "Acute angle closure. Lower intraocular pressure immediately and refer as an emergency to ophthalmology; definitive treatment is laser iridotomy to both eyes.",
      answerLabel: "Acute angle closure",
      rule: "Painful red eye, haloes, fixed mid-dilated pupil: angle closure.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man with ankylosing spondylitis has a 2-day history of a painful red left eye with photophobia and blurred vision. The redness is around the cornea and the pupil is small and irregular. Fluorescein shows no staining.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Anterior uveitis", why: "Correct. Ciliary flush, photophobia and a small irregular pupil in an HLA-B27 condition." },
        { text: "Acute angle closure", why: "The pupil is mid-dilated, not small, and the patient is young.", errorType: "discrimination" },
        { text: "Bacterial conjunctivitis", why: "Discharge, normal vision and no photophobia or pupil change.", errorType: "discrimination" },
        { text: "Corneal abrasion", why: "Fluorescein would stain the defect.", errorType: "reading" },
        { text: "Episcleritis", why: "Mild discomfort, sectoral redness, normal vision and pupil.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Inflammation of the iris constricts the pupil and adhesions make it irregular; the link with spondyloarthritis is a classic clue.",
      rule: "Small irregular pupil plus photophobia: anterior uveitis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman got grit in her right eye while cycling. It feels gritty and waters. Visual acuity is normal and the pupil is normal.",
      lead: "What is the most useful first examination after acuity?",
      options: [
        { text: "Fluorescein staining with eversion of the upper lid", why: "Correct. Shows an abrasion and finds a foreign body trapped under the lid." },
        { text: "CT orbits", why: "Only for suspected intraocular foreign body after high-velocity injury.", errorType: "application" },
        { text: "Intraocular pressure measurement", why: "Not the key question in a simple surface injury.", errorType: "application" },
        { text: "Conjunctival swab for culture", why: "Infection is not suspected.", errorType: "discrimination" },
        { text: "ESR and CRP", why: "Relevant to giant cell arteritis, not trauma.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Vertical linear scratches on fluorescein suggest a foreign body under the upper lid; eversion finds and removes it.",
      rule: "Gritty after grit: stain and evert.",
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old cleaner splashed an alkaline oven cleaner into her eye a few minutes ago. The eye is red, painful and watering.",
      lead: "What is the first step?",
      options: [
        { text: "Immediate copious irrigation with saline or water, continued until the pH is neutral", why: "Correct. Alkalis penetrate quickly; irrigation comes before any other step." },
        { text: "Check visual acuity first", why: "Acuity matters, but irrigation must not be delayed for it.", errorType: "sequencing" },
        { text: "Give topical anaesthetic drops to take home", why: "Never for home use; they mask injury and slow healing.", errorType: "knowledge" },
        { text: "Refer to the eye clinic next week", why: "Chemical injury is an emergency.", errorType: "threshold" },
        { text: "Prescribe topical steroid", why: "Not a first step, and only under specialist care.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Every minute of exposure deepens an alkali burn; irrigate first, then assess and refer the same day.",
      rule: "Chemical in the eye: irrigate first, ask later.",
      safetyCritical: true,
    },
  },
  levels: {
    "Trigeminal nerve endings in cornea, uvea, sclera and orbit": { beginner: "The eye has many pain nerves" },
    "Ocular surface damaged (abrasion, foreign body, keratitis, dry eye)": { beginner: "The front surface is hurt" },
    "Inflammation inside the eye or of the sclera (uveitis, scleritis)": { beginner: "Inflammation inside the eye" },
    "Aqueous outflow blocked and eye pressure rises (acute angle closure)": { beginner: "Eye pressure rises fast" },
    "Optic nerve or orbit inflamed, or pain referred (optic neuritis, orbital cellulitis, GCA)": { beginner: "Pain from behind or around the eye" },
    "Fluorescein shows an epithelial defect, dendrite or infiltrate": { beginner: "Dye shows the scratch or ulcer" },
    "Deep ache, photophobia, ciliary flush and a small pupil": { beginner: "Deep ache and light hurts" },
    "Hard red eye, hazy cornea, fixed mid-dilated pupil, haloes and vomiting": { beginner: "Hard, misty eye with vomiting" },
    "Corneal perforation, optic nerve damage or spread of infection": { beginner: "Sight can be lost" },
  },
  enquiry: {
    opening: "Some people have burning, aching eyes for years with an eye surface that looks almost normal.",
    questions: [
      {
        question: "Why can eye pain persist when the surface of the eye looks healthy?",
        status: "emerging",
        answer: {
          beginner: "Sometimes the pain nerves themselves become oversensitive, so they keep signalling even when the surface has healed.",
          student: "Repeated surface injury, surgery or chronic dry eye can sensitise corneal nerves and the central pain pathways, giving neuropathic ocular pain that responds poorly to lubricants.",
          advanced: "Imaging of corneal nerves shows changes in some people with this pain, and some respond to treatments aimed at nerve pain; how often it is peripheral versus central sensitisation, and how to diagnose it reliably, is still being worked out.",
        },
        discriminate: "Does pain that persists after a topical anaesthetic drop reliably identify a central rather than peripheral source?",
        limits: "Studies are small, definitions vary and there is no agreed diagnostic test.",
        claims: ["EYP-EPD-010"],
      },
    ],
  },
  sources: [S.cksBleph, S.cksGCA, S.cksUveitis, S.cksCornea, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-EPD-010", text: "Trigeminal innervation of the cornea, uvea, sclera and orbit; mechanisms and features of ocular surface injury and keratitis, anterior uveitis and scleritis, acute angle closure, optic neuritis, orbital cellulitis and referred pain; fluorescein staining patterns; complications; neuropathic ocular pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-EPD-001", text: "Corneal abrasions are epithelial defects that mostly heal within 1 to 2 days, presenting with sudden pain, foreign body sensation and watering after a precipitating event. Exclude red flags and penetrating injury, check acuity, evert the upper lid for subtarsal foreign bodies, and stain with fluorescein (an abrasion fluoresces green under cobalt blue light). Immediate referral: suspected penetrating injury or intraocular foreign body (treat all high-velocity and sharp-object injuries as penetrating), all chemical injuries (irrigate with saline or water for at least 20 to 30 minutes first), a foreign body that cannot be removed, red flags, hyphaema, hypopyon, large or deep abrasions or corneal opacity. Discuss with ophthalmology for contact lens injury, recurrent erosion, symptoms persisting beyond 24 hours or a residual rust ring. Remove loose foreign bodies, offer analgesia and lubricants, consider chloramphenicol, advise eye protection and no contact lenses until recovered, and follow up at 24 hours.", source: "nice-cks-corneal-superficial-injury", locator: "CKS Corneal superficial injury: Summary", review: "unreviewed" },
    { id: "EYP-EPD-002", text: "Uveitis is inflammation of the iris, ciliary body and choroid, classified as anterior (most common), intermediate, posterior or panuveitis; more than half is idiopathic, the rest linked to autoimmune disease, infection, trauma or neoplasia. Acute anterior uveitis: dull ache worse when the pupil constricts, redness, photophobia, blurred vision and watering; intermediate and posterior uveitis: blurred vision and floaters without pain. Examination: perilimbal (ciliary) injection, reduced acuity, small pupil, direct and consensual photophobia; pressure may be normal or low, rising as inflammation settles. Diagnosis needs slit-lamp examination and dilated fundoscopy, so uveitis is managed by ophthalmology: refer the same day for new or recurrent suspected uveitis; primary care may continue treatment under shared care.", source: "nice-cks-uveitis", locator: "CKS Uveitis: Summary", review: "unreviewed" },
    { id: "EYP-EPD-003", text: "Giant cell arteritis is a granulomatous vasculitis of medium and large arteries, usually over 50; cranial disease involves extracranial carotid branches and large-vessel disease the aorta and its branches. Complications: vision loss, aortic aneurysm, dissection and stenosis, stroke. Suspect at 50 or over with new headache, temporal artery abnormalities, visual disturbance, scalp tenderness, jaw or tongue claudication, systemic features, PMR features or large-vessel signs. New vision loss or diplopia: same-day ophthalmology (the specialist may advise a one-off high-dose steroid in primary care). Without visual involvement: urgent specialist discussion and fast-track referral, and start oral prednisolone 40 to 60 mg daily if strongly suspected; FBC, ESR and CRP before or straight after starting, without delaying referral. Specialist follow-up, tapering once in remission, monitoring for relapse and steroid adverse effects; reconsider the diagnosis if no rapid response.", source: "nice-cks-giant-cell-arteritis", locator: "CKS Giant cell arteritis: Summary", review: "unreviewed" },
    { id: "EYP-EPD-004", text: "Blepharitis is chronic, often bilateral lid-margin inflammation: anterior (staphylococcal or seborrhoeic), posterior (meibomian gland dysfunction) or mixed; associated with seborrhoeic dermatitis, rosacea and dry eye; complications include styes, chalazia, conjunctivitis and rarely keratopathy. Diagnosis is clinical (burning, itching, crusting, worse in the morning); tests are not routine. Management: lid hygiene and warm compresses, explaining it is chronic and needs ongoing care, managing associated conditions, topical antibiotics when appropriate, and referral for atypical features.", source: "nice-cks-blepharitis", locator: "CKS Blepharitis: Summary", review: "unreviewed" },
    { id: "EYP-EPD-020", text: "Visual acuity, pupils, lid eversion and fluorescein staining; intraocular pressure; ESR and CRP for suspected giant cell arteritis; slit lamp and gonioscopy; corneal scrapes; CT orbits for orbital cellulitis and MRI for optic neuritis; immediate irrigation for chemical injury; acetazolamide, topical pressure-lowering drops and emergency referral for angle closure, then laser iridotomy; same-day corticosteroid for suspected giant cell arteritis; antibiotic ointment and analgesia for abrasion; foreign body removal; lid hygiene and lubricants; intensive antibiotics for microbial keratitis, antiviral and no steroid for herpes simplex keratitis; topical steroid and cycloplegic for uveitis under ophthalmology; no topical anaesthetic for home use; referral urgency. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
