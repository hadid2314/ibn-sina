import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Corneal abrasion and corneal ulcer (microbial keratitis). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const cornealUlcerAbrasion: TopicPage = {
  slug: "corneal-ulcer-abrasion",
  vignette: {
    text:
      "A 24-year-old student comes to the emergency department with a right eye that has become very painful and red over a day. She cannot bear bright light, the eye waters constantly and her vision is blurred. She wears monthly soft contact lenses, often sleeps in them, and swam in them on holiday last week. The eye is red, most of all in a ring around the cornea. There is a round white spot near the centre of the cornea, and a thin level of white fluid lies at the bottom of the front chamber. With fluorescein and a blue light, the area over the spot glows green.",
    question: "What does the white spot tell you that the green staining alone does not?",
    reveal:
      "Microbial keratitis (an infected corneal ulcer) related to contact lens wear. Green staining shows that surface cells are missing, as in a simple scratch. A white spot means bacteria and white cells have entered the deeper cornea, and the fluid level is pus in the front of the eye. This threatens sight within hours to days. She needs same-day ophthalmology, corneal scrapes for culture, hourly antibiotic drops, and no contact lenses.",
  },
  summary: {
    beginner:
      "The cornea is the clear window at the front of the eye. A scratch on it (abrasion) is very painful but heals in a day or two. If germs get into the scratch they can eat into the window and form an ulcer, which can scar it and damage sight. Contact lens wearers are most at risk, so a painful red eye in someone who wears lenses needs to be seen the same day.",
    student:
      "A corneal abrasion is a traumatic defect of the corneal epithelium: sudden pain, foreign body sensation, watering and photophobia, with a fluorescein-staining defect and a clear underlying cornea. It heals within about one to three days; treat with topical antibiotic prophylaxis and analgesia after excluding a retained foreign body and penetrating injury. A corneal ulcer (microbial keratitis) is infection of the stroma beneath an epithelial defect: a white infiltrate, ciliary injection, reduced vision and sometimes a hypopyon. Causes are bacterial (notably Pseudomonas aeruginosa in contact lens wearers), herpes simplex virus (dendritic ulcer), fungal and Acanthamoeba. It needs same-day ophthalmology, corneal scrapes and intensive topical antimicrobials.",
    advanced:
      "Stromal destruction is driven as much by host neutrophil proteases as by the organism, which is why sterilising the ulcer does not immediately stop thinning and why steroids are used only under specialist supervision once infection is controlled. In herpes simplex epithelial keratitis, topical steroid given alone lets a dendritic ulcer enlarge into a geographic ulcer. Loss of corneal sensation (after herpetic disease, trigeminal lesions or in diabetes) removes the pain warning and impairs healing.",
  },
  normal: {
    beginner: "The cornea is clear, has no blood vessels and is packed with nerve endings, so it is the most sensitive surface of the body. Its top layer renews itself quickly.",
    student:
      "From front to back: epithelium, Bowman's layer, stroma, Descemet's membrane and endothelium. The epithelium is a barrier to organisms and regenerates from limbal stem cells. The stroma's regular collagen and relative dehydration (maintained by the endothelial pump) keep it transparent. Sensation is from the ophthalmic division of the trigeminal nerve.",
    advanced: "Being avascular, the cornea relies on tears, aqueous and atmospheric oxygen; an overnight contact lens lowers oxygen supply and causes microtrauma, and the lens and its case carry biofilm.",
  },
  keyPoints: [
    "Abrasion: sudden pain after minor trauma, fluorescein stains, cornea beneath is clear.",
    "Ulcer: a white corneal spot with a painful, photophobic red eye, with or without a hypopyon.",
    "A contact lens wearer with a painful red eye has microbial keratitis until proven otherwise: same-day ophthalmology.",
    "Evert the upper lid to look for a foreign body; a high-velocity injury needs exclusion of a penetrating wound.",
    "Do not give topical anaesthetic to take home, and do not give steroid drops to an undiagnosed red eye.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Trauma, foreign body or contact lens wear",
      why: {
        beginner: "A fingernail, twig, speck of grit or a contact lens scrapes the surface of the eye.",
        student: "Mechanical injury, a foreign body under the upper lid, dry or exposed eyes and contact lens overwear all breach the epithelium. Contact lenses also deliver organisms.",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "defect",
      kind: "process",
      label: "Epithelial defect (abrasion)",
      from: [{ id: "insult", verb: "strips surface cells, leaving", type: "causes" }],
      why: {
        beginner: "A patch of the thin top layer is rubbed off.",
        student: "Loss of epithelium exposes Bowman's layer and the subepithelial nerve plexus, and removes the main barrier to infection.",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe pain, watering, photophobia",
      from: [{ id: "defect", verb: "exposes nerve endings, felt as", type: "causes" }],
      why: {
        beginner: "The bared nerve endings fire with every blink, so the eye hurts, waters and screws shut in bright light.",
        student: "Trigeminal stimulation causes sharp pain, a foreign body sensation, reflex lacrimation and lid spasm. Reflex ciliary spasm adds photophobia. Pain relieved by a drop of topical anaesthetic is from the surface of the eye.",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "stain",
      kind: "lab",
      label: "Fluorescein stains the defect green",
      from: [{ id: "defect", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An orange dye sticks only where surface cells are missing and glows green under a blue light.",
        student: "Fluorescein is taken up by exposed basement membrane and stroma and fluoresces under cobalt blue light. Linear vertical scratches suggest a foreign body under the upper lid; a branching pattern is a dendritic ulcer.",
      },
      claims: ["EYE-COR-001", "EYE-COR-020"],
    },
    {
      id: "heal",
      kind: "compensation",
      label: "Epithelium slides and regrows over one to three days",
      from: [{ id: "defect", verb: "is repaired as", type: "compensates" }],
      why: {
        beginner: "Neighbouring cells slide across to cover the gap and then multiply. Most scratches heal without a scar.",
        student: "Epithelial migration then proliferation from limbal stem cells. Injury confined to the epithelium heals without scarring; poor adhesion of new cells can cause recurrent erosion.",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Organisms invade the stroma (corneal ulcer)",
      from: [{ id: "defect", verb: "lets in bacteria, virus, fungus or amoeba, so", type: "risk" }],
      predict: "The cornea is clear because its collagen is regularly arranged and it contains no cells. What will you see when neutrophils pour into it?",
      why: {
        beginner: "Germs enter through the gap and multiply in the deeper layer, and the body's white cells follow them in.",
        student: "Pseudomonas in lens wearers progresses fast; Staphylococcus and Streptococcus are also common. Herpes simplex reactivates from the trigeminal ganglion. Fungi follow injury with plant matter; Acanthamoeba follows lens contact with tap or swimming water and causes pain out of proportion to the signs.",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "infiltrate",
      kind: "sign",
      label: "White corneal infiltrate, ciliary flush, hypopyon",
      from: [{ id: "infection", verb: "draws in white cells, seen as", type: "causes" }],
      why: {
        beginner: "A white spot appears on the clear window, the eye is red around the cornea, and pus may settle in the front of the eye.",
        student: "Stromal infiltrate with an overlying staining defect, circumcorneal injection, reduced acuity, and a hypopyon (a level of white cells in the anterior chamber, usually sterile).",
      },
      claims: ["EYE-COR-010"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Scarring, perforation and loss of vision",
      from: [{ id: "infection", verb: "destroys stromal collagen, leading to", type: "risk" }],
      why: {
        beginner: "The ulcer heals with a cloudy scar, or eats right through the window, letting infection into the eye.",
        student: "Stromal healing leaves an opacity; central scars reduce acuity. Enzymatic melting can thin the cornea to perforation, with endophthalmitis. A corneal graft may be needed.",
      },
      claims: ["EYE-COR-010"],
    },
  ],
  mindMap: [
    { label: "Causes of abrasion", items: ["Fingernail or twig", "Foreign body under the lid", "Contact lens", "Chemical or ultraviolet injury"] },
    { label: "Organisms in ulcers", items: ["Pseudomonas (contact lenses)", "Staphylococcus and Streptococcus", "Herpes simplex (dendritic)", "Fungi (plant injury)", "Acanthamoeba (water and lenses)"] },
    { label: "Risk factors for ulcer", items: ["Contact lens wear, especially overnight", "Trauma", "Dry or exposed eye", "Reduced corneal sensation", "Immunosuppression or steroid drops"] },
    { label: "Examination", items: ["Visual acuity", "Fluorescein and blue light", "Evert the upper lid", "Pupil shape and anterior chamber", "Seidel test for a leak"] },
    { label: "Complications", items: ["Recurrent erosion", "Corneal scar", "Perforation", "Endophthalmitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden sharp eye pain and a feeling of something in the eye", node: "pain", presents: ["eye-pain-discomfort"] },
      { text: "Watering, sensitivity to light and difficulty opening the eye", node: "pain" },
      { text: "History of a scratch, grit, grinding or hammering metal, or contact lens wear", node: "insult", presents: ["eye-trauma"] },
      { text: "Blurred vision, more marked with a central lesion or an ulcer", node: "infiltrate", presents: ["vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Red eye, with redness around the cornea in keratitis", node: "infiltrate", presents: ["red-eye"] },
      { text: "Abrasion: staining defect with a clear cornea beneath and a quiet anterior chamber", node: "stain" },
      { text: "Ulcer: white or grey spot in the cornea with overlying staining, with or without a hypopyon", node: "infiltrate" },
      { text: "Branching (dendritic) staining pattern in herpes simplex keratitis, often with reduced corneal sensation", node: "infection" },
    ],
    labs: [
      { text: "Fluorescein uptake under cobalt blue light", node: "stain" },
      { text: "Organism grown from corneal scrapes, the contact lens or its case", node: "infection" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, then examination with topical anaesthetic, fluorescein and a blue light, including eversion of the upper lid",
        shows: {
          beginner: "How well the eye sees, where the scratch is, and whether a speck is hiding under the lid.",
          student: "Size and site of the epithelial defect, any infiltrate, and a subtarsal foreign body. Record acuity first in every eye injury.",
        },
        node: "stain",
        claims: ["EYE-COR-001"],
      },
      { test: "Check pupil shape, anterior chamber depth and for leaking aqueous (Seidel test) after any sharp or high-velocity injury", shows: "A penetrating injury: a peaked pupil, shallow chamber or a stream of diluted fluorescein from the wound.", node: "insult", claims: ["EYE-COR-001", "EYE-COR-020"] },
    ],
    confirmatory: [
      { test: "Slit-lamp examination by ophthalmology", shows: "Depth and size of the infiltrate, corneal thinning, anterior chamber cells and hypopyon; separates a sterile abrasion from an ulcer.", node: "infiltrate", claims: ["EYE-COR-020"] },
    ],
    definitive: [
      { test: "Corneal scrapes for microscopy and culture (bacterial, fungal, Acanthamoeba) and viral PCR where herpes is suspected; culture of the contact lens and case", shows: "The organism and its sensitivities, to direct treatment.", node: "infection", claims: ["EYE-COR-020"] },
      { test: "Orbital imaging (X-ray or CT, not MRI) when a metallic intraocular foreign body is possible", shows: "A retained fragment after hammering or grinding metal.", node: "insult", claims: ["EYE-COR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Chemical injury: irrigate copiously at once with saline or water for at least 20 to 30 minutes, before anything else, then urgent ophthalmology", claims: ["EYE-COR-001"] },
      { action: "Suspected ulcer, contact lens wearer with a painful red eye, suspected penetrating injury or reduced vision: same-day ophthalmology; remove the lens and keep it and its case for culture", claims: ["EYE-COR-001", "EYE-COR-020"] },
    ],
    firstLine: [
      { action: "Simple abrasion: remove a loose superficial foreign body if able, offer analgesia and lubricants, and consider topical chloramphenicol to prevent infection", detail: "A cycloplegic drop can ease ciliary spasm. Eye pads are not routinely needed. Topical anaesthetic is for examination only: repeated use delays healing and hides worsening.", claims: ["EYE-COR-001"] },
      { action: "No contact lens wear until healed; follow up at 24 hours, sooner if pain or vision worsens; discuss with ophthalmology if not better by then", claims: ["EYE-COR-001"] },
    ],
    definitive: [
      { action: "Bacterial ulcer: intensive (initially hourly) topical broad-spectrum antibiotic, usually a fluoroquinolone, adjusted to culture results, with daily review at first", claims: ["EYE-COR-020"] },
      { action: "Herpes simplex dendritic ulcer: topical antiviral (aciclovir or ganciclovir); avoid topical steroids", claims: ["EYE-COR-020"] },
    ],
    escalation: [
      { action: "Fungal or Acanthamoeba keratitis, a large or central ulcer, or failure to respond: specialist corneal care, prolonged specific antimicrobials and sometimes admission", claims: ["EYE-COR-020"] },
      { action: "Threatened or actual perforation, or a dense central scar: tissue glue, or corneal graft", claims: ["EYE-COR-020"] },
    ],
  },
  reasoning: [
    { answer: "The cornea is a clear, avascular, densely innervated window whose epithelium is the barrier to infection." },
    { answer: "Trauma or a contact lens removes epithelium (abrasion); organisms may then invade the stroma (ulcer)." },
    { answer: "Exposed nerves cause pain, watering and photophobia; infection brings a white infiltrate, hypopyon, scarring or perforation." },
    { answer: "A painful, watering, photophobic red eye that stains with fluorescein; a white corneal spot marks an ulcer." },
    { answer: "Conjunctivitis, subtarsal or corneal foreign body, anterior uveitis, acute angle-closure glaucoma, scleritis, penetrating injury, ultraviolet keratitis, dry eye." },
    { answer: "Contact lens wear, a white corneal spot, hypopyon, reduced vision, a high-velocity or chemical injury, or an irregular pupil." },
    { answer: "Abrasion: protect from infection and let it heal. Ulcer: identify the organism and treat intensively to limit scarring." },
    { answer: "A lens wearer, an infiltrate or a dendritic pattern turns a simple scratch into a same-day specialist problem and changes the drug." },
  ],
  twist: {
    change: "A 30-year-old who does not wear contact lenses has a similar painful, photophobic red eye, but the fluorescein shows a fine branching pattern like a twig, and the cornea is less sensitive to touch than the other side.",
    consequence: "This is a herpes simplex dendritic ulcer. Treatment is a topical antiviral under ophthalmology, not antibacterial drops alone, and steroid drops must be avoided because they let the ulcer spread.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small corneal abrasion is so painful yet usually heals without affecting vision.",
      prompt: "Which layer is lost, what lies just beneath it, and how is it replaced?",
      keyPoints: ["Only the epithelium is lost", "Dense trigeminal nerve endings are exposed", "Epithelium regenerates by sliding and proliferation from limbal stem cells", "The stroma is intact, so there is no scar"],
      model: "An abrasion removes epithelium and exposes the dense subepithelial plexus of trigeminal nerve endings, causing severe pain, watering and photophobia. The epithelium regenerates within days by migration and proliferation from limbal stem cells. Because the stroma, which gives the cornea its transparency, is undamaged, healing leaves no scar.",
      rule: "Epithelium hurts and heals; stroma scars.",
    },
    q2: {
      kind: "recognition",
      stem: "A contact lens wearer has a painful red eye with photophobia. There is a white spot on the cornea that stains with fluorescein, and a level of white fluid in the anterior chamber.",
      prompt: "What is the diagnosis and what is the next step?",
      keyPoints: ["Contact lens wear", "White stromal infiltrate with epithelial defect", "Hypopyon", "Same-day ophthalmology"],
      model: "Microbial keratitis (corneal ulcer) with a hypopyon. Refer the same day for corneal scrapes and intensive topical antibiotics; stop lens wear and send the lens and case for culture.",
      answerLabel: "Microbial keratitis: same-day ophthalmology",
      rule: "Lens wearer, white spot: keratitis.",
    },
    q3: {
      kind: "discrimination",
      stem: "Two patients have painful red eyes that stain with fluorescein after minor trauma.",
      lead: "Which finding indicates a corneal ulcer rather than a simple abrasion?",
      options: [
        { text: "A white opacity in the cornea beneath the stained area", why: "Correct. A stromal infiltrate means infection has entered the cornea." },
        { text: "Pain relieved by a drop of topical anaesthetic", why: "True of any corneal surface lesion.", errorType: "discrimination" },
        { text: "Watering of the eye", why: "Reflex lacrimation occurs in both.", errorType: "discrimination" },
        { text: "Green fluorescence under blue light", why: "Shows an epithelial defect, present in both.", errorType: "reading" },
        { text: "A foreign body sensation", why: "Typical of an abrasion and non-specific.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Staining shows missing epithelium. An infiltrate, hypopyon or reduced vision shows that the stroma is infected.",
      rule: "Stain plus white spot equals ulcer.",
    },
    q4: {
      kind: "management",
      stem: "A gardener has a small corneal abrasion from a rose branch. Vision is normal, no foreign body remains, the cornea is clear beneath and he does not wear contact lenses. He asks for a bottle of the numbing drops to take home.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Topical antibiotic, oral analgesia and review if not improving", why: "Correct. Standard care for a simple abrasion; plant injuries warrant a low threshold for review." },
        { text: "Supply topical anaesthetic drops for regular use", why: "Repeated use is toxic to the epithelium, delays healing and masks deterioration.", errorType: "knowledge" },
        { text: "Topical steroid drops", why: "Impair healing and promote infection, particularly fungal after plant injury.", errorType: "mechanism" },
        { text: "Hourly fluoroquinolone drops and corneal scrape", why: "Treatment for an established ulcer; there is no infiltrate.", errorType: "threshold" },
        { text: "No treatment or follow-up advice", why: "Prophylaxis and safety-netting reduce the risk of missed infection.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Abrasions heal quickly with antibiotic prophylaxis and analgesia. Topical anaesthetic is for examination only.",
      rule: "Numbing drops stay in the clinic.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A man was hammering a metal chisel when he felt something hit his eye. He has mild discomfort, a tiny corneal staining defect and a slightly peaked pupil.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "CT of the orbits", why: "Correct. A high-velocity metal fragment with a distorted pupil suggests penetration; CT locates an intraocular foreign body." },
        { text: "MRI of the orbits", why: "Contraindicated when a ferromagnetic foreign body may be present.", errorType: "knowledge" },
        { text: "Conjunctival swab", why: "Does not look for penetration or a retained fragment.", errorType: "application" },
        { text: "Measurement of eye pressure by applanation", why: "Pressing on a possibly open globe should be avoided.", errorType: "sequencing" },
        { text: "No imaging, as the defect is small", why: "A small entry wound can hide a penetrating injury.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The mechanism and a peaked pupil outweigh the mild symptoms. Shield the eye, avoid pressure, image and refer urgently.",
      rule: "Hammer and chisel: think intraocular foreign body.",
      safetyCritical: true,
    },
  },
  levels: {
    "Trauma, foreign body or contact lens wear": { beginner: "A scratch, grit or a contact lens" },
    "Epithelial defect (abrasion)": { beginner: "The surface layer is scraped off" },
    "Severe pain, watering, photophobia": { beginner: "Very sore, watering, hates light" },
    "Fluorescein stains the defect green": { beginner: "Dye makes the scratch glow green" },
    "Epithelium slides and regrows over one to three days": { beginner: "The surface regrows in a day or two" },
    "Organisms invade the stroma (corneal ulcer)": { beginner: "Germs get in and form an ulcer" },
    "White corneal infiltrate, ciliary flush, hypopyon": { beginner: "A white spot on the clear window" },
    "Scarring, perforation and loss of vision": { beginner: "A cloudy scar or a hole in the window" },
  },
  enquiry: {
    opening: "A covered wound usually feels better, and corneal abrasions were once routinely padded. Practice has moved away from this.",
    questions: [
      {
        question: "Why is a scratched eye no longer routinely covered with a pad?",
        status: "established",
        answer: {
          beginner: "Covering the eye was thought to rest it and help it heal. When it was compared with leaving the eye open, padding did not speed healing or ease pain, and it leaves the person seeing with one eye.",
          student: "Comparisons of padding with no padding for simple abrasions have not shown faster healing or less pain. A pad removes binocular vision, makes drops harder to use and, in a contact lens related abrasion, gives a warm closed space in which organisms can multiply.",
          advanced: "The evidence comes mainly from small, simple abrasions, so it is less certain for large defects. The same question, whether covering helps, is still discussed for bandage contact lenses, which are used by specialists for selected non-infected defects with antibiotic cover.",
        },
        discriminate: "If immobilising the lid helped, padded eyes would re-epithelialise sooner on fluorescein examination the next day; comparisons have not shown this.",
        limits: "Trials are small and exclude infected, lens-related and large abrasions.",
        claims: ["EYE-COR-010", "EYE-COR-020"],
      },
    ],
  },
  sources: [S.cksCornea, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-COR-010", text: "Corneal layers, transparency, innervation and epithelial regeneration; mechanism of pain, lacrimation and photophobia in abrasion; healing time of simple abrasions; contact lens wear as a risk factor; organisms in microbial keratitis (Pseudomonas, Gram-positive cocci, herpes simplex, fungi, Acanthamoeba) and their associations; stromal infiltrate and hypopyon; scarring and perforation; effect of steroids on herpetic ulcers; evidence on eye padding. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-COR-001", text: "Corneal abrasions are epithelial defects that mostly heal within 1 to 2 days, presenting with sudden pain, foreign body sensation and watering after a precipitating event. Exclude red flags and penetrating injury, check acuity, evert the upper lid for subtarsal foreign bodies, and stain with fluorescein (an abrasion fluoresces green under cobalt blue light). Immediate referral: suspected penetrating injury or intraocular foreign body (treat all high-velocity and sharp-object injuries as penetrating), all chemical injuries (irrigate with saline or water for at least 20 to 30 minutes first), a foreign body that cannot be removed, red flags, hyphaema, hypopyon, large or deep abrasions or corneal opacity. Discuss with ophthalmology for contact lens injury, recurrent erosion, symptoms persisting beyond 24 hours or a residual rust ring. Remove loose foreign bodies, offer analgesia and lubricants, consider chloramphenicol, advise eye protection and no contact lenses until recovered, and follow up at 24 hours.", source: "nice-cks-corneal-superficial-injury", locator: "CKS Corneal superficial injury: Summary", review: "unreviewed" },
    { id: "EYE-COR-020", text: "Seidel test; slit lamp; corneal scrapes and cultures; orbital imaging and avoiding MRI with metallic foreign bodies; bacterial, herpetic, fungal and Acanthamoeba keratitis treatment; perforation and grafting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
