import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infective (microbial) keratitis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against UK guidance. Corneal abrasion and ulcer have their own page.
 */
export const infectiveKeratitis: TopicPage = {
  slug: "infective-keratitis",
  vignette: {
    text:
      "A 24-year-old student who wears monthly soft contact lenses, and often sleeps in them, wakes with a very painful, red, watering right eye. She cannot bear bright light and her vision in that eye is blurred. Her flatmate notices a small white spot on the clear front of the eye.",
    question: "Why is a white spot on the cornea of a contact lens wearer an emergency?",
    reveal:
      "Infective (microbial) keratitis, most likely bacterial and with Pseudomonas a particular concern in a contact lens wearer. Organisms have entered through a break in the corneal surface and the inflammatory response is destroying the transparent stroma. She needs to stop lens wear and be seen by ophthalmology the same day for a corneal scrape and intensive antibiotic drops; delay risks scarring, perforation and permanent loss of vision.",
  },
  summary: {
    beginner:
      "The cornea is the clear window at the front of the eye. If its surface is damaged, germs can get in and infect it. The eye becomes very painful, red and sensitive to light, and a white spot may appear. Contact lenses are the commonest reason. It needs eye specialist treatment the same day because the window can scar or even perforate.",
    student:
      "Infective keratitis is infection of the cornea: bacterial (Staphylococcus, Streptococcus, Pseudomonas aeruginosa in contact lens wearers), viral (herpes simplex virus, HSV, giving a dendritic ulcer), fungal (injury with plant matter, steroid use) or Acanthamoeba (contact lenses and water exposure; pain out of proportion to signs). Features: painful red eye, photophobia, watering or discharge, reduced vision, a white stromal infiltrate with an overlying epithelial defect that stains with fluorescein, and sometimes a hypopyon. Same-day ophthalmology referral; stop lens wear; corneal scrape for microscopy and culture; intensive topical antimicrobial; topical aciclovir or ganciclovir for HSV epithelial disease. Do not start topical steroids outside specialist care.",
    advanced:
      "Much of the damage is done by the host: neutrophil proteases and matrix metalloproteinases, together with bacterial enzymes, dissolve stromal collagen (a corneal melt), so sterilising the cornea does not immediately stop the loss of tissue. The simple picture of one organism, one appearance breaks down in practice: culture is negative in a substantial proportion, mixed infection occurs, and HSV stromal keratitis is largely immune-mediated and is treated with steroid under antiviral cover, the opposite of the rule for epithelial disease.",
  },
  normal: {
    beginner: "The cornea is a clear, smooth dome with a thin skin on its surface. Tears and blinking keep it clean, and the skin layer keeps germs out.",
    student:
      "The cornea is avascular and transparent because stromal collagen is regularly spaced and kept relatively dehydrated by the endothelial pump. An intact epithelium with tight junctions, the tear film (lysozyme, lactoferrin, IgA) and blinking form the barrier to infection. It is densely innervated by the ophthalmic division of the trigeminal nerve.",
    advanced: "Avascularity gives the cornea relative immune privilege, which protects clarity but slows the delivery of immune cells and systemic antimicrobials; hence the reliance on intensive topical treatment.",
  },
  keyPoints: [
    "Painful red eye in a contact lens wearer is keratitis until proven otherwise: same-day ophthalmology.",
    "White corneal infiltrate with an overlying fluorescein-staining defect; a hypopyon signals severe disease.",
    "Branching (dendritic) ulcer on fluorescein: herpes simplex; do not give topical steroid.",
    "Pain out of proportion in a lens wearer exposed to water: think Acanthamoeba.",
    "Stop lens wear and keep the lenses and case for culture.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Contact lens wear, corneal injury, surface disease or herpes simplex reactivation",
      why: {
        beginner: "Anything that damages the surface of the clear window, or carries germs onto it, sets the scene.",
        student: "Contact lenses (especially overnight wear, poor hygiene, water exposure), trauma, dry eye, lid malposition, reduced corneal sensation, topical steroid and immunosuppression. HSV reactivates from the trigeminal ganglion.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "breach",
      kind: "process",
      label: "Epithelial barrier is breached",
      from: [{ id: "risk", verb: "damages the surface, so", type: "causes" }],
      why: {
        beginner: "A lens worn too long starves the surface of oxygen and makes tiny breaks in it.",
        student: "Lens-related hypoxia and microtrauma, or direct injury, break the epithelium. Few organisms can penetrate intact corneal epithelium.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "invade",
      kind: "process",
      label: "Organisms adhere and invade the stroma",
      from: [{ id: "breach", verb: "lets in", type: "causes" }],
      predict: "The cornea has no blood vessels. How will that affect the speed of the immune response and the route chosen for antibiotics?",
      why: {
        beginner: "Germs stick to the damaged patch and multiply in the clear layer beneath.",
        student: "Bacteria from the lens, case or lid flora adhere and replicate in the stroma. Pseudomonas forms biofilm on lenses and cases and produces proteases, so it progresses rapidly.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Neutrophil infiltrate and stromal destruction",
      from: [{ id: "invade", verb: "provokes", type: "causes" }],
      why: {
        beginner: "White cells rush in to fight the infection, but their chemicals also dissolve the clear tissue.",
        student: "Neutrophils arrive from limbal vessels and the tear film. Their proteases and microbial enzymes break down collagen, causing stromal thinning (melt).",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe pain, photophobia, watering and blurred vision",
      from: [
        { id: "breach", verb: "exposes nerve endings, causing", type: "causes" },
        { id: "inflame", verb: "clouds the cornea and adds to", type: "worsens" },
      ],
      why: {
        beginner: "The cornea has more nerve endings than almost anywhere in the body, so a sore on it hurts a great deal.",
        student: "Exposed trigeminal nerve endings cause pain and reflex tearing; ciliary spasm causes photophobia; infiltrate and oedema scatter light and reduce acuity.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "infiltrate",
      kind: "sign",
      label: "White infiltrate with overlying fluorescein-staining defect",
      from: [{ id: "inflame", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "The collection of white cells shows as a white spot, and orange dye sticks to the raw patch over it.",
        student: "A focal stromal opacity with an epithelial defect and circumcorneal injection. A branching dendritic pattern indicates HSV; a ring infiltrate suggests Acanthamoeba; feathery edges and satellite lesions suggest fungus.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "hypopyon",
      kind: "sign",
      label: "Hypopyon in the anterior chamber",
      from: [{ id: "inflame", verb: "when severe spills over as", type: "causes" }],
      why: {
        beginner: "Pus settles as a white level at the bottom of the front of the eye.",
        student: "A layer of inflammatory cells settles inferiorly in the anterior chamber. It is usually a sterile reaction to the corneal infection but marks severe disease.",
      },
      claims: ["EYE-IK-010"],
    },
    {
      id: "culture",
      kind: "lab",
      label: "Corneal scrape identifies the organism",
      from: [{ id: "invade", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A tiny sample from the sore is sent to the laboratory to find the germ.",
        student: "Scrape for Gram stain, culture and sensitivities, with special media, polymerase chain reaction (PCR) or confocal microscopy for fungi, HSV and Acanthamoeba. Lenses and cases can also be cultured.",
      },
      claims: ["EYE-IK-020"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Corneal scar, perforation or endophthalmitis",
      from: [{ id: "inflame", verb: "if unchecked leads to", type: "risk" }],
      why: {
        beginner: "The window can heal with a cloudy scar, or thin until it bursts, and the infection can spread inside the eye.",
        student: "Healing lays down disordered collagen (opacity); continued melt causes perforation; spread inside the globe causes endophthalmitis. A central scar may need a corneal graft.",
      },
      claims: ["EYE-IK-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Staphylococcus and Streptococcus", "Pseudomonas aeruginosa", "Herpes simplex virus", "Fungi", "Acanthamoeba"] },
    { label: "Risk factors", items: ["Contact lens wear", "Corneal trauma", "Dry eye or exposure", "Topical steroid", "Immunosuppression"] },
    { label: "Features", items: ["Pain and photophobia", "Red eye", "Reduced vision", "White infiltrate", "Hypopyon"] },
    { label: "Treatment", items: ["Stop lens wear", "Corneal scrape", "Intensive topical antimicrobial", "Cycloplegic for pain", "Topical antiviral for HSV"] },
    { label: "Complications", items: ["Corneal scar", "Perforation", "Endophthalmitis", "Loss of vision"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe eye pain and foreign body sensation", node: "pain", presents: ["eye-pain-discomfort"], claims: ["EYE-IK-010"] },
      { text: "Photophobia and watering or purulent discharge", node: "pain" },
      { text: "Blurred or reduced vision", node: "pain", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Recent contact lens wear, eye injury or previous cold sore-type eye disease", node: "risk" },
    ],
    signs: [
      { text: "Red eye, most marked around the cornea", node: "inflame", presents: ["red-eye"] },
      { text: "White corneal spot with a defect that stains with fluorescein", node: "infiltrate", claims: ["EYE-IK-010"] },
      { text: "Branching dendritic ulcer on fluorescein (herpes simplex)", node: "infiltrate" },
      { text: "Hypopyon", node: "hypopyon" },
      { text: "Reduced corneal sensation (herpetic disease)", node: "risk" },
    ],
    labs: [
      { text: "Gram stain and culture from the corneal scrape", node: "culture" },
      { text: "PCR for herpes simplex or Acanthamoeba when suspected", node: "culture" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, then examination with fluorescein and a blue light",
        shows: {
          beginner: "How much sight is affected, and whether there is a raw, infected patch on the window of the eye.",
          student: "Acuity is the vital sign of the eye and is recorded first. Fluorescein shows the epithelial defect and its shape (round ulcer or dendritic).",
        },
        node: "infiltrate",
        claims: ["EYE-IK-001", "EYE-IK-020"],
      },
    ],
    confirmatory: [
      { test: "Slit-lamp examination by ophthalmology", shows: "Size and depth of the infiltrate, stromal thinning, anterior chamber cells and hypopyon; measurements allow response to be followed.", node: "inflame", claims: ["EYE-IK-020"] },
    ],
    definitive: [
      { test: "Corneal scrape for microscopy, culture and sensitivities (plus lens and case)", shows: "The organism and its sensitivities. Special media, PCR or confocal microscopy for fungal, viral and Acanthamoeba disease.", node: "culture", claims: ["EYE-IK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop contact lens wear and refer to ophthalmology the same day; keep the lenses and case", claims: ["EYE-IK-001", "EYE-IK-020"] },
      { action: "Do not give topical steroid, and do not send the person home with topical anaesthetic drops", detail: "Steroid can worsen herpetic and fungal infection; repeated anaesthetic drops are toxic to the epithelium and mask progression.", claims: ["EYE-IK-020"] },
    ],
    firstLine: [
      { action: "Intensive broad-spectrum topical antibiotic after the scrape (commonly a fluoroquinolone), initially very frequent including overnight", claims: ["EYE-IK-020"] },
      { action: "Herpes simplex epithelial keratitis: topical antiviral (aciclovir or ganciclovir)", claims: ["EYE-IK-002", "EYE-IK-020"] },
      { action: "Pain relief: oral analgesia and a cycloplegic drop to relieve ciliary spasm", claims: ["EYE-IK-020"] },
    ],
    definitive: [
      { action: "Tailor treatment to culture results; specific antifungal or anti-amoebic drops for fungal or Acanthamoeba keratitis, often for weeks to months", claims: ["EYE-IK-020"] },
      { action: "Advice on lens hygiene before any return to lens wear: no overnight wear, no tap water, no swimming or showering in lenses", claims: ["EYE-IK-020"] },
    ],
    escalation: [
      { action: "Admission for hourly drops if severe, sight-threatening or the person cannot manage treatment", claims: ["EYE-IK-020"] },
      { action: "Threatened or actual perforation: tissue glue or urgent corneal graft; later graft for a visually significant scar", claims: ["EYE-IK-020"] },
    ],
  },
  reasoning: [
    { answer: "The cornea is a clear, avascular, richly innervated window protected by an intact epithelium and the tear film." },
    { answer: "A break in the epithelium, most often from contact lens wear, lets organisms into the stroma." },
    { answer: "Neutrophils and microbial enzymes dissolve stromal collagen, causing opacity, thinning and sometimes perforation." },
    { answer: "Acute painful red eye with photophobia, reduced vision and a white corneal infiltrate that stains with fluorescein." },
    { answer: "Corneal abrasion, conjunctivitis, anterior uveitis, acute angle-closure glaucoma, scleritis, marginal (sterile) keratitis." },
    { answer: "Contact lens wearer, reduced vision, visible corneal opacity, hypopyon or thinning: same-day ophthalmology." },
    { answer: "Identify the organism by scrape, then sterilise the cornea with intensive topical treatment while controlling pain and avoiding steroid harm." },
    { answer: "A dendritic ulcer means antiviral, not antibiotic; water exposure or injury with plant matter points to Acanthamoeba or fungus and a different drug." },
  ],
  twist: {
    change: "The same student has never worn lenses. Fluorescein shows a fine branching ulcer, corneal sensation is reduced and she has had a similar episode in that eye before.",
    consequence: "This is herpes simplex epithelial keratitis: treatment is a topical antiviral, not intensive antibiotic, and topical steroid must be avoided unless ophthalmology directs it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why overnight contact lens wear predisposes to bacterial keratitis and why the cornea can be destroyed quickly.",
      prompt: "Think barrier, organism, then host response.",
      keyPoints: ["Hypoxia and microtrauma breach the epithelium", "Lens and case carry organisms such as Pseudomonas", "Organisms invade the avascular stroma", "Neutrophil and bacterial proteases dissolve collagen"],
      model: "A lens worn overnight limits oxygen delivery to the epithelium and rubs it, creating small defects, while the lens and its case carry bacteria held in biofilm. Organisms adhere and invade the stroma. Neutrophils arrive and, together with bacterial enzymes, break down collagen, so the cornea opacifies and thins within a day or two.",
      rule: "Broken barrier plus organism plus neutrophils equals melt.",
    },
    q2: {
      kind: "recognition",
      stem: "A man who was strimming a hedge two weeks ago has a persistently painful red eye. There is a grey-white corneal lesion with feathery edges and small satellite lesions. Antibiotic drops have not helped.",
      prompt: "Which type of infection does this suggest?",
      keyPoints: ["Injury with plant matter", "Slow course", "Feathery edges and satellite lesions", "No response to antibiotics"],
      model: "Fungal keratitis. Injury with vegetable matter, an indolent course, feathery margins with satellite lesions and failure of antibacterial drops are the classical clues; it needs a scrape and specific antifungal treatment.",
      answerLabel: "Fungal keratitis",
      rule: "Plant injury and satellites: fungus.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old contact lens wearer attends her GP with a painful, photophobic red eye and a white spot on the cornea. Acuity is reduced in that eye.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day referral to ophthalmology", why: "Correct. Suspected microbial keratitis needs a scrape and intensive treatment the same day." },
        { text: "Chloramphenicol ointment and review in a week", why: "Treats conjunctivitis; it delays a scrape and is inadequate for Pseudomonas.", errorType: "application" },
        { text: "Topical steroid drops", why: "May worsen infection and promote melt.", errorType: "mechanism" },
        { text: "Topical anaesthetic drops to use at home", why: "Toxic to the epithelium and masks progression.", errorType: "knowledge" },
        { text: "Routine optometry appointment", why: "Misses the urgency of a sight-threatening infection.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A painful red eye with a corneal opacity in a lens wearer is microbial keratitis until proven otherwise.",
      rule: "Lens wearer, red, painful: same day.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A contact lens wearer who swims in her lenses has three weeks of severe eye pain that seems far worse than the mild redness would explain. Slit-lamp examination shows a ring-shaped stromal infiltrate.",
      lead: "Which organism is most likely?",
      options: [
        { text: "Acanthamoeba", why: "Correct. Water exposure, disproportionate pain and a ring infiltrate are classical." },
        { text: "Staphylococcus aureus", why: "Causes a focal suppurative ulcer with a faster course.", errorType: "discrimination" },
        { text: "Herpes simplex virus", why: "Gives a dendritic ulcer and reduced sensation rather than extreme pain.", errorType: "discrimination" },
        { text: "Adenovirus", why: "Causes conjunctivitis with small subepithelial opacities, not a ring infiltrate.", errorType: "knowledge" },
        { text: "Chlamydia trachomatis", why: "Causes chronic follicular conjunctivitis.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Acanthamoeba lives in tap, pool and sea water; it invades along corneal nerves, which explains the pain.",
      rule: "Water plus lenses plus pain out of proportion: Acanthamoeba.",
    },
    q5: {
      kind: "investigation",
      stem: "A patient with a painful red eye has a branching epithelial lesion that stains with fluorescein.",
      lead: "Which treatment should be avoided in primary care?",
      options: [
        { text: "Topical steroid", why: "Correct. Steroid alone lets herpetic epithelial disease spread into a large geographic ulcer." },
        { text: "Topical aciclovir", why: "This is a recognised treatment for herpes simplex epithelial keratitis.", errorType: "knowledge" },
        { text: "Oral paracetamol", why: "Simple analgesia is safe.", errorType: "guessing" },
        { text: "Stopping contact lens wear", why: "Appropriate in any keratitis.", errorType: "application" },
        { text: "Urgent ophthalmology review", why: "Appropriate; herpetic keratitis needs specialist assessment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A dendritic ulcer is herpes simplex keratitis; unopposed topical steroid allows viral replication.",
      rule: "Dendrite: antiviral, no steroid.",
      safetyCritical: true,
    },
  },
  levels: {
    "Contact lens wear, corneal injury, surface disease or herpes simplex reactivation": { beginner: "Contact lenses, a scratch or the cold sore virus" },
    "Epithelial barrier is breached": { beginner: "The surface of the clear window is broken" },
    "Organisms adhere and invade the stroma": { beginner: "Germs get into the clear layer" },
    "Neutrophil infiltrate and stromal destruction": { beginner: "White cells arrive and the tissue is damaged" },
    "Severe pain, photophobia, watering and blurred vision": { beginner: "Very sore, watery eye that hates light" },
    "White infiltrate with overlying fluorescein-staining defect": { beginner: "A white spot that takes up orange dye" },
    "Hypopyon in the anterior chamber": { beginner: "A level of pus inside the front of the eye" },
    "Corneal scrape identifies the organism": { beginner: "A sample finds the germ" },
    "Corneal scar, perforation or endophthalmitis": { beginner: "Scarring, a hole or infection inside the eye" },
  },
  enquiry: {
    opening: "Killing the organism and saving the cornea are not the same thing, because much of the damage is done by the body's own response.",
    questions: [
      {
        question: "If inflammation destroys the cornea, why not add steroid drops to the antibiotic in bacterial keratitis?",
        status: "debated",
        answer: {
          beginner: "Steroids calm the damaging inflammation but also weaken the defence against germs. Specialists sometimes add them once the infection is clearly under control, but it is not a settled question.",
          student: "Steroid reduces neutrophil-mediated stromal damage and scarring but impairs microbial clearance and delays epithelial healing. Specialists may add it after the organism is identified and the infection is responding; it is avoided in fungal and (early) Acanthamoeba disease. It is never started in primary care.",
          advanced: "Randomised evidence has not shown a clear overall benefit of adjunctive steroid on final acuity in bacterial keratitis, with suggestions of benefit or harm in particular subgroups by organism and severity. The question is therefore one of timing and selection rather than a simple yes or no.",
        },
        discriminate: "Comparing final acuity and scar size between steroid and placebo groups, analysed separately by organism and by baseline severity.",
        limits: "Trial populations differ from UK practice in organisms and in contact lens use, so the results may not transfer directly.",
        claims: ["EYE-IK-010", "EYE-IK-020"],
      },
    ],
  },
  sources: [S.cksHsvOcular, S.cksRedEye, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-IK-010", text: "Corneal structure, transparency and innervation; epithelial barrier and tear film defences; contact lens-related hypoxia and biofilm; neutrophil and protease-mediated stromal melt; the organisms of infective keratitis and their classical appearances (dendritic ulcer, ring infiltrate, satellite lesions); hypopyon; scarring, perforation and endophthalmitis; the debate over adjunctive steroid. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-IK-001", text: "NICE CKS Red eye (revised March 2026): serious or sight-threatening causes include acute glaucoma, anterior uveitis, corneal ulcer, contact lens-related keratitis or corneal foreign body, ophthalmia neonatorum, trauma (penetrating injury or high-velocity foreign body), chemical injury, scleritis and endophthalmitis. Assessment covers onset, pain, visual change, discharge, photophobia, contact lens use, trauma or chemical exposure, then inspection, visual acuity, fluorescein staining and pupil size and reactions. Red flags: reduced acuity, moderate to severe pain, headache, photophobia, ciliary injection, corneal staining, abnormal pupils, pain on pupil constriction, loss of red reflex, hyphaema or hypopyon. Referral need and urgency depend on the suspected cause and red flags.", source: "nice-cks-red-eye", locator: "CKS Red eye: Summary", review: "unreviewed" },
    { id: "EYE-IK-002", text: "NICE CKS Herpes simplex - ocular (revised May 2024): usually HSV-1; recurrent infection typically causes keratitis, most often epithelial (50 to 80% of cases), with stromal keratitis or a metaherpetic ulcer less often; about 25% with epithelial keratitis develop stromal keratitis or iritis. Diagnosis in primary care is clinical: pain, watering, photophobia, blurred vision, red eye, lid vesicles, reduced corneal sensation; fluorescein staining shows a dendritic or amoeboid ulcer. Refer all suspected ocular HSV to eye casualty or an emergency eye service for same-day assessment; if that is not possible, seek specialist advice before starting treatment.", source: "nice-cks-herpes-simplex-ocular", locator: "CKS Herpes simplex - ocular: Summary", review: "unreviewed" },
    { id: "EYE-IK-020", text: "Acuity and fluorescein examination; same-day ophthalmology referral for suspected microbial keratitis, particularly in contact lens wearers; stopping lens wear and culturing lenses and case; corneal scrape for microscopy, culture, PCR or confocal microscopy; intensive topical broad-spectrum antibiotic (commonly a fluoroquinolone); topical aciclovir or ganciclovir for herpes simplex epithelial keratitis; cycloplegic and oral analgesia; avoiding topical steroid and take-home topical anaesthetic in primary care; specific antifungal and anti-amoebic treatment; admission, glue or graft for severe disease or perforation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
