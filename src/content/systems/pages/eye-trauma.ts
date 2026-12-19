import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Eye trauma: how blunt, penetrating, chemical and orbital injuries damage the globe and orbit, and how to recognise
 * the injuries that need action within minutes (chemical burn, open globe, retrobulbar haemorrhage) as well as those
 * needing same-day care (hyphaema, orbital fracture). Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const eyeTrauma: TopicPage = {
  slug: "eye-trauma",
  vignette: {
    text:
      "A 31-year-old man was hammering a metal chisel without eye protection when he felt something strike his right eye. It is now mildly sore and slightly blurred. Visual acuity is reduced in the right eye. There is a tiny wound at the edge of the cornea, the pupil is slightly irregular and points towards the wound, and the anterior chamber looks shallower than on the other side.",
    question: "What injury is this, and what should be done first?",
    reveal:
      "A penetrating (open globe) injury, probably with a retained intraocular metallic foreign body. Hammering metal on metal fires tiny high-velocity fragments that can enter the eye with surprisingly little pain. The peaked pupil and shallow chamber suggest a full-thickness wound with iris drawn towards it. Protect the eye with a rigid shield that does not press on it, put no drops or ointment in, keep him nil by mouth, give analgesia and an antiemetic, check tetanus status, and arrange CT of the orbits (not MRI, because of the metal) and emergency ophthalmology.",
  },
  summary: {
    beginner:
      "Eyes can be hurt by a blow, a sharp object, flying fragments or chemicals. Some injuries look small but are serious, such as a tiny metal fragment inside the eye or a chemical splash. Others, like a scratch on the surface, heal quickly. Checking how well each eye can see is the most important first test.",
    student:
      "Classify the injury: chemical (irrigate at once), open globe (penetrating wound or rupture), closed globe blunt injury (hyphaema, lens dislocation, commotio retinae, retinal detachment), orbital injury (floor fracture, retrobulbar haemorrhage) and adnexal injury (lid lacerations). Take a history of mechanism (high-velocity metal, sharp objects, fist or ball), record visual acuity in both eyes, and look for an irregular pupil, a shallow anterior chamber, a hyphaema, proptosis with a tense orbit, restricted eye movements and infraorbital numbness. CT orbits finds fractures, retrobulbar blood and metallic foreign bodies.",
    advanced:
      "Retrobulbar haemorrhage behaves like a compartment syndrome: the orbit is a closed box, so rising pressure compresses the optic nerve and its blood supply, and lateral canthotomy and cantholysis must not wait for imaging. A child's orbital 'trapdoor' fracture can trap muscle with little external sign ('white-eyed blowout') yet trigger the oculocardiac reflex (bradycardia, nausea, syncope). A penetrating injury of one eye can, rarely, provoke sympathetic ophthalmia in the other.",
  },
  normal: {
    beginner: "The bony socket, the eyelids and the blink reflex protect the eye; the eye itself is a firm ball filled with fluid and jelly.",
    student:
      "The globe sits in a bony orbit with a thin floor (over the maxillary sinus) and medial wall. Intraocular pressure keeps it firm and its shape optically precise. The optic nerve and central retinal artery enter at the back of the orbit, which has little room to expand.",
    advanced: "Blunt force compresses the globe front to back and expands it at the equator, tearing the iris root, zonules and peripheral retina; the weakest points of the sclera are at the limbus and behind the muscle insertions, where ruptures occur.",
  },
  keyPoints: [
    "Chemical injury: irrigate immediately and copiously, before the history and before acuity.",
    "Record visual acuity in both eyes in every eye injury.",
    "Suspected open globe: rigid shield, no pressure, no drops, nil by mouth, antiemetic, tetanus, CT orbits and emergency ophthalmology.",
    "Hammering metal on metal: assume an intraocular foreign body until CT excludes it; never MRI first.",
    "Tense proptosed eye, falling vision and an afferent pupil defect after trauma: retrobulbar haemorrhage needing urgent canthotomy.",
  ],
  mechanism: [
    {
      id: "globe",
      kind: "trigger",
      label: "The orbit, lids and a pressurised globe protect vision",
      why: {
        beginner: "The eye is a firm ball in a bony socket, guarded by the lids.",
        student: "Injury breaches these defences in four main ways: blunt compression, penetration, chemicals and bleeding within the closed orbit. The mechanism predicts the injury.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "blunt",
      kind: "process",
      label: "Blunt force compresses the globe and orbit",
      from: [{ id: "globe", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "A punch, ball or fall squashes the eye and pushes it back into the socket.",
        student: "Compression tears iris vessels (hyphaema), zonules (lens subluxation) and peripheral retina (dialysis, detachment); it bruises the retina (commotio retinae); and raised orbital pressure fractures the thin floor (blowout), which can trap the inferior rectus. Severe force ruptures the globe.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "open",
      kind: "process",
      label: "Sharp or high-velocity objects penetrate the globe",
      from: [{ id: "globe", verb: "is breached when", type: "causes" }],
      predict: "Why can a high-velocity metal fragment cause a serious eye injury with very little pain?",
      why: {
        beginner: "A sharp object or a tiny flying fragment makes a hole through the wall of the eye.",
        student: "A full-thickness wound of cornea or sclera lets aqueous leak and tissue prolapse. Small high-velocity fragments enter with little pain and may stay inside; retained iron or copper is toxic to the retina, and any open wound risks endophthalmitis.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "chem",
      kind: "process",
      label: "Chemicals burn the ocular surface (alkali worst)",
      from: [{ id: "globe", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Household and industrial chemicals burn the eye's surface; strong alkalis soak in deeply.",
        student: "Alkalis saponify cell membranes and penetrate into the anterior chamber; acids coagulate surface proteins and penetrate less. Ischaemia at the limbus (a white, blanched eye) destroys the stem cells that renew the corneal surface and signals a severe burn.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "retro",
      kind: "process",
      label: "Bleeding behind the eye raises pressure in the closed orbit",
      from: [{ id: "globe", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Blood collects behind the eye, pushing it forward and squeezing the nerve to the eye.",
        student: "Retrobulbar haemorrhage after facial trauma or orbital surgery (more likely with anticoagulants) raises orbital pressure above perfusion pressure of the optic nerve and retina: an orbital compartment syndrome.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "hyph",
      kind: "sign",
      label: "Hyphaema, restricted upgaze and cheek numbness after a blow",
      from: [{ id: "blunt", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Blood settles at the bottom of the coloured part of the eye; the eye may not look up and the cheek may be numb.",
        student: "Hyphaema is a fluid level of blood in the anterior chamber and can raise pressure (especially in sickle cell disease). Orbital floor fracture gives vertical diplopia with restricted upgaze, infraorbital nerve numbness, enophthalmos and surgical emphysema after nose blowing.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "opensign",
      kind: "sign",
      label: "Peaked pupil, shallow chamber, prolapsed tissue or a leaking wound",
      from: [{ id: "open", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The pupil looks pulled out of shape towards the wound and the front of the eye looks flatter.",
        student: "Iris plugs the wound and peaks the pupil; aqueous leak shallows the chamber; dark uveal tissue may prolapse; fluorescein streams through concentrated dye where aqueous leaks (Seidel sign). Extensive subconjunctival haemorrhage with reduced vision may hide a scleral rupture.",
      },
      claims: ["EYP-ETR-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "CT orbits shows fracture, foreign body or retrobulbar blood",
      from: [
        { id: "blunt", verb: "is shown by", type: "reveals" },
        { id: "open", verb: "is shown by", type: "reveals" },
        { id: "retro", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A scan shows broken bones, metal inside the eye or blood behind it.",
        student: "Thin-slice CT orbits is the imaging of choice: it shows metallic and many non-metallic foreign bodies, floor fractures with herniated fat or muscle, and retrobulbar haemorrhage. MRI is contraindicated until a metallic foreign body is excluded.",
      },
      claims: ["EYP-ETR-020"],
    },
    {
      id: "loss",
      kind: "complication",
      label: "Permanent sight loss, endophthalmitis or a scarred, dry eye",
      from: [
        { id: "open", verb: "can lead to", type: "risk" },
        { id: "retro", verb: "can lead to", type: "risk" },
        { id: "chem", verb: "can lead to", type: "risk" },
      ],
      why: "Open globes can become infected (endophthalmitis) or lose the eye; untreated retrobulbar haemorrhage infarcts the optic nerve; severe chemical burns leave an opaque, vascularised cornea; rarely, sympathetic ophthalmia threatens the other eye.",
      claims: ["EYP-ETR-010"],
    },
  ],
  mindMap: [
    { label: "Chemical", items: ["Alkali (cement, oven cleaner, ammonia)", "Acid", "Irritants and solvents"] },
    { label: "Open globe", items: ["Penetrating laceration", "Intraocular foreign body", "Globe rupture"] },
    { label: "Closed globe", items: ["Corneal abrasion", "Superficial foreign body", "Hyphaema", "Traumatic iritis", "Lens subluxation", "Commotio retinae", "Retinal tear or detachment"] },
    { label: "Orbit and adnexa", items: ["Orbital floor blowout fracture", "Retrobulbar haemorrhage", "Lid laceration (especially involving the margin or tear duct)", "Traumatic optic neuropathy"] },
    { label: "Red flags", items: ["Reduced acuity", "High-velocity or sharp mechanism", "Peaked pupil or shallow chamber", "Tense proptosis with RAPD", "Chemical injury", "Bradycardia and vomiting with a trapped muscle (child)", "Injury pattern inconsistent with the story"] },
    { label: "Key tests", items: ["Visual acuity both eyes", "pH of tears", "Fluorescein and Seidel test", "Pupils and RAPD", "Eye movements", "CT orbits"] },
  ],
  presentation: {
    symptoms: [
      { text: "Something hit the eye while hammering, grinding or drilling", node: "open", presents: ["foreign-body"] },
      { text: "Chemical splash with burning pain and watering", node: "chem", presents: ["eye-pain-discomfort"] },
      { text: "Blurred or lost vision after the injury", node: "loss", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Double vision on looking up, numb cheek or upper teeth after a punch", node: "hyph", presents: ["diplopia"] },
      { text: "Severe pain behind the eye with the eye pushed forward", node: "retro" },
    ],
    signs: [
      { text: "Reduced visual acuity in the injured eye", node: "loss" },
      { text: "Peaked pupil, shallow anterior chamber, positive Seidel test", node: "opensign" },
      { text: "Blood level in the anterior chamber (hyphaema)", node: "hyph", presents: ["red-eye"] },
      { text: "Restricted upgaze, enophthalmos, infraorbital numbness, surgical emphysema", node: "hyph" },
      { text: "Tense proptosis, resistance to retropulsion, RAPD and falling vision", node: "retro", presents: ["facial-periorbital-swelling"] },
      { text: "White, blanched conjunctiva at the limbus after a chemical", node: "chem" },
    ],
    labs: [
      { text: "Tear pH still abnormal after irrigation", node: "chem", claims: ["EYP-ETR-020"] },
      { text: "CT orbits: foreign body, floor fracture or retrobulbar haemorrhage", node: "ct", claims: ["EYP-ETR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity in both eyes (after irrigation if chemical), pupils and RAPD, eye movements and a careful look without pressure on the globe",
        shows: {
          beginner: "Shows how much sight is affected and whether the eye might be open.",
          student: "Reduced acuity, RAPD, a peaked pupil or shallow chamber change the pathway. Do not press on a possibly open globe.",
        },
        node: "opensign",
        claims: ["EYP-ETR-001", "EYP-ETR-020"],
      },
      { test: "Tear pH with indicator paper before and after irrigation", shows: "Irrigation continues until the pH is neutral.", node: "chem", claims: ["EYP-ETR-020"] },
      { test: "Fluorescein staining and Seidel test", shows: "Abrasion, foreign body tracks, or aqueous leak from a full-thickness wound.", node: "opensign", claims: ["EYP-ETR-001", "EYP-ETR-020"] },
    ],
    confirmatory: [
      { test: "CT orbits (thin slice); never MRI if a metallic foreign body is possible", shows: "Intraocular or orbital foreign body, fracture with entrapment, retrobulbar haemorrhage.", node: "ct", claims: ["EYP-ETR-020"] },
    ],
    definitive: [
      { test: "Slit lamp, intraocular pressure and dilated fundal examination by ophthalmology, with B-scan ultrasound if the view is poor and the globe is closed", shows: "Hyphaema and pressure, lens position, commotio retinae, retinal tears or detachment.", node: "hyph", claims: ["EYP-ETR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Chemical injury: irrigate immediately with large volumes of saline or water, with topical anaesthetic, until the pH is neutral; sweep the fornices for particles", claims: ["EYP-ETR-020"] },
      { action: "Suspected open globe: rigid shield with no pressure, no drops or ointment, leave any protruding object in place, nil by mouth, analgesia, antiemetic, tetanus cover, systemic antibiotics as local protocol", claims: ["EYP-ETR-020"] },
      { action: "Suspected retrobulbar haemorrhage with falling vision: urgent lateral canthotomy and cantholysis by a trained clinician, without waiting for imaging", claims: ["EYP-ETR-020"] },
    ],
    firstLine: [
      { action: "Simple abrasion or superficial foreign body: remove the foreign body if trained, topical antibiotic, analgesia and review", claims: ["EYP-ETR-020"] },
      { action: "Hyphaema: rest with the head raised, avoid antiplatelet and anti-inflammatory drugs where possible, and same-day ophthalmology to monitor pressure (ask about sickle cell disease)", claims: ["EYP-ETR-020"] },
      { action: "Orbital floor fracture: advise against nose blowing, consider antibiotics, and refer to maxillofacial surgery and ophthalmology", claims: ["EYP-ETR-020"] },
    ],
    definitive: [
      { action: "Surgical repair of open globe and removal of intraocular foreign body; repair of lid lacerations involving the margin or tear drainage by a specialist; fracture repair if entrapment or enophthalmos persists", claims: ["EYP-ETR-020"] },
    ],
    escalation: [
      { action: "Emergency ophthalmology for open globe, chemical burn, retrobulbar haemorrhage and hyphaema; emergency referral for a child with a trapped muscle and oculocardiac reflex; assess for other head and facial injuries; follow safeguarding procedures if the injury does not fit the story", claims: ["EYP-ETR-020"] },
    ],
  },
  reasoning: [
    { answer: "The bony orbit, lids, blink reflex and a firm pressurised globe protect the retina and optic nerve." },
    { answer: "Blunt compression, penetration, chemical burns or bleeding in the closed orbit breach those defences." },
    { answer: "Hyphaema, lens and retinal damage, fractures with trapped muscle, open wounds with infection risk, stem cell loss after chemicals, and optic nerve compression." },
    { answer: "Mechanism (velocity, sharpness, chemical), timing, vision, pain, diplopia, numbness, and associated head injury." },
    { answer: "Common: corneal abrasion, superficial foreign body, subconjunctival haemorrhage, minor lid injury. Dangerous: chemical burn, open globe or intraocular foreign body, retrobulbar haemorrhage, hyphaema, orbital fracture with entrapment, traumatic optic neuropathy." },
    { answer: "Reduced acuity, high-velocity or sharp mechanism, peaked pupil, shallow chamber, tense proptosis with RAPD, chemical injury, blanched limbus, bradycardia with vomiting in a child, injury inconsistent with the story." },
    { answer: "Irrigate chemicals first; protect and do not press on an open globe; decompress a tense orbit; image with CT; send sight-threatening injuries to ophthalmology at once." },
    { answer: "Mechanism and acuity decide urgency; CT findings and pressure decide surgery; safeguarding concerns add another pathway." },
  ],
  twist: {
    change: "Instead, a 45-year-old woman on warfarin is punched in the face. Within an hour the eye is pushed forward and tense, she cannot open the lids, her vision is falling and there is a relative afferent pupillary defect.",
    consequence: "Retrobulbar haemorrhage with optic nerve compromise. A trained clinician performs lateral canthotomy and cantholysis immediately, without waiting for CT, alongside emergency ophthalmology and review of anticoagulation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a blow from a fist can fracture the orbital floor and leave the person unable to look up.",
      prompt: "What happens to pressure in the orbit when the globe is pushed backwards?",
      keyPoints: ["Force pushes globe back into the orbit", "Orbital pressure rises", "Thin floor gives way into the maxillary sinus", "Inferior rectus or fat herniates and is trapped", "Upgaze is restricted, with diplopia"],
      model: "The fist pushes the globe back into the orbit and orbital pressure rises sharply. The thin floor over the maxillary sinus breaks, decompressing the orbit. Fat and the inferior rectus can herniate and become trapped, so the eye cannot look up and vertical diplopia results; the infraorbital nerve in the floor is bruised, numbing the cheek.",
      rule: "Blowout fracture: can't look up, numb cheek.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old man was grinding metal without goggles and felt a sudden sharp sting in his left eye. He has mild discomfort. Acuity is reduced and the left pupil is teardrop-shaped.",
      prompt: "What is the most important injury to exclude?",
      keyPoints: ["High-velocity metal", "Little pain", "Reduced acuity", "Peaked pupil", "Penetrating injury with intraocular foreign body"],
      model: "A penetrating eye injury with a retained intraocular metallic foreign body. Shield the eye without pressure, no drops, CT orbits (not MRI) and emergency ophthalmology.",
      answerLabel: "Open globe with intraocular foreign body",
      rule: "Metal on metal and a peaked pupil: open globe until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 17-year-old was hit in the eye by a squash ball. Vision is slightly blurred. There is a fluid level of blood in the lower anterior chamber. Pupil is round and eye movements are full.",
      lead: "What is the injury?",
      options: [
        { text: "Hyphaema", why: "Correct. Blood in the anterior chamber after blunt injury." },
        { text: "Subconjunctival haemorrhage", why: "Blood under the conjunctiva over the white of the eye, not in the chamber.", errorType: "reading" },
        { text: "Hypopyon", why: "A pus level in uveitis or infection, white not red.", errorType: "discrimination" },
        { text: "Orbital floor fracture", why: "Eye movements are full and there is no numbness.", errorType: "discrimination" },
        { text: "Retrobulbar haemorrhage", why: "No proptosis, tense orbit or RAPD.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Hyphaema needs same-day eye review because pressure can rise and rebleeding can occur.",
      rule: "Red fluid level in the chamber: hyphaema.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old welder may have had a metal fragment enter his eye. A small corneal wound is seen.",
      lead: "Which imaging is most appropriate?",
      options: [
        { text: "CT orbits", why: "Correct. Detects metallic foreign bodies and is safe with metal." },
        { text: "MRI orbits", why: "Contraindicated: a ferrous fragment can move in the magnetic field.", errorType: "knowledge" },
        { text: "No imaging; examine and discharge", why: "A wound after high-velocity metal needs a retained fragment excluded.", errorType: "threshold" },
        { text: "Skull radiograph only", why: "Less sensitive and less informative than CT.", errorType: "application" },
        { text: "Fluorescein angiography", why: "Assesses retinal circulation, not foreign bodies.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CT orbits finds metal and shows its position; MRI must wait until metal is excluded.",
      rule: "Metal in the eye: CT, never MRI first.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old builder got wet cement in his right eye 10 minutes ago. The eye is red, painful and watering.",
      lead: "What is the first step?",
      options: [
        { text: "Copious irrigation, with topical anaesthetic, until the tear pH is neutral, then sweep the fornices", why: "Correct. Cement is alkaline; irrigation limits the burn." },
        { text: "Measure visual acuity before anything else", why: "Irrigation comes first in chemical injury.", errorType: "sequencing" },
        { text: "Arrange CT orbits", why: "Imaging does not treat a chemical burn.", errorType: "application" },
        { text: "Pad the eye and refer to clinic tomorrow", why: "Delays treatment of an ongoing burn.", errorType: "threshold" },
        { text: "Neutralise with an acidic solution", why: "Neutralising agents cause heat and further injury; use saline or water.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Every minute counts with alkalis; irrigate, check pH, remove particles, then refer the same day.",
      rule: "Chemical splash: irrigate first.",
      safetyCritical: true,
    },
  },
  levels: {
    "The orbit, lids and a pressurised globe protect vision": { beginner: "Bone, lids and a firm eyeball" },
    "Blunt force compresses the globe and orbit": { beginner: "A blow squashes the eye" },
    "Sharp or high-velocity objects penetrate the globe": { beginner: "Something goes into the eye" },
    "Chemicals burn the ocular surface (alkali worst)": { beginner: "A chemical burns the eye" },
    "Bleeding behind the eye raises pressure in the closed orbit": { beginner: "Blood builds up behind the eye" },
    "Hyphaema, restricted upgaze and cheek numbness after a blow": { beginner: "Blood in the eye or a broken socket" },
    "Peaked pupil, shallow chamber, prolapsed tissue or a leaking wound": { beginner: "Signs of a hole in the eye" },
    "CT orbits shows fracture, foreign body or retrobulbar blood": { beginner: "A scan finds the damage" },
    "Permanent sight loss, endophthalmitis or a scarred, dry eye": { beginner: "Sight can be lost" },
  },
  enquiry: {
    opening: "An injury to one eye can, very rarely, cause the immune system to attack the other, uninjured eye weeks or years later.",
    questions: [
      {
        question: "Why does sympathetic ophthalmia affect the uninjured eye?",
        status: "established",
        answer: {
          beginner: "The injury exposes parts of the eye the immune system has never seen, and it then attacks the same parts in both eyes.",
          student: "Normally hidden uveal and retinal antigens are exposed to the immune system through the wound, and a T-cell mediated granulomatous inflammation then targets both eyes. It is rare but is the reason why severely injured, blind eyes are sometimes removed early.",
          advanced: "Exactly which antigens are responsible, why so few injured people develop it, and whether early removal of the injured eye reliably prevents it are less certain; immunosuppression now controls most cases.",
        },
        discriminate: "Do genetic markers or features of the injury predict who develops sympathetic ophthalmia?",
        limits: "The condition is rare, so evidence comes mainly from case series.",
        claims: ["EYP-ETR-010"],
      },
    ],
  },
  sources: [S.cksRedEye, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-ETR-010", text: "Protective anatomy of the orbit and globe; mechanisms of blunt injury (hyphaema, lens subluxation, commotio retinae, retinal tears, orbital floor fracture and entrapment), open globe and intraocular foreign body, alkali versus acid chemical injury and limbal ischaemia, retrobulbar haemorrhage as an orbital compartment syndrome; their signs and complications including endophthalmitis and sympathetic ophthalmia; the oculocardiac reflex. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-ETR-001", text: "NICE CKS Red eye (revised March 2026): serious or sight-threatening causes include acute glaucoma, anterior uveitis, corneal ulcer, contact lens-related keratitis or corneal foreign body, ophthalmia neonatorum, trauma (penetrating injury or high-velocity foreign body), chemical injury, scleritis and endophthalmitis. Assessment covers onset, pain, visual change, discharge, photophobia, contact lens use, trauma or chemical exposure, then inspection, visual acuity, fluorescein staining and pupil size and reactions. Red flags: reduced acuity, moderate to severe pain, headache, photophobia, ciliary injection, corneal staining, abnormal pupils, pain on pupil constriction, loss of red reflex, hyphaema or hypopyon. Referral need and urgency depend on the suspected cause and red flags.", source: "nice-cks-red-eye", locator: "CKS Red eye: Summary", review: "unreviewed" },
    { id: "EYP-ETR-020", text: "Immediate irrigation to neutral pH for chemical injury; visual acuity, pupils, RAPD, eye movements, fluorescein and Seidel test; CT orbits and no MRI with possible metallic foreign body; slit lamp, pressure and fundal examination, B-scan; shield, no drops, nil by mouth, antiemetic, tetanus and antibiotics for open globe; lateral canthotomy and cantholysis for retrobulbar haemorrhage without waiting for imaging; abrasion and foreign body care; hyphaema care and sickle cell enquiry; orbital fracture advice and referral; surgical repair; emergency referral and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
