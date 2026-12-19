import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ear and nasal discharge: how secretions normally clear and what each kind of discharge means (otitis externa,
 * perforated otitis media, chronic suppurative otitis media and cholesteatoma, rhinitis and rhinosinusitis, nasal
 * foreign body, cerebrospinal fluid leak), with the complications that need admission. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance.
 */
export const earAndNasalDischarge: TopicPage = {
  slug: "ear-and-nasal-discharge",
  vignette: {
    text:
      "A 34-year-old man has had a foul-smelling discharge from his left ear on and off for a year. It does not hurt. He has noticed the hearing on that side is worse, and in the past week he has felt dizzy when he turns his head. On otoscopy the ear canal skin is normal, there is creamy debris high in the attic above the drum, and the drum below looks intact.",
    question: "What is the most likely cause of the discharge, and what should happen next?",
    reveal:
      "Cholesteatoma: a sac of keratinising squamous epithelium in the middle ear, usually arising from a retraction pocket in the upper (attic) part of the drum. It sheds keratin, becomes infected with a foul, painless discharge, and slowly erodes bone, causing conductive hearing loss. New dizziness suggests erosion into the lateral semicircular canal. He needs prompt ENT referral for microscopy, audiometry and imaging, and the definitive treatment is surgery. Repeated drops alone will not cure it.",
  },
  summary: {
    beginner:
      "A runny ear or nose means something is making extra fluid or pus. In the ear it is usually an infected ear canal, or an infection behind the eardrum that has burst through it. In the nose it is usually a cold or swollen sinuses. A smelly discharge from one side of a child's nose often means something has been pushed up it. Clear watery fluid after a head injury can be brain fluid and needs urgent help.",
    student:
      "Otorrhoea: otitis externa (painful, tender tragus, swollen canal with debris), acute otitis media (AOM) with perforation (pain relieved when the drum bursts, then mucopurulent discharge), chronic suppurative otitis media (CSOM, painless recurrent discharge through a persistent perforation) and cholesteatoma (foul, painless, attic debris, conductive loss). Rhinorrhoea: viral rhinitis, allergic rhinitis (clear, with sneezing and itch), acute or chronic rhinosinusitis (mucopurulent, facial pain, blockage, reduced smell), unilateral foul discharge in a child (foreign body), and clear watery unilateral fluid after trauma or surgery (cerebrospinal fluid (CSF) leak). Examine with otoscopy and anterior rhinoscopy; swab persistent or complicated discharge.",
    advanced:
      "Necrotising (malignant) otitis externa is a skull base osteomyelitis, usually from Pseudomonas aeruginosa, in older people with diabetes or immunosuppression: pain out of proportion to the signs, granulation on the canal floor and later cranial nerve palsies. Unilateral blood-stained nasal discharge in an adult is a sinonasal tumour until proved otherwise. Testing nasal fluid for beta-2 transferrin, a protein almost confined to CSF and perilymph, separates a CSF leak from rhinitis.",
  },
  normal: {
    beginner: "The ear canal cleans itself by slowly moving skin and wax outwards; the nose makes mucus that tiny hairs sweep to the back of the throat.",
    student:
      "Ear canal epithelium migrates outward from the drum, carrying cerumen and debris; the middle ear drains through the Eustachian tube. Nasal and sinus mucosa produce mucus that cilia carry towards the nasopharynx; the sinuses drain through narrow ostia, most into the middle meatus (the ostiomeatal complex).",
    advanced: "Anything that blocks the ostia or the Eustachian tube, stops ciliary clearance or breaks the drum or canal skin barrier turns normal secretions into retained, infected fluid.",
  },
  keyPoints: [
    "Painful ear discharge with a tender tragus and swollen canal: otitis externa.",
    "Pain relieved by sudden discharge: AOM with perforation.",
    "Foul, painless, recurrent discharge with hearing loss: CSOM or cholesteatoma; refer.",
    "Unilateral foul nasal discharge in a child: foreign body until proved otherwise.",
    "Clear watery discharge after head injury: suspect CSF leak; test for beta-2 transferrin.",
  ],
  mechanism: [
    {
      id: "clear",
      kind: "trigger",
      label: "Canal skin migrates outward and mucosa clears mucus through narrow openings",
      why: {
        beginner: "Ears and noses keep themselves clean by moving wax and mucus out; discharge appears when this fails or something breaks through.",
        student: "Epithelial migration clears the ear canal; the Eustachian tube drains the middle ear; cilia carry nasal and sinus mucus through the ostia to the nasopharynx.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "oe",
      kind: "process",
      label: "Canal skin inflamed and infected (otitis externa)",
      from: [{ id: "clear", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Water, scratching or cotton buds damage the skin of the ear canal and it becomes infected.",
        student: "Moisture, trauma and eczema break the canal skin barrier; Pseudomonas and Staphylococcus aureus or fungi infect it. The canal swells, is tender, and fills with debris.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "om",
      kind: "process",
      label: "Pus behind the drum bursts through it (otitis media with perforation)",
      from: [{ id: "clear", verb: "fails when", type: "causes" }],
      predict: "Why does the earache often get better just as the ear starts to discharge?",
      why: {
        beginner: "Infection behind the eardrum builds up pressure until the drum gives way and the pus drains out.",
        student: "Eustachian tube dysfunction traps middle ear secretions that become infected; pressure causes pain until the drum perforates. A perforation that persists with recurrent discharge is CSOM.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "chol",
      kind: "process",
      label: "Trapped keratinising skin grows in the middle ear (cholesteatoma)",
      from: [{ id: "clear", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Skin gets trapped behind the eardrum, keeps growing and slowly eats into the bone.",
        student: "A retraction pocket in the pars flaccida (attic) cannot shed keratin; the sac enlarges, becomes infected and erodes the ossicles, the lateral semicircular canal, the facial nerve canal and the tegmen.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "nose",
      kind: "process",
      label: "Nasal mucosa inflamed or blocked (rhinitis, rhinosinusitis, foreign body)",
      from: [{ id: "clear", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A cold, hay fever or swollen sinuses make the nose run; something stuck in a child's nose causes a smelly discharge from that side.",
        student: "Viral and allergic rhinitis increase secretion; ostial blockage in rhinosinusitis traps infected mucus; a foreign body causes unilateral obstruction, mucosal ulceration and foul discharge.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "csf",
      kind: "process",
      label: "A dural and skull base breach leaks cerebrospinal fluid",
      from: [{ id: "clear", verb: "fails when", type: "causes" }],
      why: {
        beginner: "After a head injury or surgery, a tear in the lining of the brain lets clear brain fluid run from the nose or ear.",
        student: "Anterior cranial fossa fractures leak CSF from the nose; temporal bone fractures leak it from the ear or, through an intact drum, down the Eustachian tube to the nose. Spontaneous leaks occur too.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "char",
      kind: "sign",
      label: "Character of the discharge and otoscopy tell the sources apart",
      from: [
        { id: "oe", verb: "is shown by", type: "reveals" },
        { id: "om", verb: "is shown by", type: "reveals" },
        { id: "chol", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Whether it hurts, how it smells and what the doctor sees in the ear point to the cause.",
        student: "Otitis externa: tender tragus, oedematous canal with debris. Perforated AOM: mucopus, a hole in a red drum. CSOM: painless, central perforation. Cholesteatoma: foul, attic debris or retraction pocket, conductive loss.",
      },
      claims: ["ENP-EAD-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Swab culture, or beta-2 transferrin in clear fluid",
      from: [
        { id: "oe", verb: "is confirmed by", type: "reveals" },
        { id: "csf", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "A swab grows the germ when the discharge does not settle; clear fluid can be tested to see if it is brain fluid.",
        student: "Swab persistent, recurrent or complicated discharge for bacteria and fungi. Beta-2 transferrin in nasal or ear fluid confirms CSF; imaging locates the defect.",
      },
      claims: ["ENP-EAD-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread to bone, orbit or brain (mastoiditis, necrotising otitis externa, meningitis)",
      from: [
        { id: "om", verb: "can spread, causing", type: "risk" },
        { id: "chol", verb: "can erode, causing", type: "risk" },
        { id: "csf", verb: "can let in infection, causing", type: "risk" },
      ],
      why: "Mastoiditis (swelling and tenderness behind the ear, pushed-forward pinna), necrotising otitis externa in diabetes, facial nerve palsy, labyrinthitis, meningitis and brain abscess from the ear; orbital cellulitis from the ethmoid sinuses; meningitis through a CSF leak.",
      claims: ["ENP-EAD-010"],
    },
  ],
  mindMap: [
    { label: "Ear canal", items: ["Otitis externa", "Necrotising otitis externa", "Furuncle", "Foreign body", "Eczema"] },
    { label: "Middle ear", items: ["AOM with perforation", "CSOM", "Cholesteatoma", "Grommet discharge"] },
    { label: "Nose and sinuses", items: ["Viral rhinitis", "Allergic rhinitis", "Acute or chronic rhinosinusitis", "Nasal foreign body", "Sinonasal tumour"] },
    { label: "CSF", items: ["Skull base fracture", "After sinus or skull base surgery", "Spontaneous leak"] },
    { label: "Red flags", items: ["Clear watery fluid after head injury", "Swelling behind the ear", "Facial weakness or vertigo", "Severe pain in an older person with diabetes", "Periorbital swelling", "Unilateral bloody nasal discharge in an adult"] },
    { label: "Key tests", items: ["Otoscopy", "Anterior rhinoscopy", "Ear or nasal swab", "Audiometry", "Beta-2 transferrin", "CT temporal bone or sinuses"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy, painful ear with discharge after swimming or using cotton buds", node: "oe", presents: ["painful-ear"] },
      { text: "Earache and fever that eased when the ear began to discharge", node: "om", presents: ["fever"] },
      { text: "Foul, painless, recurrent ear discharge with hearing loss", node: "chol", presents: ["hearing-loss"] },
      { text: "Runny, blocked nose with facial pain or reduced smell", node: "nose", presents: ["nasal-obstruction", "facial-pain", "anosmia"] },
      { text: "Smelly discharge from one nostril in a young child", node: "nose", presents: ["foreign-body"] },
      { text: "Clear watery fluid from the nose or ear after a head injury, salty taste", node: "csf", presents: ["head-injury"] },
    ],
    signs: [
      { text: "Tender tragus, swollen canal with debris", node: "char" },
      { text: "Perforated drum with mucopus, or attic debris and retraction", node: "char" },
      { text: "Swelling and tenderness behind the ear with the pinna pushed forward", node: "spread", presents: ["painful-ear"] },
      { text: "Facial weakness or nystagmus", node: "spread", presents: ["facial-weakness", "vertigo"] },
      { text: "Swollen eyelids with painful eye movements after sinusitis", node: "spread", presents: ["facial-periorbital-swelling"] },
    ],
    labs: [
      { text: "Pseudomonas, Staphylococcus aureus or fungi on ear swab", node: "test", claims: ["ENP-EAD-020"] },
      { text: "Beta-2 transferrin positive in clear nasal or ear fluid", node: "test", claims: ["ENP-EAD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Otoscopy and anterior rhinoscopy, with tuning fork tests and cranial nerve check",
        shows: {
          beginner: "Looks into the ear and nose and checks hearing and facial movement.",
          student: "Canal versus drum disease, perforation site, attic debris; nasal foreign body or polyps; conductive loss on Rinne and Weber; facial nerve function.",
        },
        node: "char",
        claims: ["ENP-EAD-020"],
      },
      { test: "Ear or nasal swab when discharge persists, recurs or is complicated", shows: "Organism and sensitivity, including fungi.", node: "test", claims: ["ENP-EAD-020"] },
      { test: "Capillary glucose and inflammatory markers if systemically unwell or diabetic with severe pain", shows: "Uncontrolled diabetes and systemic infection.", node: "spread", claims: ["ENP-EAD-020"] },
    ],
    confirmatory: [
      { test: "Microsuction under the microscope and pure tone audiometry (ENT)", shows: "Clears debris to see the drum; measures conductive loss.", node: "chol", claims: ["ENP-EAD-020"] },
      { test: "Beta-2 transferrin on collected clear fluid", shows: "Confirms a CSF leak.", node: "test", claims: ["ENP-EAD-020"] },
    ],
    definitive: [
      { test: "CT of the temporal bones or sinuses (MRI if intracranial spread is suspected)", shows: "Extent of cholesteatoma, mastoiditis, skull base osteomyelitis, sinus disease or the site of a CSF leak.", node: "spread", claims: ["ENP-EAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for complications: mastoid swelling, facial weakness, vertigo, meningism, periorbital swelling; admit and give IV antibiotics with urgent ENT review if present", claims: ["ENP-EAD-002", "ENP-EAD-020"] },
      { action: "Suspected CSF leak: avoid nose blowing, refer urgently to neurosurgery or ENT", claims: ["ENP-EAD-020"] },
    ],
    firstLine: [
      { action: "Otitis externa: analgesia, keep the ear dry, topical antibiotic with or without steroid drops; aural toilet or a wick if the canal is very swollen", claims: ["ENP-EAD-001", "ENP-EAD-020"] },
      { action: "AOM with perforation: analgesia and keep water out; oral antibiotics are often given when the ear is discharging; check the drum has healed", claims: ["ENP-EAD-002", "ENP-EAD-020"] },
      { action: "Rhinosinusitis: most is viral and settles; saline and analgesia, intranasal corticosteroid if prolonged, antibiotics only if severe or bacterial features", claims: ["ENP-EAD-020"] },
    ],
    definitive: [
      { action: "CSOM: ENT for aural toilet, topical antibiotic chosen with the perforation in mind, and later repair of the drum", claims: ["ENP-EAD-020"] },
      { action: "Cholesteatoma: surgical removal; nasal foreign body: removal by a trained clinician", claims: ["ENP-EAD-020"] },
    ],
    escalation: [
      { action: "Severe ear pain with granulation in an older person with diabetes: urgent ENT for suspected necrotising otitis externa. Unilateral bloody nasal discharge in an adult: urgent ENT on a suspected cancer pathway", claims: ["ENP-EAD-001", "ENP-EAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Ear canal skin migrates outward, the middle ear drains through the Eustachian tube, and nasal mucus is carried by cilia through the sinus ostia." },
    { answer: "Canal skin is infected, middle ear pus perforates the drum, trapped keratin grows into a cholesteatoma, nasal mucosa is inflamed or blocked, or a skull base breach leaks CSF." },
    { answer: "Discharge, pain, conductive hearing loss, and spread to the mastoid, facial nerve, labyrinth, orbit or brain." },
    { answer: "Pain, smell, side, duration, recurrence, hearing, trauma or surgery, and what otoscopy and rhinoscopy show." },
    { answer: "Common: otitis externa, AOM with perforation, viral and allergic rhinitis, rhinosinusitis. Dangerous: cholesteatoma, necrotising otitis externa, mastoiditis, CSF leak, orbital cellulitis, sinonasal tumour. In children, nasal foreign body." },
    { answer: "Mastoid swelling, facial weakness, vertigo, meningism, periorbital swelling, clear fluid after head injury, severe pain in diabetes, unilateral bloody nasal discharge." },
    { answer: "Treat simple infections topically and keep the ear dry; refer persistent or foul discharge; admit complications; protect a suspected CSF leak." },
    { answer: "A cholesteatoma needs surgery; necrotising otitis externa needs prolonged IV antibiotics; a confirmed CSF leak needs neurosurgical repair or observation." },
  ],
  twist: {
    change: "The same man develops a swollen, tender area behind his left ear, the ear is pushed forward and he has a temperature of 38.9 °C.",
    consequence: "Acute mastoiditis complicating the cholesteatoma. He needs admission, IV antibiotics, urgent ENT review and imaging to look for abscess or intracranial spread.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child's earache often improves just as pus starts to come out of the ear.",
      prompt: "What happens to pressure in the middle ear?",
      keyPoints: ["Eustachian tube blocked", "Infected fluid accumulates in middle ear", "Pressure stretches the drum, causing pain", "Drum perforates", "Pressure released, pus drains, pain eases"],
      model: "In acute otitis media a blocked Eustachian tube traps infected fluid in the middle ear. Rising pressure stretches the sensitive drum and causes pain. When the drum perforates the pus drains out, pressure falls and pain eases.",
      rule: "Pain then pus, pain gone: the drum has burst.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with poorly controlled type 2 diabetes has six weeks of severe right ear pain, worse at night, with discharge that has not settled on drops. There is granulation tissue on the floor of the ear canal and his right face has started to droop.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Older person with diabetes", "Severe pain out of proportion to the signs", "Granulation on canal floor", "Facial nerve palsy", "Necrotising otitis externa (skull base osteomyelitis)"],
      model: "Necrotising otitis externa, usually from Pseudomonas aeruginosa, spreading to the skull base and the facial nerve. He needs urgent ENT admission, imaging, culture and prolonged IV antibiotics, with glucose control.",
      answerLabel: "Necrotising otitis externa",
      rule: "Diabetic, old, ear pain and granulation: skull base infection.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 4-year-old girl has had a foul-smelling, green discharge from her right nostril only for 10 days. She is otherwise well and the left side is clear.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Nasal foreign body", why: "Correct. Unilateral foul discharge in a young child is a foreign body until proved otherwise." },
        { text: "Acute bacterial rhinosinusitis", why: "Usually bilateral, with fever or facial pain.", errorType: "discrimination" },
        { text: "Allergic rhinitis", why: "Clear, bilateral, with sneezing and itch.", errorType: "discrimination" },
        { text: "CSF leak", why: "Clear and watery, after trauma; not foul or green.", errorType: "reading" },
        { text: "Choanal atresia", why: "Presents from birth with obstruction, not a new discharge.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "One side, foul, in a toddler: look for and remove a foreign body.",
      rule: "Child, one nostril, smelly: foreign body.",
    },
    q4: {
      kind: "investigation",
      stem: "A 26-year-old man was struck on the forehead two days ago. Since then clear watery fluid drips from his left nostril when he leans forward, and he notices a salty taste.",
      lead: "What is the most useful investigation?",
      options: [
        { text: "Beta-2 transferrin on the collected fluid", why: "Correct. A specific marker that confirms CSF." },
        { text: "Nasal swab for culture", why: "Grows bacteria in infection; does not identify CSF.", errorType: "application" },
        { text: "Glucose dipstick of the fluid", why: "Unreliable, because nasal mucus and blood can contain glucose.", errorType: "knowledge" },
        { text: "Skin prick allergy tests", why: "Unilateral clear fluid after trauma is not allergic rhinitis.", errorType: "discrimination" },
        { text: "No test; reassure that it is a cold", why: "Misses a CSF leak with a risk of meningitis.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Clear unilateral rhinorrhoea after a frontal injury suggests an anterior skull base CSF leak; beta-2 transferrin confirms it, then CT locates it.",
      rule: "Clear drip after a head blow: test for beta-2 transferrin.",
    },
    q5: {
      kind: "management",
      stem: "A 22-year-old swimmer has three days of an itchy, painful right ear. The tragus is tender, the canal is red and swollen with debris, and the drum, when glimpsed, is intact. She is well.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Topical antibiotic with or without steroid ear drops, keep the ear dry, analgesia", why: "Correct. Treats uncomplicated otitis externa directly." },
        { text: "Oral amoxicillin", why: "Topical treatment is preferred; oral antibiotics are for spreading infection or systemic illness.", errorType: "application" },
        { text: "Urgent CT temporal bone", why: "No features of complication or necrotising otitis externa.", errorType: "threshold" },
        { text: "Syringe the ear with water", why: "Water worsens canal infection; microsuction is used if cleaning is needed.", errorType: "knowledge" },
        { text: "Urgent ENT admission", why: "Uncomplicated otitis externa is managed in primary care.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Uncomplicated otitis externa responds to topical drops, keeping the ear dry and analgesia; refer if the canal is too swollen for drops to enter.",
      rule: "Tender tragus, swollen canal: drops and dry.",
    },
  },
  levels: {
    "Canal skin migrates outward and mucosa clears mucus through narrow openings": { beginner: "Ears and noses clean themselves" },
    "Canal skin inflamed and infected (otitis externa)": { beginner: "Infected ear canal" },
    "Pus behind the drum bursts through it (otitis media with perforation)": { beginner: "Middle ear infection bursts the eardrum" },
    "Trapped keratinising skin grows in the middle ear (cholesteatoma)": { beginner: "Trapped skin grows behind the eardrum" },
    "Nasal mucosa inflamed or blocked (rhinitis, rhinosinusitis, foreign body)": { beginner: "Swollen or blocked nose" },
    "A dural and skull base breach leaks cerebrospinal fluid": { beginner: "Brain fluid leaks after injury" },
    "Character of the discharge and otoscopy tell the sources apart": { beginner: "What it looks and smells like" },
    "Swab culture, or beta-2 transferrin in clear fluid": { beginner: "Swab or a brain fluid test" },
    "Spread to bone, orbit or brain (mastoiditis, necrotising otitis externa, meningitis)": { beginner: "Infection spreads to bone, eye or brain" },
  },
  enquiry: {
    opening: "Two ears can have the same hole in the drum: one stays dry for years, the other discharges again and again.",
    questions: [
      {
        question: "Why do some eardrum perforations keep discharging while others stay dry?",
        status: "debated",
        answer: {
          beginner: "A hole in the eardrum lets germs in from outside and from the back of the nose; some ears seem to keep a lasting low-grade infection.",
          student: "Water entry, Eustachian tube dysfunction and colonisation with organisms such as Pseudomonas aeruginosa are thought to sustain CSOM. Biofilms on the middle ear mucosa may protect bacteria from drops and immune defences.",
          advanced: "Biofilm formation, mucosal changes and host immune differences have all been proposed; their relative importance, and why some perforations heal spontaneously while others persist, is not settled.",
        },
        discriminate: "Do middle ear biopsies from discharging and dry perforations differ consistently in biofilm presence after accounting for water exposure?",
        limits: "Sampling the middle ear is invasive, and swabs of discharge may reflect canal colonisation rather than middle ear infection.",
        claims: ["ENP-EAD-010"],
      },
    ],
  },
  sources: [S.ng91, S.cksOtitisExterna, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-EAD-010", text: "Clearance of the ear canal, middle ear and nasal sinuses; mechanisms and features of otitis externa, acute otitis media with perforation, chronic suppurative otitis media, cholesteatoma, rhinitis, rhinosinusitis, nasal foreign body and CSF leak; necrotising otitis externa; complications including mastoiditis, facial palsy, labyrinthitis, meningitis, brain abscess and orbital cellulitis; theories of persistent discharge. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-EAD-001", text: "Acute otitis externa (under 6 weeks) is usually bacterial (Pseudomonas aeruginosa or Staphylococcus aureus); chronic (over 3 months) may be fungal; necrotising otitis externa is a life-threatening osteomyelitis of the temporal bone, associated with diabetes, immunocompromise, older age and radiotherapy, with unremitting pain, discharge, granulation tissue and possible facial palsy. Examine the canal, pinna and local nodes. Swab for microscopy, culture and sensitivity if treatment fails, infection is severe, recurrent or chronic, the canal is occluded or cellulitis spreads beyond it. Self-care: avoid ear trauma, keep the ear clean and dry, consider over-the-counter acetic acid 2% drops or spray; analgesia; aural toilet for debris; consider a topical antibiotic or antifungal with or without corticosteroid; follow-up or specialist referral for persistent or severe symptoms, immunocompromise or canal stenosis.", source: "nice-cks-otitis-externa", locator: "CKS Otitis externa: Summary", review: "unreviewed" },
    { id: "ENP-EAD-002", text: "NG91: acute otitis media is self-limiting (about 3 days, up to 1 week); regular paracetamol or ibuprofen; consider phenazone with lidocaine eardrops if no immediate antibiotic and no perforation or discharge. Most children: no antibiotic or back-up prescription (use if no improvement in 3 days). Otorrhoea, or under 2 with bilateral infection: consider no, back-up or immediate antibiotic. Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or complications such as mastoiditis. Amoxicillin 5 to 7 days first choice; clarithromycin if allergic (erythromycin in pregnancy). Decongestants and antihistamines do not help.", source: "nice-ng91", locator: "Recommendations 1.1.3 to 1.1.14, 1.2.1 (table 1)", review: "unreviewed" },
    { id: "ENP-EAD-020", text: "Otoscopy, rhinoscopy, tuning fork and cranial nerve examination; swabs; glucose and inflammatory markers; microsuction and audiometry; beta-2 transferrin for CSF; CT or MRI imaging; admission and IV antibiotics for complications; CSF leak precautions and referral; topical drops, dry ear and aural toilet for otitis externa; analgesia and oral antibiotics for perforated otitis media; conservative care, intranasal steroid and selective antibiotics for rhinosinusitis; ENT management of CSOM and cholesteatoma; foreign body removal; urgent referral for suspected necrotising otitis externa or sinonasal cancer. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
