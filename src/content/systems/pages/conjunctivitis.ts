import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Conjunctivitis (infective and allergic). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const conjunctivitis: TopicPage = {
  slug: "conjunctivitis",
  vignette: {
    text:
      "A 26-year-old nursery worker has had a red, gritty right eye for three days, and since yesterday the left eye has started too. Her lids are stuck together with yellow crusts each morning and she wipes away sticky discharge through the day. Several children at the nursery have had 'sticky eyes'. Her vision is normal once she blinks the discharge away, bright light does not bother her, and she does not wear contact lenses. Both eyes are red all over, most of all inside the lower lids. The corneas are clear and the pupils are equal and react briskly.",
    question: "Which features tell you this red eye is safe to manage without a specialist?",
    reveal:
      "Acute bacterial conjunctivitis. Infection inflames the thin membrane over the white of the eye and inside the lids, giving diffuse redness, grittiness and a sticky purulent discharge. Normal vision, no true pain or photophobia, a clear cornea and a normal pupil separate it from the dangerous causes of a red eye. It usually settles on its own within a week or two; hygiene measures are the mainstay, and chloramphenicol drops are used if it is severe or not settling.",
  },
  summary: {
    beginner:
      "The conjunctiva is the thin clear skin over the white of the eye and the inside of the eyelids. Germs or allergy can inflame it, making the eye red, gritty and runny or sticky. Sight stays normal and it usually clears up by itself. Bad pain, blurred sight or dislike of light mean something more serious.",
    student:
      "Conjunctivitis is inflammation of the conjunctiva: infective (viral, most often adenovirus; bacterial, most often Staphylococcus aureus, Streptococcus pneumoniae or Haemophilus influenzae) or allergic. All give a diffusely red, gritty eye with normal acuity, a clear cornea and a normal pupil. Discharge points to the cause: purulent and sticky in bacterial, watery in viral (with follicles and a tender preauricular node), and stringy with marked itch in allergic. Most infective cases are self-limiting; advise hygiene and consider topical chloramphenicol for severe or persistent bacterial cases. Allergic disease is treated with allergen avoidance, topical antihistamines or mast cell stabilisers. Conjunctivitis in the first month of life (ophthalmia neonatorum) needs urgent same-day assessment for gonococcal and chlamydial infection.",
    advanced:
      "Clinical features separate bacterial from viral disease only imperfectly, and antibiotics shorten bacterial conjunctivitis modestly at best, which is why delayed or no prescribing is reasonable. Hyperacute purulent conjunctivitis (gonococcal) can perforate the cornea and needs systemic treatment; chronic follicular conjunctivitis in a sexually active adult suggests chlamydia; adenoviral keratoconjunctivitis can leave subepithelial corneal infiltrates that blur vision for months.",
  },
  normal: {
    beginner: "The conjunctiva keeps the eye moist and is washed clean by tears and blinking.",
    student:
      "The conjunctiva is a vascular mucous membrane lining the lids (tarsal) and covering the sclera (bulbar) up to the limbus. Goblet cells add mucin to the tear film; tears carry lysozyme, lactoferrin and IgA. It contains lymphoid tissue and mast cells.",
    advanced: "Conjunctival vessels are superficial, move with the membrane and are fuller towards the fornices; the deeper ciliary vessels around the limbus fill in corneal and intraocular inflammation.",
  },
  keyPoints: [
    "Red, gritty eye with discharge, normal vision, clear cornea, normal pupil.",
    "Sticky pus: bacterial. Watery with a preauricular node: viral. Itchy: allergic.",
    "Most infective conjunctivitis resolves without antibiotics; hygiene stops spread.",
    "Pain, photophobia, reduced vision, a contact lens or redness around the cornea are red flags for same-day eye assessment.",
    "Conjunctivitis in a baby under one month old is an emergency until gonococcus and chlamydia are excluded.",
  ],
  mechanism: [
    {
      id: "exposure",
      kind: "trigger",
      label: "Bacteria, virus or allergen reaches the conjunctiva",
      why: {
        beginner: "Germs arrive on fingers, towels or droplets; pollen and dust arrive in the air.",
        student: "Adenovirus spreads by hands and fomites and is highly contagious. Bacteria overcome tear defences. Allergens cross-link IgE on conjunctival mast cells in sensitised people. In neonates the source is the birth canal.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Conjunctival vessels dilate and leak",
      from: [{ id: "exposure", verb: "triggers inflammation, so", type: "causes" }],
      why: {
        beginner: "The membrane reacts as skin does to an infection or a sting: more blood flows in and fluid and cells leak out.",
        student: "Vasodilatation, oedema (chemosis) and exudate of inflammatory cells. The cornea and the inside of the eye are not involved, so the pupil and acuity are spared.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "red",
      kind: "sign",
      label: "Diffuse redness, worst in the fornices",
      from: [{ id: "inflam", verb: "is seen as", type: "causes" }],
      predict: "The inflamed vessels are the superficial ones. Where will the redness be greatest: next to the cornea or out towards the lids?",
      why: {
        beginner: "The whole white of the eye and the lining of the lids look red, most of all inside the lids.",
        student: "Superficial conjunctival injection is greatest in the fornices and tarsal conjunctiva and fades towards the limbus. Redness concentrated around the cornea (ciliary flush) means keratitis, uveitis or acute glaucoma instead.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Gritty eye with discharge",
      from: [{ id: "inflam", verb: "produces exudate, felt as", type: "causes" }],
      why: {
        beginner: "The eye feels as if it has sand in it and it waters or makes pus. Lids may be stuck together on waking.",
        student: "Neutrophil-rich exudate is purulent (bacterial); a lymphocytic response gives watery discharge (viral); mucus strands suggest allergy. Vision clears with blinking.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "follicles",
      kind: "sign",
      label: "Follicles and preauricular node (viral)",
      from: [{ id: "inflam", verb: "in viral infection recruits lymphoid tissue, giving", type: "causes" }],
      why: {
        beginner: "With a virus, small pale bumps appear inside the lower lid and a gland in front of the ear may be tender.",
        student: "Follicles are lymphoid aggregates (viral and chlamydial). A tender preauricular node and a recent cold point to adenovirus. Papillae, with a central vessel, are seen in bacterial and allergic disease.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itching in both eyes (allergic)",
      from: [{ id: "exposure", verb: "when an allergen degranulates mast cells, causes", type: "causes" }],
      why: {
        beginner: "In allergy the eyes itch, both together, often with sneezing and a runny nose.",
        student: "Type I hypersensitivity: histamine release causes itch, chemosis and watery or stringy discharge. Seasonal with hay fever, or perennial with house dust mite.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "swab",
      kind: "lab",
      label: "Swabs identify the organism in selected cases",
      from: [{ id: "discharge", verb: "when severe, persistent or neonatal is tested by", type: "reveals" }],
      why: {
        beginner: "Most people need no tests. A swab is sent for newborn babies and for severe or stubborn cases.",
        student: "Bacterial culture, and tests for Neisseria gonorrhoeae and Chlamydia trachomatis, in neonates, hyperacute purulent disease and conjunctivitis that persists.",
      },
      claims: ["EYE-CONJ-001", "EYE-CONJ-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread to the other eye and to contacts",
      from: [{ id: "discharge", verb: "carries organisms, allowing", type: "risk" }],
      why: {
        beginner: "Germs in the discharge travel on fingers and towels to the other eye and to other people.",
        student: "Infective conjunctivitis typically starts in one eye and involves the second within days. Outbreaks of adenovirus occur in households, nurseries and eye clinics.",
      },
      claims: ["EYE-CONJ-010"],
    },
    {
      id: "cornea",
      kind: "complication",
      label: "Corneal involvement and visual loss",
      from: [{ id: "inflam", verb: "with virulent organisms extends to the cornea, causing", type: "risk" }],
      why: {
        beginner: "A few germs can attack the clear window of the eye and scar it. Newborn babies are most at risk.",
        student: "Gonococcus can penetrate intact corneal epithelium and perforate the eye; chlamydia causes scarring; adenovirus can leave corneal infiltrates. Pain, photophobia or reduced acuity signal corneal disease.",
      },
      claims: ["EYE-CONJ-010"],
    },
  ],
  mindMap: [
    { label: "Bacterial", items: ["Purulent sticky discharge", "Lids stuck on waking", "Staphylococcus, Streptococcus, Haemophilus", "Gonococcus: hyperacute, severe"] },
    { label: "Viral", items: ["Watery discharge", "Follicles", "Tender preauricular node", "Recent cold", "Adenovirus, very contagious"] },
    { label: "Allergic", items: ["Itch", "Both eyes", "Chemosis", "Hay fever, asthma or eczema", "Seasonal or perennial"] },
    { label: "Special groups", items: ["Neonate (ophthalmia neonatorum)", "Contact lens wearer", "Sexually active adult with chronic symptoms (chlamydia)"] },
    { label: "Red flags", items: ["Reduced vision", "Photophobia", "Marked pain", "Ciliary flush", "Abnormal pupil", "Corneal opacity or staining"] },
  ],
  presentation: {
    symptoms: [
      { text: "Red eye, one then both", node: "red", presents: ["red-eye"] },
      { text: "Gritty, burning discomfort rather than true pain", node: "discharge", presents: ["eye-pain-discomfort"] },
      { text: "Sticky or watery discharge; lids stuck together in the morning", node: "discharge" },
      { text: "Intense itching with sneezing and a runny nose in allergic disease", node: "itch" },
    ],
    signs: [
      { text: "Diffuse conjunctival redness, most marked inside the lids; normal acuity, clear cornea, normal pupil", node: "red" },
      { text: "Follicles on the lower tarsal conjunctiva and a tender preauricular node", node: "follicles" },
      { text: "Conjunctival swelling (chemosis) and lid oedema, prominent in allergy", node: "itch" },
      { text: "Profuse pus reforming as fast as it is wiped away: hyperacute infection", node: "cornea" },
    ],
    labs: [
      { text: "Usually none needed", node: "swab" },
      { text: "Swabs positive for gonococcus or chlamydia in neonatal or persistent disease", node: "swab" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: visual acuity, pupils, pattern of redness, cornea, and lid eversion",
        shows: {
          beginner: "Whether this is simple conjunctivitis or a red eye that needs a specialist the same day.",
          student: "The diagnosis is clinical. Document acuity in every red eye. Ask about contact lenses, trauma, photophobia and pain; look for ciliary flush and corneal opacity.",
        },
        node: "red",
        claims: ["EYE-CONJ-020"],
      },
    ],
    confirmatory: [
      { test: "Fluorescein staining of the cornea", shows: "An epithelial defect, ulcer or dendritic pattern when there is pain, photophobia or contact lens wear; normal in simple conjunctivitis.", node: "cornea", claims: ["EYE-CONJ-020"] },
    ],
    definitive: [
      { test: "Conjunctival swabs for bacterial culture, gonococcus and chlamydia", shows: "The organism in neonates, hyperacute purulent conjunctivitis and disease that fails to settle; positive sexually transmitted results lead to testing and treatment of partners or the mother.", node: "swab", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day ophthalmology assessment for red flags: reduced vision, photophobia, significant pain, contact lens wear with a painful red eye, corneal involvement, or any conjunctivitis in the first month of life", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
    ],
    firstLine: [
      { action: "Infective: explain that it is self-limiting, viral usually within 7 days and bacterial within 5 to 10 days; clean lids with cooled boiled water, use cool compresses and lubricant drops, and stop contact lens wear until it has settled", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
      { action: "Hygiene to limit spread: hand washing, separate towels and pillows. Exclusion from school or nursery is not routinely needed", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
      { action: "Allergic: avoid the allergen, cool compresses, topical antihistamine or a mast cell stabiliser such as sodium cromoglicate, with an oral antihistamine if there are nasal symptoms", claims: ["EYE-CONJ-020"] },
    ],
    definitive: [
      { action: "Bacterial conjunctivitis that is severe or not settling: topical chloramphenicol drops or ointment (fusidic acid drops are an alternative); a delayed prescription is reasonable", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
    ],
    escalation: [
      { action: "Ophthalmia neonatorum, suspected gonococcal or chlamydial conjunctivitis: urgent referral, swabs and systemic antibiotics, with assessment of the mother or sexual partners", claims: ["EYE-CONJ-001", "EYE-CONJ-020"] },
      { action: "Persistent symptoms, or severe allergic eye disease needing topical corticosteroids: refer, as steroid drops should be started and supervised by ophthalmology", claims: ["EYE-CONJ-020"] },
    ],
  },
  reasoning: [
    { answer: "The conjunctiva is a vascular mucous membrane protected by tears, blinking and local immunity." },
    { answer: "Infection or allergy inflames it; the cornea and inner eye are spared." },
    { answer: "Superficial vessels dilate and exudate forms: redness, grittiness and discharge, with spread to the other eye." },
    { answer: "A red, gritty, discharging eye with normal vision, a clear cornea and a normal pupil." },
    { answer: "Keratitis, anterior uveitis, acute angle-closure glaucoma, scleritis and episcleritis, subconjunctival haemorrhage, blepharitis, dry eye, foreign body." },
    { answer: "Reduced vision, photophobia, real pain, ciliary flush, an abnormal pupil, contact lens wear, or age under one month." },
    { answer: "Most cases are self-limiting: support, hygiene, and antibiotics or anti-allergy drops only where they add benefit." },
    { answer: "A neonate, profuse pus, a contact lens or any corneal sign changes this from self-care to urgent referral." },
  ],
  twist: {
    change: "The same woman wears monthly soft contact lenses, and her red eye is painful and sensitive to light, with a small white spot on the cornea.",
    consequence: "This is microbial keratitis until proven otherwise, not conjunctivitis. She needs same-day ophthalmology for corneal scrapes and intensive antibiotic drops; the lens should be removed and kept for culture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why vision, the pupil and the cornea are normal in conjunctivitis but not in other causes of an acutely red eye.",
      prompt: "Which tissue is inflamed, and which structures does light pass through?",
      keyPoints: ["Inflammation is confined to the conjunctiva", "The conjunctiva is outside the visual axis", "Cornea and anterior chamber are not involved", "Deep (ciliary) vessels and the iris are unaffected"],
      model: "Conjunctivitis involves only the superficial mucous membrane, which does not lie in the path of light. The cornea stays clear, the anterior chamber is quiet and the iris is not irritated, so acuity and the pupil are normal and redness is superficial and peripheral. Keratitis, uveitis and acute glaucoma involve the cornea or inner eye, so they blur vision, cause photophobia and a ciliary flush, and alter the pupil.",
      rule: "Conjunctivitis spares sight, cornea and pupil.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has had a watery red left eye for four days after a cold; the right eye became red yesterday. There are pale bumps inside the lower lids and a tender lump in front of the left ear. Acuity is normal.",
      prompt: "What is the most likely cause?",
      keyPoints: ["Watery discharge", "Recent upper respiratory infection", "Follicles", "Tender preauricular node"],
      model: "Viral (adenoviral) conjunctivitis: watery discharge, follicles and a tender preauricular lymph node after a cold.",
      answerLabel: "Viral conjunctivitis (adenovirus)",
      rule: "Watery, follicles, preauricular node: virus.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 14-year-old with eczema has had red, watery eyes every May for three years.",
      lead: "Which feature most strongly supports allergic conjunctivitis?",
      options: [
        { text: "Itching", why: "Correct. Itch is the hallmark of allergic eye disease, from histamine release." },
        { text: "Purulent discharge", why: "Suggests bacterial infection.", errorType: "discrimination" },
        { text: "A tender preauricular node", why: "Suggests adenoviral infection.", errorType: "discrimination" },
        { text: "Photophobia with reduced acuity", why: "Suggests corneal or intraocular disease, not simple conjunctivitis.", errorType: "reading" },
        { text: "Involvement of one eye only", why: "Allergic disease is typically bilateral.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bilateral itch, seasonality and an atopic history point to allergy.",
      rule: "If it itches, think allergy.",
    },
    q4: {
      kind: "management",
      stem: "A 5-day-old baby has swollen lids and profuse pus pouring from both eyes.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent same-day referral for swabs and systemic antibiotics", why: "Correct. Gonococcal and chlamydial infection must be excluded; gonococcus can perforate the cornea." },
        { text: "Chloramphenicol drops and review in a week", why: "Topical treatment alone is inadequate for possible gonococcal or chlamydial infection.", errorType: "application" },
        { text: "Lid massage for a blocked tear duct", why: "A blocked duct gives a watery or mildly sticky white eye, not profuse pus with lid swelling.", errorType: "discrimination" },
        { text: "Reassure that sticky eyes are normal in newborns", why: "Misses a sight-threatening infection.", errorType: "knowledge" },
        { text: "Sodium cromoglicate drops", why: "An allergy treatment; allergy does not occur at this age.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Purulent conjunctivitis in the first month of life is ophthalmia neonatorum: urgent assessment, swabs, systemic treatment and treatment of the mother and her partner.",
      rule: "Pus in a newborn's eye: refer the same day.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old teacher has two days of bilateral sticky red eyes. Vision is normal, there is no pain or photophobia, the corneas are clear and she does not wear contact lenses.",
      lead: "What is the best initial advice?",
      options: [
        { text: "Self-care and hygiene, with antibiotic drops only if severe or not settling", why: "Correct. Most cases resolve without treatment; antibiotics add little." },
        { text: "Oral antibiotics", why: "Not indicated for simple bacterial conjunctivitis.", errorType: "application" },
        { text: "Steroid eye drops", why: "Can worsen undiagnosed herpetic keratitis and raise eye pressure; not for primary care use here.", errorType: "knowledge" },
        { text: "Stay off work until all discharge has stopped", why: "Exclusion is not routinely needed; hygiene is advised.", errorType: "threshold" },
        { text: "Same-day ophthalmology referral", why: "No red flags are present.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Uncomplicated infective conjunctivitis is self-limiting. Safety-net for pain, photophobia, loss of vision or failure to settle.",
      rule: "No red flags: hygiene first, drops if needed.",
    },
  },
  levels: {
    "Bacteria, virus or allergen reaches the conjunctiva": { beginner: "Germs or pollen reach the eye" },
    "Conjunctival vessels dilate and leak": { beginner: "The eye's lining becomes inflamed" },
    "Diffuse redness, worst in the fornices": { beginner: "Red all over, most inside the lids" },
    "Gritty eye with discharge": { beginner: "Gritty, runny or sticky eye" },
    "Follicles and preauricular node (viral)": { beginner: "Bumps inside the lid, sore gland by the ear" },
    "Itching in both eyes (allergic)": { beginner: "Itchy eyes in allergy" },
    "Swabs identify the organism in selected cases": { beginner: "A swab finds the germ when needed" },
    "Spread to the other eye and to contacts": { beginner: "It spreads to the other eye and other people" },
    "Corneal involvement and visual loss": { beginner: "Rarely, the clear window is damaged" },
  },
  enquiry: {
    opening: "Bacterial conjunctivitis is an infection that antibiotics can kill, yet standard advice is often not to prescribe them.",
    questions: [
      {
        question: "Why hold back antibiotics for an infection that antibiotics treat?",
        status: "established",
        answer: {
          beginner: "The eye clears most of these infections by itself in about a week. Drops speed this up only a little, and many red sticky eyes are caused by viruses that drops cannot touch.",
          student: "Tears, blinking and local immunity clear most bacterial conjunctivitis. Topical antibiotics give a modest gain in early recovery, serious complications are rare without them, and bacterial and viral disease cannot be told apart reliably at the bedside. Self-care with a safety net, or a delayed prescription, is therefore reasonable.",
          advanced: "The size of the benefit depends on who is studied: it is larger in culture-proven disease and smaller in unselected primary care populations, where many cases are viral. Whether treatment meaningfully reduces transmission in nurseries and schools is less well established than its effect on symptoms.",
        },
        discriminate: "If antibiotics mattered greatly, untreated groups in trials would show many more complications and much slower recovery; the question is how small the difference is in the population being treated.",
        limits: "This reasoning does not apply to neonates, contact lens wearers, hyperacute purulent disease or people with corneal signs.",
        claims: ["EYE-CONJ-010", "EYE-CONJ-020"],
      },
    ],
  },
  sources: [S.cksConjInf, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-CONJ-010", text: "Structure and defences of the conjunctiva; common bacterial and viral organisms; type I hypersensitivity in allergic conjunctivitis; superficial injection versus ciliary flush; discharge types, follicles, papillae and preauricular lymphadenopathy; sparing of acuity, cornea and pupil; contagious spread; corneal complications of gonococcal, chlamydial and adenoviral infection; self-limiting course of bacterial conjunctivitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-CONJ-001", text: "Infective conjunctivitis is most often viral (adenovirus); bacterial causes are mainly Streptococcus pneumoniae, Staphylococcus aureus and Haemophilus influenzae; hyperacute disease is typically gonococcal. Viral usually resolves within 7 days and bacterial within 5 to 10 days; viral and bacterial are hard to tell apart clinically. Exclude serious causes of red eye. Do not swab routinely; swab if not needing referral and not responding. Refer urgently with red flags, ophthalmia neonatorum, suspected gonococcal, chlamydial or herpes infection, orbital or periorbital cellulitis, severe disease (corneal ulcer, keratitis, pseudomembrane), recent intraocular surgery, severe systemic disease or corneal involvement with soft contact lenses. Primary care: reassure, lid cleaning, cool compresses, lubricants, avoid contact lenses, infection control, and judicious topical chloramphenicol or fusidic acid if bacterial is suspected, possibly as a delayed prescription.", source: "nice-cks-conjunctivitis-infective", locator: "CKS Conjunctivitis - infective: Summary", review: "unreviewed" },
    { id: "EYE-CONJ-020", text: "Full examination detail and fluorescein staining; school exclusion not routinely needed; allergic conjunctivitis treatment (antihistamine, sodium cromoglicate, oral antihistamine); systemic antibiotics in neonatal and sexually transmitted conjunctivitis; ophthalmology-supervised steroid drops. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
