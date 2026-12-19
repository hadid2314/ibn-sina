import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Perforated eardrum (tympanic membrane perforation). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const perforatedEardrum: TopicPage = {
  slug: "perforated-eardrum",
  vignette: {
    text:
      "A 27-year-old woman was struck on the left ear by a ball during a netball match yesterday. She felt a sharp pain and a pop, and since then the ear has felt muffled with a faint ringing. There was a smear of blood on her pillow this morning. She has no dizziness and her face moves normally. A tuning fork placed on the middle of her forehead is heard louder in the left ear. Otoscopy shows a small slit in the lower part of the left eardrum with blood-stained edges.",
    question: "Why is her hearing duller on the injured side, yet the tuning fork sounds louder there?",
    reveal:
      "A traumatic perforation of the tympanic membrane. The hole reduces the area of drum that collects sound and lets sound reach both inner ear windows at once, so air-conducted hearing falls: a conductive loss. Bone-conducted sound from the forehead is heard better on that side because the ear is no longer masked by room noise. Most such perforations heal by themselves within six to eight weeks. She should keep the ear dry, avoid putting anything in it, and be re-examined to confirm healing.",
  },
  summary: {
    beginner:
      "The eardrum is a thin skin that separates the ear canal from the middle ear. It can tear from an ear infection, a blow or loud blast, a sudden pressure change when flying or diving, or something pushed into the ear. A hole causes muffled hearing, sometimes ringing and discharge. Most holes close by themselves in a couple of months if the ear is kept dry. A hole that stays open can be repaired with an operation.",
    student:
      "Tympanic membrane perforation follows acute otitis media, direct or blast trauma, barotrauma or procedures (irrigation, grommets). It causes conductive hearing loss, tinnitus and sometimes discharge; pain is often brief. Rinne is negative on the affected side and Weber lateralises to it. Most acute perforations heal within six to eight weeks: keep the ear dry, do not irrigate, and treat infection. Vertigo, marked or sensorineural hearing loss, or facial weakness suggests ossicular or inner ear injury and needs urgent ENT assessment. Persistent perforation with recurrent discharge or troublesome hearing loss is repaired by myringoplasty. A marginal or attic perforation with foul discharge raises suspicion of cholesteatoma.",
    advanced:
      "Hearing loss depends on the size and site of the perforation and is greatest at low frequencies; a loss larger than expected implies ossicular discontinuity. Healing is by migration of squamous epithelium across the defect, with the fibrous middle layer often absent in the healed segment, leaving a thin, retraction-prone drum. Squamous epithelium migrating through a marginal perforation into the middle ear is one route to acquired cholesteatoma. The ototoxic risk of aminoglycoside drops through a perforation is real but small in an actively infected ear, and practice varies.",
  },
  normal: {
    beginner:
      "Sound waves make the eardrum vibrate. Three tiny bones carry the vibration to the inner ear, which turns it into nerve signals. The eardrum also keeps water and germs out of the middle ear.",
    student:
      "The tympanic membrane has an outer squamous, middle fibrous and inner mucosal layer; the pars tensa is the large taut lower part and the pars flaccida the small upper part. The drum is far larger than the stapes footplate, and with the ossicular lever this matches the impedance of air to the fluid of the cochlea. The intact drum also shields the round window so the two windows move out of phase.",
    advanced:
      "The outer epithelium migrates outwards from the umbo, which cleans the drum and provides the cells that close a perforation. The pars flaccida lacks an organised fibrous layer and is the usual site of retraction pockets.",
  },
  keyPoints: [
    "Causes: acute otitis media, direct or blast trauma, barotrauma, irrigation or instrumentation.",
    "Conductive loss: Rinne negative on the affected side, Weber heard on that side.",
    "Most heal within six to eight weeks: keep the ear dry and do not irrigate.",
    "Vertigo, facial weakness or marked hearing loss means urgent ENT assessment.",
    "Persistent perforation with recurrent discharge or hearing loss: myringoplasty.",
    "Marginal or attic perforation with smelly discharge: suspect cholesteatoma.",
  ],
  mechanism: [
    {
      id: "force",
      kind: "trigger",
      label: "Infection, blow, blast, barotrauma or instrument",
      why: {
        beginner: "Pus pushing from inside, a slap or explosion pushing from outside, a pressure change in a plane or under water, or a cotton bud can all break the eardrum.",
        student: "Middle ear pressure from acute otitis media, a sudden canal pressure wave (slap, blast), failure to equalise on descent when flying or diving, or direct injury (cotton bud, irrigation, foreign body). Grommet extrusion can leave a residual hole.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "The tympanic membrane tears",
      from: [{ id: "force", verb: "exceeds the drum's strength, so", type: "causes" }],
      why: {
        beginner: "The thin drum splits, usually in its large lower part.",
        student: "Usually a central perforation of the pars tensa. In otitis media, pressure necrosis precedes rupture, which then releases pus and relieves pain.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Sudden pain, then muffled hearing, tinnitus or discharge",
      from: [{ id: "tear", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "There is a sharp pain or pop, then the ear feels blocked and may ring. Blood or pus may run out.",
        student: "Brief otalgia, hearing loss and tinnitus; blood-stained discharge after trauma or mucopurulent discharge with infection. Air may whistle through the ear on nose-blowing.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "transfer",
      kind: "process",
      label: "Less drum area and loss of round window shielding",
      from: [{ id: "tear", verb: "results in", type: "causes" }],
      predict: "The inner ear is intact but sound is reaching it less efficiently. What will Rinne and Weber tests show?",
      why: {
        beginner: "A drum with a hole catches less sound, so less reaches the inner ear.",
        student: "The effective vibrating area falls, reducing the pressure gain to the oval window, and sound reaches the round window directly so the two windows are driven in phase and partly cancel.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "forks",
      kind: "sign",
      label: "Conductive loss: Rinne negative, Weber to the affected ear",
      from: [{ id: "transfer", verb: "is detected as", type: "reveals" }],
      why: {
        beginner: "A tuning fork is heard better through the bone than through the air on that side, showing the problem is in carrying sound, not in the nerve.",
        student: "Bone conduction exceeds air conduction on the affected side and Weber lateralises to it. Otoscopy shows the defect; note its size, site and whether its edge reaches the annulus.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "audio",
      kind: "lab",
      label: "Air-bone gap on audiometry; large canal volume on tympanometry",
      from: [{ id: "transfer", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A hearing test confirms the pattern and shows how much hearing is lost.",
        student: "Pure-tone audiometry shows normal bone conduction with raised air conduction thresholds. Tympanometry gives a flat trace with a large measured volume because the probe sees the middle ear as well as the canal.",
      },
      claims: ["ENT-PE-020"],
    },
    {
      id: "heal",
      kind: "compensation",
      label: "Epithelium migrates across and closes the hole",
      from: [{ id: "tear", verb: "is repaired as", type: "compensates" }],
      why: {
        beginner: "The skin of the eardrum grows across the gap over a few weeks, as long as the ear stays clean and dry.",
        student: "Squamous epithelium bridges the defect first and most acute perforations close within six to eight weeks. Water, infection, a large defect or poor Eustachian tube function impair healing.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic perforation with recurrent discharging infection",
      from: [{ id: "heal", verb: "if it fails leaves a", type: "risk" }],
      why: {
        beginner: "A hole that stays open lets water and germs into the middle ear, so the ear keeps running.",
        student: "Chronic suppurative otitis media: persistent or recurrent painless otorrhoea through the perforation, with conductive hearing loss, often after water exposure or a cold.",
      },
      claims: ["ENT-PE-010"],
    },
    {
      id: "deep",
      kind: "complication",
      label: "Ossicular or inner ear injury; cholesteatoma",
      from: [
        { id: "force", verb: "if severe also causes", type: "risk" },
        { id: "chronic", verb: "at the drum margin allows", type: "risk" },
      ],
      why: {
        beginner: "A hard blow can damage the tiny bones or the inner ear, causing spinning dizziness or deeper deafness. Rarely, skin grows through the hole into the middle ear and slowly damages it.",
        student: "Ossicular disruption, perilymph fistula or facial nerve injury with penetrating or blast trauma (vertigo, sensorineural loss, facial weakness). Squamous ingrowth through a marginal perforation can form a cholesteatoma.",
      },
      claims: ["ENT-PE-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Acute otitis media", "Slap or blow", "Blast", "Flying or diving", "Cotton bud", "Ear irrigation", "After grommets"] },
    { label: "Features", items: ["Brief pain", "Muffled hearing", "Tinnitus", "Blood-stained or purulent discharge", "Air escaping on nose-blowing"] },
    { label: "Warning features", items: ["Vertigo", "Facial weakness", "Marked or sensorineural hearing loss", "Marginal or attic perforation", "Foul persistent discharge"] },
    { label: "Advice", items: ["Keep the ear dry", "No cotton buds", "No irrigation", "No diving until healed", "Review to confirm healing"] },
    { label: "Surgery", items: ["Myringoplasty", "Tympanoplasty with ossicular repair"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden ear pain, sometimes with a pop, which soon settles", node: "symptoms", presents: ["painful-ear"] },
      { text: "Reduced or muffled hearing in one ear", node: "transfer", presents: ["hearing-loss"] },
      { text: "Tinnitus", node: "symptoms", presents: ["tinnitus"] },
      { text: "Ear discharge: blood-stained after injury, purulent with infection", node: "symptoms", presents: ["ear-and-nasal-discharge"] },
      { text: "Spinning dizziness (suggests inner ear involvement)", node: "deep", presents: ["vertigo"] },
    ],
    signs: [
      { text: "Visible defect in the tympanic membrane; note size, site and margin", node: "tear" },
      { text: "Rinne negative on the affected side; Weber lateralises to it", node: "forks" },
      { text: "Facial weakness or nystagmus (deeper injury)", node: "deep", presents: ["facial-weakness"] },
    ],
    labs: [
      { text: "Audiogram with an air-bone gap", node: "audio" },
      { text: "Flat tympanogram with a large ear canal volume", node: "audio" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the cause, otoscopy, tuning fork tests and facial nerve examination",
        shows: {
          beginner: "Looking in the ear shows the hole. Simple tuning fork tests show what kind of hearing loss it is, and checking the face and balance looks for deeper damage.",
          student: "The perforation's size, site (central or marginal, pars tensa or attic) and any discharge; a conductive pattern on tuning forks. Weber heard in the opposite ear, vertigo, nystagmus or facial weakness implies inner ear or nerve injury.",
        },
        node: "forks",
        claims: ["ENT-PE-020"],
      },
    ],
    confirmatory: [
      { test: "Pure-tone audiometry", shows: "The degree of conductive loss, and whether there is any sensorineural component; a baseline before surgery.", node: "audio", claims: ["ENT-PE-020"] },
      { test: "Ear swab if discharge persists despite treatment", shows: "The organism and sensitivities.", node: "chronic", claims: ["ENT-PE-020"] },
    ],
    definitive: [
      { test: "ENT otomicroscopy, with microsuction of debris", shows: "A clear view of the whole drum, the attic and the middle ear, and whether cholesteatoma is present.", node: "deep", claims: ["ENT-PE-020"] },
      { test: "CT of the temporal bones in selected cases", shows: "Ossicular disruption, temporal bone fracture or erosion from cholesteatoma.", node: "deep", claims: ["ENT-PE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Vertigo, facial weakness, marked or sensorineural hearing loss, penetrating injury, or cerebrospinal fluid leak after head injury: urgent same-day ENT assessment", claims: ["ENT-PE-020"] },
      { action: "Simple analgesia; do not irrigate the ear or attempt to clean out clot", claims: ["ENT-PE-020"] },
    ],
    firstLine: [
      { action: "Watchful waiting: keep the ear dry (cotton wool with petroleum jelly when washing, no swimming), nothing in the canal, and expect healing within six to eight weeks", claims: ["ENT-PE-020"] },
      { action: "If caused by acute otitis media, manage as for that condition; if the ear is infected and discharging, treat the infection, with non-ototoxic (quinolone) drops preferred where topical treatment is used", claims: ["ENT-PE-001", "ENT-PE-020"] },
    ],
    definitive: [
      { action: "Re-examine to confirm healing and recovery of hearing", claims: ["ENT-PE-020"] },
      { action: "Not healed, with recurrent discharge or troublesome hearing loss: ENT referral for myringoplasty (grafting the drum), with ossicular repair if needed", claims: ["ENT-PE-020"] },
    ],
    escalation: [
      { action: "Marginal or attic perforation, persistent foul discharge or granulation: ENT referral for suspected cholesteatoma", claims: ["ENT-PE-020"] },
      { action: "Hearing aid for those not suitable for or not wanting surgery; advise against diving while a perforation is open", claims: ["ENT-PE-020"] },
    ],
  },
  reasoning: [
    { answer: "The eardrum collects sound over a large area and passes it through the ossicles to the cochlea, while sealing the middle ear from the canal." },
    { answer: "Pressure from infection, a pressure wave, barotrauma or a direct injury tears the drum." },
    { answer: "Sound transfer falls, giving conductive hearing loss and tinnitus; the open middle ear is exposed to water and infection; severe force can damage the ossicles or inner ear." },
    { answer: "A pop or sudden pain, then a muffled ear, sometimes ringing or discharge, with a visible defect and a conductive pattern on tuning forks." },
    { answer: "Otitis externa, wax or a foreign body, acute otitis media with an intact drum, a healed thin segment or retraction pocket, cholesteatoma, and sudden sensorineural hearing loss." },
    { answer: "Vertigo, facial weakness, marked or sensorineural loss, penetrating injury, or clear fluid after a head injury point to damage beyond the drum." },
    { answer: "Most heal unaided, so protect the ear from water and infection, treat any infection, confirm healing, and repair only those that persist and cause symptoms." },
    { answer: "Failure to heal by about two months, recurrent discharge, a marginal or attic site, greater hearing loss than the hole explains, or the person's need to swim or dive." },
  ],
  twist: {
    change: "The same woman also has continuous spinning dizziness, vomiting, and the tuning fork on her forehead is heard in the right, uninjured ear.",
    consequence: "The injury has reached the inner ear: Weber heard away from the injured side indicates sensorineural loss, and with vertigo suggests stapes displacement or a perilymph fistula. She needs same-day ENT assessment, not watchful waiting.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a hole in the eardrum causes a conductive hearing loss.",
      prompt: "Consider what the intact drum does for the oval and round windows.",
      keyPoints: ["The drum's large area concentrates sound pressure onto the small stapes footplate", "A perforation reduces the effective vibrating area", "Sound reaches the round window directly", "The windows are driven in phase and partly cancel; the cochlea itself is normal"],
      model: "The intact drum gathers sound over a large area and delivers it through the ossicles to the small oval window, while shielding the round window. A perforation reduces the vibrating area and lets sound strike both windows together, so less net movement of cochlear fluid occurs. The inner ear is normal, so bone conduction is preserved.",
      rule: "Less drum, less gain; cochlea intact.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man had severe pain in his right ear as his flight descended while he had a cold. The pain eased abruptly with a pop, and the ear has felt blocked since, with a little blood-stained fluid. Rinne is negative on the right and Weber is heard on the right.",
      prompt: "What has happened?",
      keyPoints: ["Blocked Eustachian tube during descent", "Unequalised pressure across the drum", "Sudden relief of pain with a pop", "Conductive loss on the affected side"],
      model: "Barotraumatic perforation of the right tympanic membrane. With the Eustachian tube blocked by a cold, rising cabin pressure on descent could not be equalised and the drum ruptured, relieving the pain and leaving a conductive hearing loss.",
      answerLabel: "Barotraumatic perforation of the eardrum",
      rule: "Pain on descent, pop, then muffled: barotrauma.",
    },
    q3: {
      kind: "management",
      stem: "A 19-year-old was slapped on the ear two days ago. He has mild hearing loss and no vertigo or facial weakness. Otoscopy shows a small, clean central perforation.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Keep the ear dry and review in six to eight weeks to confirm healing", why: "Correct. Most small traumatic perforations heal spontaneously." },
        { text: "Urgent referral for myringoplasty", why: "Surgery is for perforations that fail to heal and cause symptoms.", errorType: "sequencing" },
        { text: "Irrigate the ear to clear blood from the canal", why: "Irrigation drives water and organisms into the middle ear.", errorType: "application" },
        { text: "Gentamicin ear drops for two weeks", why: "No infection is present, and aminoglycoside drops carry a risk of ototoxicity through a perforation.", errorType: "knowledge" },
        { text: "Oral corticosteroids", why: "Used for sudden sensorineural loss, not an uncomplicated conductive loss.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "With no features of deeper injury or infection, protect the ear and allow the epithelium to close the defect, then check that it has.",
      rule: "Clean small perforation: dry ear and time.",
    },
    q4: {
      kind: "discrimination",
      stem: "A man injured his left ear with a cotton bud. Which finding most strongly suggests injury beyond the eardrum?",
      lead: "Choose one.",
      options: [
        { text: "Vertigo with Weber lateralising to the right ear", why: "Correct. Vertigo and sensorineural loss indicate inner ear injury." },
        { text: "Weber lateralising to the left ear", why: "The expected conductive pattern of a simple perforation.", errorType: "reading" },
        { text: "A small amount of blood in the canal", why: "Common with any traumatic perforation.", errorType: "discrimination" },
        { text: "Rinne negative on the left", why: "Indicates conductive loss, expected here.", errorType: "mechanism" },
        { text: "Mild tinnitus", why: "Common and non-specific.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "In a conductive loss Weber is heard in the affected ear. Hearing it on the opposite side means the affected cochlea is not working, which with vertigo needs urgent ENT assessment.",
      rule: "Weber away from the injured ear: inner ear damage.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old woman has had a perforation for a year after an ear infection. The ear discharges every time she swims, and she has a moderate conductive hearing loss. The perforation is central and the middle ear is otherwise healthy.",
      lead: "What is the most appropriate definitive option?",
      options: [
        { text: "Myringoplasty", why: "Correct. Grafting the drum stops recurrent infection and often improves hearing." },
        { text: "Grommet insertion", why: "A grommet creates a hole to ventilate the middle ear; it does not close one.", errorType: "mechanism" },
        { text: "Long-term oral antibiotics", why: "Does not address the open drum and promotes resistance.", errorType: "application" },
        { text: "Regular ear irrigation", why: "Introduces water into the middle ear and provokes discharge.", errorType: "knowledge" },
        { text: "Continue to observe for spontaneous healing", why: "Closure is unlikely after a year.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A persistent, symptomatic perforation in an otherwise healthy ear is repaired with a graft, usually temporalis fascia or cartilage.",
      rule: "Persistent hole with symptoms: graft it.",
    },
  },
  levels: {
    "Infection, blow, blast, barotrauma or instrument": { beginner: "Infection, a blow, pressure or a cotton bud" },
    "The tympanic membrane tears": { beginner: "The eardrum tears" },
    "Sudden pain, then muffled hearing, tinnitus or discharge": { beginner: "A pop, then a muffled, ringing ear" },
    "Less drum area and loss of round window shielding": { beginner: "The drum catches less sound" },
    "Conductive loss: Rinne negative, Weber to the affected ear": { beginner: "Tuning fork tests show a sound-carrying problem" },
    "Air-bone gap on audiometry; large canal volume on tympanometry": { beginner: "Hearing tests confirm it" },
    "Epithelium migrates across and closes the hole": { beginner: "Skin grows over the hole" },
    "Chronic perforation with recurrent discharging infection": { beginner: "A lasting hole and a runny ear" },
    "Ossicular or inner ear injury; cholesteatoma": { beginner: "Deeper damage, or skin growing inside" },
  },
  enquiry: {
    opening: "Two people with holes of the same size can have very different hearing.",
    questions: [
      {
        question: "Why does the hearing loss from a perforation not depend simply on how big the hole is?",
        status: "established",
        answer: {
          beginner: "A bigger hole usually means worse hearing, but other things matter too: how much air space lies behind the drum, and whether the tiny bones are still joined up.",
          student: "Loss rises with perforation size and is greatest at low frequencies, but it also depends on the volume of the middle ear and mastoid air space behind the drum: a small, poorly aerated space gives a larger loss for the same hole. A loss well beyond what the perforation explains points to ossicular discontinuity or fixation.",
          advanced: "Measurements in temporal bones suggest the dominant effect is loss of the pressure difference across the drum, with direct sound on the round window contributing little except in very large perforations. The older teaching that perforation site strongly determines the loss is not well supported by these data.",
        },
        discriminate: "Comparing audiograms against measured perforation size and middle ear volume, and exploring ears whose loss exceeds the prediction, separates drum effects from ossicular damage.",
        limits: "Laboratory models use otherwise normal ears; diseased middle ears with scarring, fluid or mucosal swelling behave less predictably.",
        claims: ["ENT-PE-010"],
      },
    ],
  },
  sources: [S.ng91, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-PE-010", text: "Structure and function of the tympanic membrane and impedance matching; causes of perforation; mechanism of conductive hearing loss and its dependence on size, middle ear volume and ossicular integrity; tuning fork findings; healing by epithelial migration; chronic suppurative otitis media; ossicular, inner ear and facial nerve injury; and the link between marginal perforation and cholesteatoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-PE-001", text: "NG91: acute otitis media is self-limiting (about 3 days, up to 1 week); regular paracetamol or ibuprofen; consider phenazone with lidocaine eardrops if no immediate antibiotic and no perforation or discharge. Most children: no antibiotic or back-up prescription (use if no improvement in 3 days). Otorrhoea, or under 2 with bilateral infection: consider no, back-up or immediate antibiotic. Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or complications such as mastoiditis. Amoxicillin 5 to 7 days first choice; clarithromycin if allergic (erythromycin in pregnancy). Decongestants and antihistamines do not help.", source: "nice-ng91", locator: "Recommendations 1.1.3 to 1.1.14, 1.2.1 (table 1)", review: "unreviewed" },
    { id: "ENT-PE-020", text: "Otoscopy, tuning fork and facial nerve examination; audiometry and tympanometry findings; urgent ENT assessment for vertigo, facial weakness, sensorineural loss or penetrating injury; watchful waiting with water precautions and no irrigation, expecting healing within six to eight weeks; treatment of infection with preference for non-ototoxic drops; review to confirm healing; myringoplasty for persistent symptomatic perforation; referral for suspected cholesteatoma. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
