import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Benign eyelid disorders: blepharitis, chalazion, hordeolum, entropion and ectropion.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; management not yet checked
 * against NICE or other UK guidance.
 */
export const benignEyelidDisorders: TopicPage = {
  slug: "benign-eyelid-disorders",
  vignette: {
    text:
      "A 54-year-old woman with facial flushing and rosacea has had sore, gritty, burning eyes for months, worse on waking, when her lashes are crusted. Both lid margins are red with small flakes at the base of the lashes and capped gland openings. Three weeks ago a tender red swelling appeared in the right upper lid; it is now a firm, painless, pea-sized lump within the lid. Her vision is normal and the eye itself is white.",
    question: "What links the long-standing sore lid margins to the new lump?",
    reveal:
      "Chronic blepharitis with a chalazion. The oil glands along the lid margin are blocked and inflamed, so the tear film is unstable and the eyes feel gritty. When one gland stays blocked its oily contents leak into the lid and set up a sterile granuloma, felt as a firm painless lump. Treatment is long-term lid hygiene with warm compresses and massage; most chalazia settle, and a persistent one can be incised and curetted.",
  },
  summary: {
    beginner:
      "The eyelids protect the eye and spread tears over it. Their edges contain tiny oil glands and the roots of the lashes. These can become sore and crusty (blepharitis), a blocked gland can form a painless lump (chalazion), or a gland or lash root can become infected and form a painful spot (stye). With age the lid can also sag outwards (ectropion) or roll inwards so the lashes rub the eye (entropion). Most are harmless and treated with warm compresses and lid cleaning, but a lid that lets the cornea dry out or be scratched needs prompt attention.",
    student:
      "Blepharitis: chronic lid margin inflammation, anterior (staphylococcal or seborrhoeic, at the lash bases) or posterior (meibomian gland dysfunction, linked to rosacea); bilateral gritty, burning eyes with crusting; treated with lid hygiene, warm compresses and lubricants. Chalazion (meibomian cyst): painless firm lump from a blocked meibomian gland with lipogranulomatous inflammation; conservative treatment, incision and curettage if persistent. Hordeolum (stye): acute tender staphylococcal abscess, external (lash follicle or gland of Zeis or Moll) or internal (meibomian gland); warm compresses. Entropion: lid margin turns in, lashes abrade the cornea. Ectropion: lid margin turns out, causing watering (epiphora) and exposure. Both are usually involutional and corrected surgically. Refer atypical or recurrent lid lumps to exclude malignancy.",
    advanced:
      "Posterior blepharitis is one end of the evaporative dry eye spectrum: altered meibum fails to retard tear evaporation, and hyperosmolar tears inflame the ocular surface. The role of Demodex mites and of the lid microbiome is debated. Lid malposition is classified as involutional, cicatricial, paralytic (ectropion in facial nerve palsy) or mechanical, and the cause determines the operation. Sebaceous gland carcinoma can masquerade as recurrent chalazion or unilateral blepharitis.",
  },
  normal: {
    beginner: "Each blink wipes a thin layer of tears across the eye. Oil from glands in the lid edge floats on top and stops the tears drying. The lid edge sits snugly against the eyeball, with the lashes pointing away from it.",
    student:
      "The tear film has a mucin layer, an aqueous layer from the lacrimal gland and a lipid layer from the meibomian glands in the tarsal plate. The lid is held against the globe by the tarsal plate, canthal tendons, orbicularis oculi and the lower lid retractors; tears drain through the puncta, which must touch the tear lake.",
    advanced: "Lid position is a balance of horizontal tension, vertical retractor pull and orbicularis tone; loss of one element with age tips the margin in or out.",
  },
  keyPoints: [
    "Blepharitis is chronic and bilateral: lid hygiene controls it, it does not cure it.",
    "Chalazion: painless firm lump in the lid. Stye: acute, tender, pointing at the margin.",
    "Entropion turns lashes onto the cornea; check for staining with fluorescein.",
    "Ectropion gives a watery, exposed eye; consider facial nerve palsy.",
    "Recurrent lump at the same site, lash loss or ulceration: refer to exclude malignancy.",
  ],
  mechanism: [
    {
      id: "glands",
      kind: "trigger",
      label: "Blocked meibomian glands and lid margin bacteria",
      why: {
        beginner: "The oil in the lid glands thickens and bacteria that live on the skin build up along the lashes.",
        student: "Meibomian gland dysfunction (associated with rosacea), seborrhoeic dermatitis and staphylococcal colonisation.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "bleph",
      kind: "process",
      label: "Chronic lid margin inflammation (blepharitis)",
      from: [{ id: "glands", verb: "irritate the margin, causing", type: "causes" }],
      why: {
        beginner: "The lid edges become red and flaky and the tears lose their oily coat.",
        student: "Bacterial lipases and altered meibum inflame the margin and destabilise the tear film.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "gritty",
      kind: "symptom",
      label: "Gritty, burning eyes with crusted lashes",
      from: [{ id: "bleph", verb: "dries the surface, felt as", type: "causes" }],
      why: {
        beginner: "Tears evaporate too fast, so the eyes feel sandy, worst in the morning.",
        student: "Evaporative dry eye; symptoms are bilateral and often out of proportion to the signs.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "chalazion",
      kind: "sign",
      label: "Chalazion: firm painless lump in the lid",
      from: [{ id: "glands", verb: "retain oil that leaks, forming", type: "causes" }],
      predict: "The lump contains oil, not pus. Would you expect it to be hot and tender?",
      why: {
        beginner: "Trapped oil leaks into the lid and the body walls it off as a lump.",
        student: "Sterile lipogranulomatous inflammation around a blocked meibomian gland; a large one can press on the cornea and blur vision.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "stye",
      kind: "sign",
      label: "Hordeolum (stye): tender red swelling that points",
      from: [{ id: "glands", verb: "become acutely infected, forming", type: "causes" }],
      why: {
        beginner: "A lash root or gland fills with pus, like a small boil.",
        student: "Usually Staphylococcus aureus. External: lash follicle or gland of Zeis or Moll. Internal: meibomian gland, pointing on the conjunctival side. Spread causes preseptal cellulitis.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "laxity",
      kind: "trigger",
      label: "Age-related lid laxity, scarring or facial nerve palsy",
      why: {
        beginner: "The lid's supporting tissues stretch with age, are pulled by scars or lose their muscle tone.",
        student: "Involutional change is commonest; cicatricial causes include trachoma, burns and surgery; facial nerve palsy weakens orbicularis.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "malposition",
      kind: "process",
      label: "Lid margin turns in (entropion) or out (ectropion)",
      from: [{ id: "laxity", verb: "unbalances the lid, so the", type: "causes" }],
      why: {
        beginner: "A loose lower lid either rolls in so the lashes touch the eye, or droops away from it.",
        student: "Entropion: lashes abrade the cornea. Ectropion: the punctum leaves the tear lake and the conjunctiva is exposed, giving epiphora.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "stain",
      kind: "lab",
      label: "Fluorescein staining of the cornea",
      from: [{ id: "malposition", verb: "damages the surface, shown by", type: "reveals" }, { id: "bleph", verb: "can cause", type: "reveals" }],
      why: {
        beginner: "An orange dye glows green where the surface skin of the cornea is scratched or dry.",
        student: "Punctate or linear epithelial defects from lash trauma, exposure or tear film instability.",
      },
      claims: ["EYE-LID-010"],
    },
    {
      id: "cornea",
      kind: "complication",
      label: "Corneal ulceration and scarring",
      from: [{ id: "stain", verb: "if neglected progresses to", type: "risk" }],
      why: {
        beginner: "A cornea that is rubbed or dried day after day can ulcerate, become infected and scar.",
        student: "Persistent epithelial defects predispose to microbial keratitis and visual loss.",
      },
      claims: ["EYE-LID-010"],
    },
  ],
  mindMap: [
    { label: "Blepharitis", items: ["Anterior: staphylococcal or seborrhoeic", "Posterior: meibomian gland dysfunction", "Rosacea", "Dry eye"] },
    { label: "Lid lumps", items: ["Chalazion", "External hordeolum", "Internal hordeolum", "Basal cell carcinoma", "Sebaceous gland carcinoma"] },
    { label: "Malposition", items: ["Involutional entropion", "Cicatricial entropion", "Involutional ectropion", "Paralytic ectropion", "Trichiasis"] },
    { label: "Treatment", items: ["Warm compresses", "Lid cleaning and massage", "Lubricant drops", "Incision and curettage", "Lid surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sore, gritty, burning or itchy eyes on both sides, worse in the morning", node: "gritty", presents: ["eye-pain-discomfort"] },
      { text: "Lump in the eyelid, painless or tender", node: "chalazion", presents: ["facial-periorbital-swelling"] },
      { text: "Watering eye", node: "malposition" },
      { text: "Foreign body sensation from in-turned lashes", node: "malposition", presents: ["foreign-body"] },
    ],
    signs: [
      { text: "Red lid margins with scales or crusts at the lash bases and capped gland openings", node: "bleph", presents: ["red-eye"] },
      { text: "Firm, non-tender nodule within the tarsal plate", node: "chalazion" },
      { text: "Tender red swelling at the lid margin, often with a yellow head around a lash", node: "stye" },
      { text: "Lower lid rolled in with lashes touching the globe, or sagging away with exposed conjunctiva", node: "malposition" },
      { text: "Diffuse red, swollen lid if infection spreads (preseptal cellulitis)", node: "stye" },
    ],
    labs: [
      { text: "Corneal staining with fluorescein under blue light", node: "stain" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of lids, lashes and lid position, with visual acuity",
        shows: {
          beginner: "Looking closely at the lid edges and how the lid sits is usually all that is needed.",
          student: "These are clinical diagnoses. Normal acuity and a white eye are expected; evert the lid to see an internal hordeolum or chalazion.",
        },
        node: "bleph",
        claims: ["EYE-LID-001", "EYE-LID-002", "EYE-LID-020"],
      },
    ],
    confirmatory: [
      { test: "Fluorescein staining with a blue light", shows: "Corneal epithelial damage from lashes, exposure or dryness, which makes referral more urgent.", node: "stain", claims: ["EYE-LID-020"] },
    ],
    definitive: [
      { test: "Biopsy or histology of an atypical or recurrent lid lesion", shows: "Excludes basal cell, squamous cell or sebaceous gland carcinoma when a lump recurs at the same site, ulcerates, destroys lashes or distorts the margin.", node: "chalazion", claims: ["EYE-LID-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Check visual acuity and the cornea; refer urgently if the cornea is stained or ulcerated, or if cellulitis is spreading", claims: ["EYE-LID-020"] },
      { action: "Entropion with lashes on the cornea: lubricants and taping the lid to the cheek as a temporary measure while awaiting surgery", claims: ["EYE-LID-020"] },
    ],
    firstLine: [
      { action: "Blepharitis: daily lid hygiene (warm compress, lid massage, cleaning the lid margins), continued long term; lubricant drops for dry eye", detail: { beginner: "Warmth melts the thick oil, massage squeezes it out and cleaning removes the crusts.", student: "Explain that it is chronic and relapsing; avoid eye make-up during flares." }, claims: ["EYE-LID-001"] },
      { action: "Chalazion and hordeolum: warm compresses several times a day and gentle massage; most resolve without other treatment", detail: "An external stye may drain if the affected lash is plucked. Antibiotics are not needed for an uncomplicated stye or chalazion.", claims: ["EYE-LID-002"] },
    ],
    definitive: [
      { action: "Persistent chalazion: incision and curettage from the conjunctival surface", claims: ["EYE-LID-002", "EYE-LID-020"] },
      { action: "Entropion or ectropion: corrective lid surgery, the definitive treatment", claims: ["EYE-LID-020"] },
    ],
    escalation: [
      { action: "Blepharitis not controlled by hygiene: topical antibiotic to the lid margin, or a prolonged oral tetracycline course for meibomian gland dysfunction with rosacea, under prescriber or specialist guidance", claims: ["EYE-LID-001", "EYE-LID-020"] },
      { action: "Preseptal cellulitis: oral antibiotics and review; same-day hospital assessment if orbital cellulitis is possible or in a young child", claims: ["EYE-LID-020"] },
      { action: "Refer lid lumps with atypical features, and recurrent chalazia at one site, to exclude malignancy", claims: ["EYE-LID-002"] },
    ],
  },
  reasoning: [
    { answer: "The lids spread and drain tears, supply the oily tear layer from the meibomian glands and hold the lashes away from the cornea." },
    { answer: "Glands block and the margin inflames (blepharitis); a blocked gland forms a granuloma (chalazion) or abscess (hordeolum); lax or scarred lids turn in or out." },
    { answer: "An unstable tear film and misdirected lashes or exposure damage the corneal surface; infection can spread to the lid." },
    { answer: "Bilateral gritty crusted lids; a painless lid lump or a tender pointing spot; a watery eye with a visibly in-turned or out-turned lid." },
    { answer: "Conjunctivitis, dry eye disease, allergic or contact dermatitis, preseptal or orbital cellulitis, dacryocystitis and lid tumours." },
    { answer: "Reduced vision, corneal staining, pain on eye movement or proptosis, spreading cellulitis, and a lump with ulceration, lash loss or recurrence." },
    { answer: "Warmth, massage and cleaning treat the gland problems; lubricate and protect the cornea; surgery corrects position or removes a persistent lump." },
    { answer: "Corneal involvement, suspicion of malignancy, facial nerve palsy or a scarring cause move the plan from self-care to specialist treatment." },
  ],
  twist: {
    change: "A 72-year-old man has a third 'chalazion' at exactly the same site in the upper lid, with loss of the lashes over it.",
    consequence: "Recurrence at one site with lash loss raises the possibility of sebaceous gland carcinoma. He needs referral for biopsy, not another course of warm compresses.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a chalazion is painless while a stye is tender.",
      prompt: "What is inside each lump?",
      keyPoints: ["Chalazion: blocked meibomian gland", "Leaked lipid causes sterile granulomatous inflammation", "Stye: acute staphylococcal infection of a follicle or gland", "Pus under tension causes pain"],
      model: "A chalazion is a blocked meibomian gland whose lipid leaks into the tarsal plate and provokes a slow, sterile granulomatous reaction, so it is firm and painless. A hordeolum is an acute bacterial abscess of a lash follicle or gland, with pus under tension and acute inflammation, so it is red, hot and tender.",
      rule: "Oil granuloma is quiet; pus hurts.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old woman has a watery, sore right eye. When she squeezes her eyes shut the lower lid rolls inwards and the lashes disappear from view.",
      prompt: "What is the diagnosis and what must be checked?",
      keyPoints: ["Lower lid turns in", "Lashes rub the cornea", "Stain the cornea with fluorescein", "Surgical correction"],
      model: "Involutional entropion. Stain the cornea with fluorescein to look for abrasion or ulceration, lubricate, tape the lid as a temporary measure and refer for surgery.",
      answerLabel: "Entropion",
      rule: "In-turned lid: stain the cornea.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old man has had bilateral gritty eyes with crusted lash bases for a year. Vision is normal and the corneas are clear.",
      lead: "What is the most appropriate first treatment?",
      options: [
        { text: "Daily warm compresses, lid massage and lid margin cleaning", why: "Correct. Lid hygiene is the mainstay and must be continued." },
        { text: "Topical steroid drops", why: "Not first line in primary care; risks raised pressure and masks infection.", errorType: "sequencing" },
        { text: "Oral flucloxacillin for a week", why: "Blepharitis is chronic inflammation, not acute infection.", errorType: "mechanism" },
        { text: "Urgent ophthalmology referral", why: "No red flags: vision and cornea are normal.", errorType: "application" },
        { text: "Incision and curettage", why: "This treats a persistent chalazion, not blepharitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Blepharitis is controlled, not cured, by regular lid hygiene; other treatments are added only if this fails.",
      rule: "Blepharitis: heat, massage, clean, repeat.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 30-year-old has a red, tender swelling at the upper lid margin for two days, centred on a lash, with a yellow point.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "External hordeolum", why: "Correct. Acute, tender, pointing at a lash follicle." },
        { text: "Chalazion", why: "Painless, firm and away from the margin within the tarsal plate.", errorType: "discrimination" },
        { text: "Basal cell carcinoma", why: "Slow-growing, painless, pearly and usually on the lower lid of an older person.", errorType: "discrimination" },
        { text: "Dacryocystitis", why: "Swelling is below the medial canthus over the lacrimal sac.", errorType: "reading" },
        { text: "Orbital cellulitis", why: "Would cause proptosis, painful eye movements and systemic illness.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Acute onset, tenderness and a pustule at a lash define a stye; warm compresses are usually enough.",
      rule: "Tender, pointing, at a lash: stye.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 60-year-old man recovering from Bell's palsy has a watery left eye. The lower lid hangs away from the globe and he cannot close the eye fully.",
      lead: "What is the main risk to the eye?",
      options: [
        { text: "Exposure keratopathy", why: "Correct. Paralytic ectropion and poor closure leave the cornea dry and unprotected." },
        { text: "Acute angle closure", why: "Unrelated to lid position.", errorType: "mechanism" },
        { text: "Corneal abrasion from in-turned lashes", why: "That is entropion; here the lid turns out.", errorType: "discrimination" },
        { text: "Chalazion", why: "Not a consequence of facial weakness.", errorType: "knowledge" },
        { text: "Retinal detachment", why: "No link with lid malposition.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The eye waters because the punctum is everted, yet the cornea is drying: lubricate, tape the lid closed at night and refer.",
      rule: "A watery eye can still be a dry cornea.",
    },
  },
  levels: {
    "Blocked meibomian glands and lid margin bacteria": { beginner: "Clogged oil glands and bacteria on the lid edge" },
    "Chronic lid margin inflammation (blepharitis)": { beginner: "Sore, flaky lid edges" },
    "Gritty, burning eyes with crusted lashes": { beginner: "Sandy, burning eyes and crusty lashes" },
    "Chalazion: firm painless lump in the lid": { beginner: "A painless lump from a blocked gland" },
    "Hordeolum (stye): tender red swelling that points": { beginner: "A stye: a painful spot on the lid" },
    "Age-related lid laxity, scarring or facial nerve palsy": { beginner: "A loose, scarred or weak lid" },
    "Lid margin turns in (entropion) or out (ectropion)": { beginner: "The lid rolls in or sags out" },
    "Fluorescein staining of the cornea": { beginner: "Dye shows a scratched or dry cornea" },
    "Corneal ulceration and scarring": { beginner: "The cornea can ulcerate and scar" },
  },
  enquiry: {
    opening: "Tiny Demodex mites live in the lash follicles of most older adults, with or without blepharitis.",
    questions: [
      {
        question: "Do Demodex mites cause blepharitis, or are they bystanders?",
        status: "debated",
        answer: {
          beginner: "Almost everyone carries these mites as they age, and most have no symptoms. People with sore lids often have more of them, but it is not certain whether the mites cause the soreness or simply thrive on inflamed lids.",
          student: "Mite density is higher on average in people with blepharitis, and cylindrical dandruff at the lash base is associated with infestation. An association does not show direction of cause: altered meibum and inflammation may favour mites.",
          advanced: "Proposed mechanisms include mechanical follicle blockage, a response to mite debris and bacteria carried by the mites. Treatments aimed at mites are reported to improve symptoms in some studies, but lid cleaning itself is a confounder, and how far mite reduction explains benefit is unsettled.",
        },
        discriminate: "A trial in which a mite-specific treatment is compared with identical lid hygiene alone, measuring both mite counts and symptoms, would separate the effect of killing mites from the effect of cleaning.",
        limits: "Mite counting methods vary and carriage is so common that controls are hard to define.",
        claims: ["EYE-LID-010"],
      },
    ],
  },
  sources: [S.cksChalazion, S.cksBleph, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-LID-010", text: "Tear film layers and meibomian gland function; anatomy of lid support and tear drainage; anterior and posterior blepharitis and the link with rosacea and evaporative dry eye; chalazion as lipogranulomatous inflammation; external and internal hordeolum; involutional, cicatricial and paralytic entropion and ectropion; corneal damage from lashes and exposure; preseptal and orbital cellulitis; sebaceous gland carcinoma masquerading as chalazion; Demodex association. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-LID-001", text: "Blepharitis is chronic, often bilateral lid-margin inflammation: anterior (staphylococcal or seborrhoeic), posterior (meibomian gland dysfunction) or mixed; associated with seborrhoeic dermatitis, rosacea and dry eye; complications include styes, chalazia, conjunctivitis and rarely keratopathy. Diagnosis is clinical (burning, itching, crusting, worse in the morning); tests are not routine. Management: lid hygiene and warm compresses, explaining it is chronic and needs ongoing care, managing associated conditions, topical antibiotics when appropriate, and referral for atypical features.", source: "nice-cks-blepharitis", locator: "CKS Blepharitis: Summary", review: "unreviewed" },
    { id: "EYE-LID-002", text: "A chalazion is a sterile chronic granuloma from a blocked meibomian gland: a firm painless lid lump of 2 to 8 mm developing over weeks, usually away from the margin. Risk factors include styes, blepharitis, seborrhoeic dermatitis, rosacea, diabetes and pregnancy. Most resolve with warm compresses and lid massage over weeks to months; antibiotics are not routinely prescribed. Same-day referral for suspected periorbital or orbital cellulitis; suspected cancer referral for atypical features (margin distortion, lash loss, ulceration, bleeding); refer large, function-affecting or uncertain lesions, and persistent or recurrent lesions for biopsy to exclude cancer (including sebaceous gland carcinoma).", source: "nice-cks-meibomian-cyst-chalazion", locator: "CKS Meibomian cyst (chalazion): Summary", review: "unreviewed" },
    { id: "EYE-LID-020", text: "Fluorescein staining; biopsy of atypical lesions; corneal checks and urgent referral; entropion and ectropion care and surgery; incision and curettage; oral tetracycline for meibomian gland dysfunction; preseptal cellulitis antibiotics. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
