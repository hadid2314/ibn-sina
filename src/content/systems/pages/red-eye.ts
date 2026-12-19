import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Red eye: how dilated conjunctival, episcleral and ciliary vessels or leaked blood make the eye red, and how to
 * separate benign causes (conjunctivitis, subconjunctival haemorrhage, episcleritis, blepharitis) from sight-threatening
 * ones (keratitis, anterior uveitis, scleritis, acute angle closure) using vision, pain, photophobia, pupil and
 * fluorescein. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const redEye: TopicPage = {
  slug: "red-eye",
  vignette: {
    text:
      "A 24-year-old woman has had a red left eye for 2 days. It started in one eye and has spread to the other this morning. Both eyes feel gritty and her lashes are stuck together with yellow discharge on waking. She has no pain beyond grittiness and no sensitivity to light. Visual acuity is 6/6 in each eye once she blinks the discharge away. The redness is diffuse and most marked away from the cornea, pupils are normal and fluorescein shows no staining. She does not wear contact lenses.",
    question: "What is causing her red eyes, and what should be done?",
    reveal:
      "Bacterial conjunctivitis. Inflammation of the conjunctiva dilates its superficial vessels, giving diffuse redness that is worst in the fornices, with purulent discharge and stuck lashes. Normal acuity, no photophobia, a normal pupil and no corneal staining make sight-threatening causes unlikely. It is usually self-limiting: advise lid cleaning and hand hygiene, and consider a topical antibiotic if it is severe or persists. Safety-net to return with pain, light sensitivity or reduced vision.",
  },
  summary: {
    beginner:
      "A red eye is very common and is usually caused by an infection or allergy of the thin clear skin over the white of the eye, or by a small burst blood vessel. It is more serious if the eye is painful, sensitive to light, or if vision is blurred, because then the problem may be deeper in the eye.",
    student:
      "Ask four questions: is vision reduced, is there real pain (not just grittiness), is there photophobia, and is the pupil abnormal? If all are no and the cornea does not stain, the cause is usually benign: conjunctivitis (bacterial, viral, allergic), subconjunctival haemorrhage, episcleritis or blepharitis. If any is yes, consider keratitis (contact lens wear, herpes simplex, ulcer), anterior uveitis, scleritis, acute angle closure, or trauma and foreign body. Redness pattern helps: diffuse and worst in the fornices (conjunctivitis), around the cornea (ciliary flush: keratitis, uveitis, angle closure), sectoral (episcleritis, scleritis) or a flat red patch (haemorrhage). A red eye in a newborn is an emergency until gonococcal or chlamydial infection is excluded.",
    advanced:
      "Episcleral vessels blanch with phenylephrine and move over the sclera, while deeper scleral vessels in scleritis do not, which helps separate a self-limiting episcleritis from a scleritis that can be associated with systemic vasculitis. Herpes zoster with vesicles on the tip of the nose suggests nasociliary branch involvement and a higher risk of eye disease.",
  },
  normal: {
    beginner: "The white of the eye has tiny blood vessels that are normally almost invisible.",
    student:
      "The conjunctiva covers the sclera and lines the lids; its superficial vessels dilate with surface inflammation and are most prominent in the fornices. Deeper anterior ciliary vessels around the limbus dilate with inflammation of the cornea, iris and ciliary body (ciliary flush). Episcleral and scleral vessels lie deeper still.",
    advanced: "Conjunctival injection fades towards the limbus; ciliary injection is most intense at the limbus and has a violet tinge, reflecting the depth of the vessels involved.",
  },
  keyPoints: [
    "Four questions: reduced vision, real pain, photophobia, abnormal pupil. Any yes means same-day eye assessment.",
    "Always measure visual acuity and stain with fluorescein.",
    "Contact lens wearer with a painful red eye: microbial keratitis until proven otherwise.",
    "Hard red eye, haloes, fixed mid-dilated pupil and vomiting: acute angle closure.",
    "A red sticky eye in a newborn needs urgent assessment and swabs for gonococcus and chlamydia.",
  ],
  mechanism: [
    {
      id: "vessels",
      kind: "trigger",
      label: "Superficial and deep ocular vessels dilate or leak",
      why: {
        beginner: "Blood vessels on and inside the eye widen when it is irritated or inflamed, making it look red.",
        student: "Where the redness is reflects which layer is inflamed: conjunctival vessels for surface disease, limbal ciliary vessels for corneal and intraocular disease, episcleral and scleral vessels for those layers. Blood leaking under the conjunctiva gives a flat red patch.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "conj",
      kind: "process",
      label: "Conjunctiva inflamed by infection or allergy (conjunctivitis)",
      from: [{ id: "vessels", verb: "dilate when", type: "causes" }],
      why: {
        beginner: "Germs or allergy inflame the thin clear skin over the white of the eye, causing redness, discharge and itch.",
        student: "Bacterial: purulent discharge, stuck lashes. Viral (adenovirus): watery discharge, follicles, preauricular node, often after a cold, highly contagious. Allergic: itch, watering, bilateral, seasonal. Neonatal conjunctivitis may be gonococcal or chlamydial.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "cornea",
      kind: "process",
      label: "Cornea injured or infected (keratitis, abrasion, foreign body)",
      from: [{ id: "vessels", verb: "dilate when", type: "causes" }],
      why: {
        beginner: "The clear window at the front of the eye is scratched or infected, which hurts and blurs vision.",
        student: "Bacterial keratitis (especially with contact lenses), herpes simplex (dendritic ulcer), Acanthamoeba and herpes zoster cause pain, photophobia, reduced acuity and ciliary flush, sometimes with a white infiltrate or hypopyon.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "uvea",
      kind: "process",
      label: "Iris, ciliary body or sclera inflamed (uveitis, scleritis, episcleritis)",
      from: [{ id: "vessels", verb: "dilate when", type: "causes" }],
      why: {
        beginner: "Inflammation inside the eye or in its tough outer wall causes deep pain and redness.",
        student: "Anterior uveitis: ciliary flush, photophobia, small irregular pupil, linked to HLA-B27 disease, sarcoidosis and inflammatory bowel disease. Scleritis: severe boring pain, tender deep redness, linked to rheumatoid arthritis and vasculitis. Episcleritis: mild discomfort, sectoral redness, self-limiting.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "iop",
      kind: "process",
      label: "Drainage angle closes and pressure rises (acute angle closure)",
      from: [{ id: "vessels", verb: "dilate when", type: "causes" }],
      predict: "Why does the pupil in acute angle closure become fixed and mid-dilated rather than small?",
      why: {
        beginner: "Fluid cannot drain out of the eye, so the pressure rises quickly, making it hard, red and very painful.",
        student: "The peripheral iris blocks the trabecular meshwork in a narrow-angled eye; pressure rises, the cornea becomes oedematous (haloes) and iris ischaemia paralyses the pupil in mid-dilation. Systemic symptoms include headache and vomiting.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "bleed",
      kind: "process",
      label: "A small vessel bursts under the conjunctiva (subconjunctival haemorrhage)",
      from: [{ id: "vessels", verb: "leak when", type: "causes" }],
      why: {
        beginner: "A tiny blood vessel bursts, leaving a bright red patch that looks alarming but does not hurt or affect vision.",
        student: "Follows straining, coughing, minor trauma or occurs spontaneously; more likely with hypertension and anticoagulants. Check blood pressure and, if on warfarin, the INR. After trauma, a haemorrhage with no posterior limit may hide an orbital or globe injury.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Pattern of redness, discharge and pupil separate the causes",
      from: [
        { id: "conj", verb: "shows as", type: "causes" },
        { id: "uvea", verb: "shows as", type: "causes" },
        { id: "iop", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "Where the redness is, whether there is sticky discharge and how the pupil looks give the main clues.",
        student: "Diffuse injection worst in the fornices with discharge: conjunctivitis. Ciliary flush with a small pupil: uveitis. Ciliary flush with a fixed mid-dilated pupil and hazy cornea: angle closure. Sectoral redness: episcleritis or scleritis.",
      },
      claims: ["EYP-RED-010"],
    },
    {
      id: "acuity",
      kind: "lab",
      label: "Reduced acuity, corneal staining or raised pressure mark serious disease",
      from: [
        { id: "cornea", verb: "is shown by", type: "reveals" },
        { id: "iop", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Simple tests of sight, a staining dye and eye pressure show which red eyes are serious.",
        student: "Acuity is the vital sign of the eye. Fluorescein shows abrasions, dendrites and ulcers. Raised intraocular pressure confirms angle closure. Slit lamp shows anterior chamber cells in uveitis.",
      },
      claims: ["EYP-RED-020"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Corneal scarring, perforation or permanent sight loss",
      from: [
        { id: "cornea", verb: "can lead to", type: "risk" },
        { id: "uvea", verb: "can lead to", type: "risk" },
        { id: "iop", verb: "can lead to", type: "risk" },
      ],
      why: "Keratitis can scar or perforate the cornea; uveitis causes synechiae, cataract, glaucoma and macular oedema; untreated angle closure damages the optic nerve permanently; gonococcal neonatal conjunctivitis can perforate the cornea quickly.",
      claims: ["EYP-RED-010"],
    },
  ],
  mindMap: [
    { label: "Lids and conjunctiva", items: ["Bacterial conjunctivitis", "Viral conjunctivitis", "Allergic conjunctivitis", "Neonatal conjunctivitis", "Blepharitis", "Subconjunctival haemorrhage", "Dry eye"] },
    { label: "Cornea", items: ["Microbial keratitis (contact lens)", "Herpes simplex keratitis", "Herpes zoster ophthalmicus", "Abrasion or foreign body", "Chemical injury"] },
    { label: "Deeper layers", items: ["Episcleritis", "Scleritis", "Anterior uveitis", "Endophthalmitis after surgery"] },
    { label: "Pressure", items: ["Acute angle closure"] },
    { label: "Red flags", items: ["Reduced visual acuity", "Pain rather than grittiness", "Photophobia", "Abnormal pupil", "Corneal opacity or staining", "Contact lens wear", "Recent eye surgery", "Neonate"] },
    { label: "Key tests", items: ["Visual acuity", "Fluorescein staining", "Pupil examination", "Intraocular pressure", "Slit lamp", "Swabs (neonates, severe cases)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gritty, sticky eyes with discharge and normal vision", node: "conj" },
      { text: "Itchy, watery eyes in hay fever season", node: "conj", presents: ["allergy-allergic-reaction"] },
      { text: "Pain, photophobia and blurred vision", node: "cornea", presents: ["eye-pain-discomfort", "vision-change-loss-acute-and-gradual"] },
      { text: "Severe pain with haloes, headache and vomiting", node: "iop", presents: ["headache", "vomiting"] },
      { text: "Painless bright red patch noticed in the mirror", node: "bleed" },
      { text: "Red eye with back pain and stiffness, or bowel symptoms", node: "uvea", presents: ["back-pain"] },
    ],
    signs: [
      { text: "Diffuse redness worst in the fornices, with discharge", node: "pattern" },
      { text: "Ciliary flush with a small or irregular pupil", node: "uvea" },
      { text: "Hazy cornea and fixed mid-dilated pupil in a hard eye", node: "iop" },
      { text: "White corneal infiltrate or hypopyon", node: "cornea" },
      { text: "Flat, well-defined red patch with a visible posterior edge", node: "bleed" },
      { text: "Vesicles on the forehead and nose tip", node: "cornea", presents: ["skin-rash-acute-and-chronic"] },
    ],
    labs: [
      { text: "Reduced acuity, fluorescein staining or high intraocular pressure", node: "acuity", claims: ["EYP-RED-020"] },
      { text: "Positive swab for gonococcus or chlamydia in a newborn", node: "conj", claims: ["EYP-RED-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity in each eye, pupils, pattern of redness, fluorescein staining",
        shows: {
          beginner: "Checks how well each eye sees and looks for scratches or ulcers.",
          student: "Reduced acuity, an abnormal pupil, corneal staining or opacity, or ciliary flush points to a sight-threatening cause needing same-day eye assessment.",
        },
        node: "acuity",
        claims: ["EYP-RED-020"],
      },
      { test: "Blood pressure (and INR if anticoagulated) in subconjunctival haemorrhage", shows: "Uncontrolled hypertension or excessive anticoagulation.", node: "bleed", claims: ["EYP-RED-020"] },
      { test: "Conjunctival swabs in neonates and in severe or persistent conjunctivitis", shows: "Gonococcus, chlamydia or other organisms.", node: "conj", claims: ["EYP-RED-001", "EYP-RED-020"] },
    ],
    confirmatory: [
      { test: "Slit lamp and tonometry by an eye specialist", shows: "Anterior chamber cells and flare in uveitis, corneal infiltrates, high pressure and a closed angle.", node: "acuity", claims: ["EYP-RED-020"] },
    ],
    definitive: [
      { test: "Corneal scrapes for microbial keratitis; investigation for associated systemic disease in uveitis or scleritis", shows: "The organism; HLA-B27 disease, sarcoidosis, rheumatoid arthritis or vasculitis.", node: "uvea", claims: ["EYP-RED-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute angle closure: lower pressure with systemic acetazolamide and topical drops, analgesia and antiemetic, and emergency ophthalmology", claims: ["EYP-RED-020"] },
      { action: "Red flag features (reduced acuity, real pain, photophobia, abnormal pupil, corneal opacity, contact lens keratitis): same-day ophthalmology", claims: ["EYP-RED-001", "EYP-RED-020"] },
      { action: "Neonatal conjunctivitis: urgent same-day assessment, swabs and systemic treatment as advised; assess and treat the parents for sexually transmitted infection", claims: ["EYP-RED-001", "EYP-RED-020"] },
    ],
    firstLine: [
      { action: "Bacterial conjunctivitis: lid cleaning and hand hygiene; consider topical chloramphenicol or fusidic acid if bacterial infection is suspected, possibly as a delayed prescription; avoid contact lenses", claims: ["EYP-RED-001"] },
      { action: "Viral conjunctivitis: lubricants, cool compresses and advice to limit spread; allergic conjunctivitis: topical antihistamine or mast cell stabiliser", claims: ["EYP-RED-020"] },
      { action: "Subconjunctival haemorrhage: reassure that it fades over a couple of weeks; treat high blood pressure or anticoagulant excess if found", claims: ["EYP-RED-020"] },
    ],
    definitive: [
      { action: "Anterior uveitis: topical steroid and cycloplegic under ophthalmology; scleritis: systemic anti-inflammatory or immunosuppressive treatment", claims: ["EYP-RED-002", "EYP-RED-020"] },
      { action: "Microbial keratitis: intensive topical antibiotics; herpes simplex keratitis: topical antiviral, no steroid; herpes zoster ophthalmicus: oral antiviral and eye review", claims: ["EYP-RED-020"] },
    ],
    escalation: [
      { action: "Never start topical steroids for an undiagnosed red eye in primary care; refer if no improvement, if symptoms change, or if recurrent uveitis suggests systemic disease", claims: ["EYP-RED-020"] },
    ],
  },
  reasoning: [
    { answer: "Superficial conjunctival, deeper ciliary and episcleral or scleral vessels are normally inconspicuous and lie at different depths." },
    { answer: "Surface inflammation, corneal injury or infection, uveal or scleral inflammation, a sudden pressure rise, or a burst vessel make the eye red." },
    { answer: "Discharge, irritation and redness in benign causes; pain, photophobia, reduced vision and possible permanent damage in deeper causes." },
    { answer: "Onset, one or both eyes, discharge, itch, pain versus grittiness, photophobia, vision, contact lenses, trauma, recent surgery and systemic disease." },
    { answer: "Common: conjunctivitis (bacterial, viral, allergic), subconjunctival haemorrhage, blepharitis, episcleritis. Dangerous: microbial keratitis, acute angle closure, anterior uveitis, scleritis, chemical injury, endophthalmitis, neonatal gonococcal conjunctivitis." },
    { answer: "Reduced acuity, real pain, photophobia, abnormal pupil, corneal opacity or staining, contact lens wear, recent surgery, neonate." },
    { answer: "Measure acuity and stain the cornea; manage benign causes in primary care with safety-netting; send any red flag to ophthalmology the same day; never start steroids without a diagnosis." },
    { answer: "Contact lenses, pupil changes, pressure and corneal findings change urgency; systemic disease changes the long-term plan." },
  ],
  twist: {
    change: "The same woman returns 3 days later. The left eye is now painful, she cannot tolerate light and her vision has fallen to 6/18. She admits she has been sleeping in her contact lenses.",
    consequence: "Microbial keratitis has become likely. Stop lenses, keep them and the case for culture, and arrange same-day ophthalmology for corneal scrapes and intensive topical antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why redness concentrated around the cornea (ciliary flush) is more worrying than redness concentrated in the fornices.",
      prompt: "Which vessels supply the limbus, and what do they respond to?",
      keyPoints: ["Conjunctival vessels dilate with surface inflammation", "Their redness is worst in the fornices", "Anterior ciliary vessels at the limbus supply cornea, iris and ciliary body", "Dilate with keratitis, uveitis, angle closure", "Ciliary flush implies deeper disease"],
      model: "Superficial conjunctival vessels dilate in conjunctivitis, so redness is diffuse and worst in the fornices. The deeper anterior ciliary vessels surround the limbus and supply the cornea, iris and ciliary body; they dilate when these structures are inflamed, as in keratitis, uveitis and angle closure. A ring of redness around the cornea therefore signals deeper, sight-threatening disease.",
      rule: "Red near the cornea means trouble deeper in.",
    },
    q2: {
      kind: "recognition",
      stem: "A 69-year-old long-sighted woman has a painful red right eye, blurred vision with rainbow haloes, a headache and vomiting. The pupil is fixed and mid-dilated and the eye feels hard.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Painful red eye", "Haloes", "Fixed mid-dilated pupil", "Hard eye", "Acute angle closure"],
      model: "Acute angle closure. Lower intraocular pressure immediately with systemic acetazolamide and topical drops and arrange emergency ophthalmology for laser iridotomy.",
      answerLabel: "Acute angle closure",
      rule: "Hard red eye with haloes and a fixed pupil: angle closure.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 28-year-old man has a 2-day history of watery, red, gritty eyes, first the right then the left, after a sore throat. There is a tender lump in front of his ear. Vision is normal and there is no photophobia.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Viral (adenoviral) conjunctivitis", why: "Correct. Watery discharge, recent upper respiratory infection, preauricular node, spread to the other eye." },
        { text: "Bacterial conjunctivitis", why: "Discharge would be purulent and lymph nodes are not typical.", errorType: "discrimination" },
        { text: "Allergic conjunctivitis", why: "Itch is the dominant symptom; no preauricular node.", errorType: "discrimination" },
        { text: "Anterior uveitis", why: "Would cause photophobia, pain and reduced vision.", errorType: "discrimination" },
        { text: "Herpes simplex keratitis", why: "Usually one eye with pain and a dendritic ulcer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Adenovirus causes highly contagious follicular conjunctivitis with a preauricular node; advise hygiene and lubricants.",
      rule: "Watery, after a cold, node by the ear: viral.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man has a red, painful left eye with blurred vision for 2 days. He had a cold sore last week.",
      lead: "What is the most useful bedside test after visual acuity?",
      options: [
        { text: "Fluorescein staining of the cornea", why: "Correct. A branching dendritic ulcer confirms herpes simplex keratitis." },
        { text: "Conjunctival swab for bacterial culture", why: "Not the first step and would not show a dendrite.", errorType: "application" },
        { text: "Blood pressure", why: "Relevant to subconjunctival haemorrhage, not this picture.", errorType: "discrimination" },
        { text: "ESR and CRP", why: "Not helpful for a likely corneal infection.", errorType: "knowledge" },
        { text: "CT orbits", why: "No indication of orbital disease or trauma.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Fluorescein shows the dendrite; treatment is a topical antiviral and steroids must be avoided.",
      rule: "Painful red eye: stain the cornea.",
    },
    q5: {
      kind: "management",
      stem: "A 33-year-old woman has a red, painful eye with photophobia. The GP finds a small irregular pupil and ciliary flush but cannot see the anterior chamber in detail.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day ophthalmology referral", why: "Correct. Suspected anterior uveitis needs slit lamp assessment and specialist treatment." },
        { text: "Prescribe topical steroid drops and review in a week", why: "Steroids without a diagnosis can worsen herpetic keratitis and hide complications.", errorType: "sequencing" },
        { text: "Prescribe topical antibiotic drops", why: "This is not bacterial conjunctivitis.", errorType: "discrimination" },
        { text: "Reassure and advise lubricants", why: "Misses a sight-threatening cause.", errorType: "threshold" },
        { text: "Routine optometry appointment", why: "Too slow for a red flag red eye.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Photophobia, ciliary flush and an abnormal pupil are red flags; the eye specialist confirms uveitis and starts steroid and cycloplegic drops.",
      rule: "Any red flag: same-day eye clinic, no steroids first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Superficial and deep ocular vessels dilate or leak": { beginner: "Eye blood vessels widen" },
    "Conjunctiva inflamed by infection or allergy (conjunctivitis)": { beginner: "Surface infection or allergy" },
    "Cornea injured or infected (keratitis, abrasion, foreign body)": { beginner: "The clear window is hurt" },
    "Iris, ciliary body or sclera inflamed (uveitis, scleritis, episcleritis)": { beginner: "Inflammation deeper in the eye" },
    "Drainage angle closes and pressure rises (acute angle closure)": { beginner: "Eye pressure rises fast" },
    "A small vessel bursts under the conjunctiva (subconjunctival haemorrhage)": { beginner: "A tiny vessel bursts" },
    "Pattern of redness, discharge and pupil separate the causes": { beginner: "Where the red is gives clues" },
    "Reduced acuity, corneal staining or raised pressure mark serious disease": { beginner: "Simple tests show serious causes" },
    "Corneal scarring, perforation or permanent sight loss": { beginner: "Sight can be lost" },
  },
  enquiry: {
    opening: "Topical antibiotics are among the most prescribed eye treatments, yet most red sticky eyes get better on their own.",
    questions: [
      {
        question: "How much do topical antibiotics help acute bacterial conjunctivitis?",
        status: "established",
        answer: {
          beginner: "Antibiotic drops may help the eye get better a little sooner, but most people recover within a week or two without them.",
          student: "Trials suggest a modest benefit in speed of recovery, while most cases resolve without treatment. This supports a 'wait and see' approach in mild cases, with drops for more severe or persistent infection.",
          advanced: "How best to identify those who benefit most (for example by severity, discharge pattern or rapid testing) and how to balance this against antimicrobial resistance and school or nursery exclusion pressures remain practical questions.",
        },
        discriminate: "Would a rapid bedside test for bacterial versus viral conjunctivitis reduce antibiotic use without slowing recovery?",
        limits: "Trials vary in definitions and outcomes, and many cases are diagnosed without culture.",
        claims: ["EYP-RED-010"],
      },
    ],
  },
  sources: [S.cksUveitis, S.cksConjInf, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-RED-010", text: "Conjunctival, ciliary, episcleral and scleral vessels and the patterns of redness; bacterial, viral, allergic and neonatal conjunctivitis; keratitis (contact lens, herpes simplex, herpes zoster); anterior uveitis, scleritis and episcleritis and their associations; acute angle closure; subconjunctival haemorrhage; complications; the modest, self-limiting course of bacterial conjunctivitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-RED-001", text: "Infective conjunctivitis is most often viral (adenovirus); bacterial causes are mainly Streptococcus pneumoniae, Staphylococcus aureus and Haemophilus influenzae; hyperacute disease is typically gonococcal. Viral usually resolves within 7 days and bacterial within 5 to 10 days; viral and bacterial are hard to tell apart clinically. Exclude serious causes of red eye. Do not swab routinely; swab if not needing referral and not responding. Refer urgently with red flags, ophthalmia neonatorum, suspected gonococcal, chlamydial or herpes infection, orbital or periorbital cellulitis, severe disease (corneal ulcer, keratitis, pseudomembrane), recent intraocular surgery, severe systemic disease or corneal involvement with soft contact lenses. Primary care: reassure, lid cleaning, cool compresses, lubricants, avoid contact lenses, infection control, and judicious topical chloramphenicol or fusidic acid if bacterial is suspected, possibly as a delayed prescription.", source: "nice-cks-conjunctivitis-infective", locator: "CKS Conjunctivitis - infective: Summary", review: "unreviewed" },
    { id: "EYP-RED-002", text: "Uveitis is inflammation of the iris, ciliary body and choroid, classified as anterior (most common), intermediate, posterior or panuveitis; more than half is idiopathic, the rest linked to autoimmune disease, infection, trauma or neoplasia. Acute anterior uveitis: dull ache worse when the pupil constricts, redness, photophobia, blurred vision and watering; intermediate and posterior uveitis: blurred vision and floaters without pain. Examination: perilimbal (ciliary) injection, reduced acuity, small pupil, direct and consensual photophobia; pressure may be normal or low, rising as inflammation settles. Diagnosis needs slit-lamp examination and dilated fundoscopy, so uveitis is managed by ophthalmology: refer the same day for new or recurrent suspected uveitis; primary care may continue treatment under shared care.", source: "nice-cks-uveitis", locator: "CKS Uveitis: Summary", review: "unreviewed" },
    { id: "EYP-RED-020", text: "Visual acuity, pupils, pattern of redness and fluorescein staining; blood pressure and INR in subconjunctival haemorrhage; swabs in neonates and severe cases; slit lamp and tonometry; corneal scrapes and systemic work-up; acetazolamide, topical drops and emergency referral for angle closure; same-day ophthalmology for red flags; urgent management of neonatal conjunctivitis and parental assessment; hygiene and topical antibiotic if severe for bacterial conjunctivitis; lubricants for viral and antihistamine or mast cell stabiliser for allergic conjunctivitis; reassurance for haemorrhage; steroid and cycloplegic for uveitis under ophthalmology; systemic treatment for scleritis; antibiotics for keratitis, antiviral and no steroid for herpes simplex, oral antiviral for zoster; no steroid for undiagnosed red eye in primary care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
