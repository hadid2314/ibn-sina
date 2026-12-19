import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Otitis media (acute otitis media and otitis media with effusion). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const otitisMedia: TopicPage = {
  slug: "otitis-media",
  vignette: {
    text:
      "A 3-year-old girl who has had a runny nose for four days wakes in the night crying and pulling at her right ear. Her temperature is 38.4 °C. She is alert, drinking and has no rash. The right eardrum is red and bulging and the normal light reflection has gone. The skin behind the ear is normal and the ear does not stick out.",
    question: "How does a cold lead to a painful ear, and does she need antibiotics tonight?",
    reveal:
      "Acute otitis media. The cold swells the lining of the Eustachian tube, the middle ear can no longer ventilate or drain, fluid collects and becomes infected, and pus under pressure stretches the eardrum. Most children recover within a few days without antibiotics, so regular paracetamol or ibuprofen and clear advice on when to return are the mainstay. Antibiotics are considered if she is systemically very unwell, has discharge, or is not improving after a few days.",
  },
  summary: {
    beginner:
      "The middle ear is a small air-filled space behind the eardrum, joined to the back of the nose by a narrow tube. After a cold the tube blocks, fluid collects and germs grow in it, causing earache and fever. This is very common in young children and usually gets better within about three days with pain relief alone. Sometimes sticky fluid stays behind for weeks and dulls the hearing: this is glue ear.",
    student:
      "Acute otitis media (AOM) is acute infection of the middle ear, commonest in young children after a viral upper respiratory tract infection. Bacterial causes include Streptococcus pneumoniae, Haemophilus influenzae and Moraxella catarrhalis. Features are otalgia, fever, irritability and a red, bulging tympanic membrane, sometimes perforating with discharge and relief of pain. Most cases resolve in about three days (up to a week); treat pain, and use no antibiotic or a back-up prescription unless the child is systemically very unwell or at high risk of complications. Antibiotics are more likely to help children with otorrhoea and those under two with bilateral infection; amoxicillin is first choice. Otitis media with effusion (OME, glue ear) is non-infected fluid behind an intact drum causing conductive hearing loss; most clears over three months of active observation, and persistent bilateral loss is treated with grommets or hearing aids. Complications of AOM include mastoiditis, facial nerve palsy and intracranial infection.",
    advanced:
      "AOM, OME and chronic suppurative otitis media form a continuum driven by Eustachian tube dysfunction, biofilm on the middle ear mucosa and adenoid colonisation. Otoscopic diagnosis in a crying toddler is unreliable, and redness alone over-diagnoses AOM; bulging is the most specific sign. The modest benefit of antibiotics has to be weighed against adverse effects and resistance, and it is not shown that routine antibiotics prevent the rare serious complications. Unilateral OME in an adult needs the nasopharynx examined for a tumour.",
  },
  normal: {
    beginner:
      "Sound makes the eardrum vibrate, and three tiny bones pass the vibration across the air-filled middle ear to the inner ear. A narrow tube to the back of the nose opens when we swallow, letting air in and fluid out.",
    student:
      "The Eustachian tube opens on swallowing (tensor veli palatini) to equalise middle ear pressure with the atmosphere and to clear secretions by mucociliary action. Middle ear mucosa continuously absorbs gas, so a closed tube produces negative pressure. The mastoid air cells communicate with the middle ear.",
    advanced:
      "In young children the tube is shorter, more horizontal and more compliant, and the adenoids sit at its opening, which together explain the peak incidence in the first years of life and its decline with facial growth.",
  },
  keyPoints: [
    "A cold blocks the Eustachian tube; trapped fluid becomes infected.",
    "A bulging eardrum is the most specific sign of acute otitis media.",
    "Most cases settle in about three days: treat pain first.",
    "Antibiotics help most with discharge, or under two years with both ears affected.",
    "A swollen, tender mastoid with a protruding ear is mastoiditis: same-day admission.",
    "Glue ear causes hearing loss without pain; most clears within three months.",
  ],
  mechanism: [
    {
      id: "urti",
      kind: "trigger",
      label: "Viral cold in a young child",
      why: {
        beginner: "Colds are frequent in small children, and their ear tubes are short and floppy.",
        student: "Viral infection of the nasopharynx. Risk is raised by young age, nursery attendance, passive smoking, dummy use, bottle feeding lying flat, cleft palate and Down syndrome.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "tube",
      kind: "process",
      label: "Eustachian tube blocks",
      from: [{ id: "urti", verb: "swells the lining so the", type: "causes" }],
      why: {
        beginner: "The swollen lining and enlarged adenoids close the narrow tube.",
        student: "Mucosal oedema and adenoidal hypertrophy obstruct the tube and impair mucociliary clearance; nasopharyngeal organisms reflux into the middle ear.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "effusion",
      kind: "process",
      label: "Negative pressure and middle ear effusion",
      from: [{ id: "tube", verb: "stops ventilation, causing", type: "causes" }],
      why: {
        beginner: "Air in the middle ear is absorbed and not replaced, so fluid is drawn in to fill the space.",
        student: "Continued gas absorption creates negative pressure, retracting the drum and drawing a transudate from the mucosa.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "pus",
      kind: "process",
      label: "Bacterial infection: pus under pressure",
      from: [{ id: "effusion", verb: "is colonised, giving", type: "causes" }],
      predict: "Pus is collecting in a closed, bony box with one flexible wall. What will you see on otoscopy, and what happens if the pressure keeps rising?",
      why: {
        beginner: "Germs grow in the trapped fluid and pus builds up behind the eardrum.",
        student: "S. pneumoniae, H. influenzae or M. catarrhalis multiply in the effusion; inflammatory exudate raises middle ear pressure.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Earache, fever and irritability",
      from: [{ id: "pus", verb: "stretches the drum, felt as", type: "causes" }],
      why: {
        beginner: "The stretched eardrum is very painful. Small children cry, pull at the ear, feed poorly and sleep badly.",
        student: "Rapid onset otalgia; in infants non-specific fever, crying, poor feeding, vomiting or ear tugging. Hearing is reduced on that side.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "drum",
      kind: "sign",
      label: "Red, bulging eardrum; discharge if it perforates",
      from: [{ id: "pus", verb: "is seen as a", type: "reveals" }],
      why: {
        beginner: "The eardrum looks red and pushed outwards. If it bursts, pus runs out and the pain suddenly eases.",
        student: "Bulging with loss of the light reflex and landmarks. Perforation of the pars tensa releases mucopurulent discharge and relieves pain; most such perforations heal within weeks.",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "glue",
      kind: "lab",
      label: "Persisting effusion: flat tympanogram, conductive loss",
      from: [{ id: "effusion", verb: "if it does not clear is shown by a", type: "reveals" }],
      why: {
        beginner: "Thick fluid can stay behind the eardrum, which then cannot move properly. A simple pressure test and a hearing test show this.",
        student: "Otitis media with effusion: a dull, retracted drum with a fluid level or bubbles, a flat (type B) tympanogram and a mild to moderate conductive loss on audiometry.",
      },
      claims: ["ENT-OM-020"],
    },
    {
      id: "mastoid",
      kind: "complication",
      label: "Mastoiditis, facial palsy and intracranial infection",
      from: [{ id: "pus", verb: "can spread beyond the middle ear, causing", type: "risk" }],
      why: {
        beginner: "Rarely, infection spreads into the bone behind the ear or further inwards. The ear is pushed forwards and the area behind it is red and sore.",
        student: "Spread to the mastoid air cells (post-auricular swelling, erythema, tenderness, protruding pinna), the facial nerve canal, the labyrinth, or intracranially (meningitis, abscess, lateral sinus thrombosis).",
      },
      claims: ["ENT-OM-010"],
    },
    {
      id: "hearing",
      kind: "complication",
      label: "Hearing loss, speech delay and chronic ear disease",
      from: [{ id: "glue", verb: "if prolonged and bilateral leads to", type: "risk" }],
      why: {
        beginner: "A child who hears poorly for months may be slow to talk, seem inattentive or struggle at school.",
        student: "Delayed speech and language, behavioural and educational difficulty; drum retraction, chronic perforation with discharge (chronic suppurative otitis media) and cholesteatoma.",
      },
      claims: ["ENT-OM-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Acute otitis media", "Recurrent acute otitis media", "Otitis media with effusion (glue ear)", "Chronic suppurative otitis media"] },
    { label: "Organisms", items: ["Respiratory viruses", "Streptococcus pneumoniae", "Haemophilus influenzae", "Moraxella catarrhalis"] },
    { label: "Risk factors", items: ["Young age", "Nursery", "Passive smoking", "Dummy use", "Cleft palate", "Down syndrome"] },
    { label: "Complications", items: ["Perforation", "Mastoiditis", "Facial nerve palsy", "Labyrinthitis", "Meningitis", "Brain abscess"] },
    { label: "Glue ear options", items: ["Active observation", "Hearing aids", "Grommets", "Adenoidectomy with grommets"] },
  ],
  presentation: {
    symptoms: [
      { text: "Earache of rapid onset; ear pulling or rubbing in infants", node: "pain", presents: ["painful-ear"] },
      { text: "Fever, crying, poor feeding or vomiting in a young child", node: "pain", presents: ["fever", "crying-baby"] },
      { text: "Ear discharge with sudden relief of pain", node: "drum", presents: ["ear-and-nasal-discharge"] },
      { text: "Reduced hearing, inattention or slow speech development", node: "hearing", presents: ["hearing-loss", "speech-and-language-problems"] },
      { text: "Preceding runny nose and cough", node: "urti" },
    ],
    signs: [
      { text: "Red, bulging tympanic membrane with loss of the light reflex", node: "drum" },
      { text: "Dull, retracted drum with a fluid level or bubbles (glue ear)", node: "glue" },
      { text: "Post-auricular swelling, redness and tenderness with a pinna pushed forwards", node: "mastoid" },
      { text: "Facial weakness on the side of the infected ear", node: "mastoid", presents: ["facial-weakness"] },
    ],
    labs: [
      { text: "Flat (type B) tympanogram with normal canal volume", node: "glue" },
      { text: "Conductive hearing loss on age-appropriate audiometry", node: "glue" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and otoscopy of both ears, with assessment of how unwell the child is",
        shows: {
          beginner: "Looking at the eardrum makes the diagnosis. The doctor also checks the child is not seriously ill.",
          student: "AOM is a clinical diagnosis: acute symptoms with a bulging or distinctly red drum, or new discharge. Check the mastoid, the facial nerve and for signs of serious illness; no tests are needed in uncomplicated cases.",
        },
        node: "drum",
        claims: ["ENT-OM-020"],
      },
    ],
    confirmatory: [
      { test: "Tympanometry and age-appropriate hearing test for suspected glue ear", shows: "A flat trace and conductive loss confirm an effusion and measure its effect on hearing; repeated after a period of observation.", node: "glue", claims: ["ENT-OM-020"] },
      { test: "Ear swab for persistent or recurrent discharge", shows: "The organism and sensitivities; not needed for a first episode.", node: "drum", claims: ["ENT-OM-020"] },
    ],
    definitive: [
      { test: "CT (or MRI) of the temporal bones and brain when a complication is suspected", shows: "Mastoid abscess, bony erosion or intracranial spread. Arranged in hospital and must not delay antibiotics.", node: "mastoid", claims: ["ENT-OM-020"] },
      { test: "Examination of the nasopharynx in an adult with unexplained unilateral effusion", shows: "A nasopharyngeal tumour obstructing the Eustachian tube.", node: "tube", claims: ["ENT-OM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected mastoiditis, facial palsy, meningitis or other complication, or a child who is seriously unwell: same-day hospital admission for intravenous antibiotics and ENT review", claims: ["ENT-OM-001","ENT-OM-020"] },
      { action: "Regular paracetamol or ibuprofen at weight-appropriate doses for pain and fever", claims: ["ENT-OM-001"] },
    ],
    firstLine: [
      { action: "Most children: no antibiotic or a back-up prescription to use if no better after about three days or if worse, with advice on the usual course and when to seek help", claims: ["ENT-OM-001"] },
      { action: "Immediate antibiotic if systemically very unwell or at high risk of complications; consider one with otorrhoea or in a child under two with bilateral infection. Amoxicillin for 5 to 7 days is first choice; clarithromycin in penicillin allergy (erythromycin in pregnancy). Without an immediate antibiotic and with an intact drum, anaesthetic-analgesic eardrops can be considered; decongestants and antihistamines do not help", claims: ["ENT-OM-001"] },
    ],
    definitive: [
      { action: "Glue ear: active observation for about three months with repeat hearing testing, since most effusions clear; advise on speaking clearly and classroom seating", claims: ["ENT-OM-020"] },
      { action: "Persistent bilateral glue ear with hearing loss affecting the child: hearing aids or grommets (ventilation tubes), with adenoidectomy considered in selected children", claims: ["ENT-OM-020"] },
    ],
    escalation: [
      { action: "Recurrent acute otitis media, discharge lasting beyond a couple of weeks, or a perforation that has not healed: ENT referral", claims: ["ENT-OM-020"] },
      { action: "Mastoiditis not responding to intravenous antibiotics or with an abscess: surgical drainage (myringotomy, cortical mastoidectomy)", claims: ["ENT-OM-020"] },
    ],
  },
  reasoning: [
    { answer: "The Eustachian tube ventilates and drains the air-filled middle ear so the drum and ossicles can conduct sound." },
    { answer: "A cold blocks the tube; negative pressure draws in fluid, which becomes infected from the nasopharynx." },
    { answer: "Pus under pressure stretches and may perforate the drum; fluid may persist as glue ear; rarely infection spreads to the mastoid or brain." },
    { answer: "A young child with a cold, then acute earache, fever and a bulging red drum; or painless hearing loss and speech delay with a dull drum in glue ear." },
    { answer: "Otitis externa, referred pain from teeth or throat, a foreign body, bullous myringitis, and in a febrile infant other sources of infection such as the urine or meninges." },
    { answer: "Post-auricular swelling with a protruding ear, facial weakness, neck stiffness, drowsiness, vertigo, or a very young febrile infant." },
    { answer: "Relieve pain, expect recovery within days, reserve antibiotics for those most likely to benefit, and watch glue ear before intervening because most resolves." },
    { answer: "Discharge, age under two with both ears affected, systemic illness, immunocompromise, failure to improve in about three days, any complication, and for glue ear persistence beyond three months with hearing loss." },
  ],
  twist: {
    change: "Four days later the same girl is feverish and miserable, the ear sticks out, and the skin behind it is red, swollen and tender.",
    consequence: "This is acute mastoiditis. She needs same-day admission for intravenous antibiotics and ENT assessment, with imaging and surgery if she does not improve or an abscess has formed. Oral antibiotics at home are no longer appropriate.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a viral cold leads to a bulging, painful eardrum in a toddler.",
      prompt: "Start at the Eustachian tube.",
      keyPoints: ["Mucosal swelling and adenoids block the Eustachian tube", "Gas is absorbed, creating negative pressure and an effusion", "Nasopharyngeal bacteria infect the fluid", "Pus under pressure stretches the drum, causing pain and bulging"],
      model: "The cold swells the lining of the short, horizontal Eustachian tube, so the middle ear is no longer ventilated. Its air is absorbed, negative pressure draws in fluid, and bacteria from the nasopharynx infect it. Pus accumulates in the closed space and pushes the eardrum outwards, which is painful.",
      rule: "Blocked tube, trapped fluid, infected fluid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-year-old boy's teacher reports that he does not listen and his speech is unclear. He has had no pain or fever. Both eardrums are dull and retracted with visible bubbles behind them.",
      prompt: "What is the diagnosis and the usual first step?",
      keyPoints: ["Painless hearing loss in a school-age child", "Dull retracted drums with fluid", "Otitis media with effusion", "Hearing test and tympanometry, then active observation for about three months"],
      model: "Otitis media with effusion (glue ear). Arrange a hearing test and tympanometry and observe for about three months, because most effusions clear; persistent bilateral hearing loss is treated with grommets or hearing aids.",
      answerLabel: "Otitis media with effusion (glue ear)",
      rule: "Painless dull drum and poor hearing: glue ear.",
    },
    q3: {
      kind: "management",
      stem: "A 4-year-old has had left earache for one day after a cold. Temperature is 38.0 °C. She is playing and drinking. The left drum is red and bulging with no discharge; the right is normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Regular analgesia, with no antibiotic or a back-up prescription and safety-net advice", why: "Correct. She is well, the infection is unilateral with no discharge, and most cases settle in about three days." },
        { text: "Immediate oral amoxicillin", why: "Reserved for children who are systemically very unwell or at high risk; more often considered with discharge or under two with bilateral infection.", errorType: "threshold" },
        { text: "Topical antibiotic ear drops", why: "Treat otitis externa or a discharging perforation, not an intact drum.", errorType: "application" },
        { text: "Urgent ENT referral for grommets", why: "Grommets are for persistent glue ear or frequent recurrence, not a single acute episode.", errorType: "sequencing" },
        { text: "Oral decongestant and antihistamine", why: "Not shown to help and not advised.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pain relief is the main treatment. Antibiotics make little difference to symptoms in most children and commonly cause diarrhoea or rash.",
      rule: "Well child, one ear, no discharge: analgesia and safety net.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 2-year-old treated for an ear infection a week ago is now febrile and irritable. The left pinna is pushed forwards and downwards, with a red, tender, boggy swelling behind it.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute mastoiditis", why: "Correct. Post-auricular inflammation with a protruding ear after otitis media." },
        { text: "Otitis externa", why: "Canal pain and tragal tenderness; the pinna is not displaced by a swelling over the mastoid.", errorType: "discrimination" },
        { text: "Post-auricular lymphadenopathy", why: "A discrete mobile node does not push the ear forwards or make the child this unwell.", errorType: "discrimination" },
        { text: "Otitis media with effusion", why: "Painless, afebrile hearing loss.", errorType: "knowledge" },
        { text: "Mumps parotitis", why: "The swelling is in front of and below the ear, over the angle of the jaw.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Infection has spread into the mastoid air cells. It needs same-day admission, intravenous antibiotics and ENT review.",
      rule: "Ear pushed forwards with swelling behind it: mastoiditis.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 6-year-old is being assessed for suspected glue ear after a failed school hearing screen.",
      lead: "Which tympanometry result supports the diagnosis?",
      options: [
        { text: "A flat trace with normal ear canal volume", why: "Correct. Fluid stops the drum moving at any pressure (type B)." },
        { text: "A normal peak at atmospheric pressure", why: "A mobile drum with an air-filled middle ear (type A).", errorType: "knowledge" },
        { text: "A peak shifted to negative pressure", why: "Eustachian tube dysfunction without a full effusion (type C).", errorType: "discrimination" },
        { text: "A flat trace with a large ear canal volume", why: "Suggests a perforation or a patent grommet, as the probe measures the middle ear too.", errorType: "discrimination" },
        { text: "An abnormally tall peak", why: "A hypermobile drum, as with ossicular discontinuity.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Tympanometry measures drum compliance as canal pressure is varied; an effusion abolishes the peak while the canal volume stays normal.",
      rule: "Flat trace, normal volume: fluid.",
    },
  },
  levels: {
    "Viral cold in a young child": { beginner: "A young child catches a cold" },
    "Eustachian tube blocks": { beginner: "The ear's air tube blocks" },
    "Negative pressure and middle ear effusion": { beginner: "Fluid collects behind the eardrum" },
    "Bacterial infection: pus under pressure": { beginner: "Germs grow and pus builds up" },
    "Earache, fever and irritability": { beginner: "Earache, fever and crying" },
    "Red, bulging eardrum; discharge if it perforates": { beginner: "Red, bulging eardrum that may burst" },
    "Persisting effusion: flat tympanogram, conductive loss": { beginner: "Sticky fluid stays and dulls hearing" },
    "Mastoiditis, facial palsy and intracranial infection": { beginner: "Infection spreads to bone, nerve or brain" },
    "Hearing loss, speech delay and chronic ear disease": { beginner: "Poor hearing and slow speech" },
  },
  enquiry: {
    opening: "Ear infections are bacterial often enough that antibiotics seem the obvious answer, yet most children are advised to do without them.",
    questions: [
      {
        question: "Why do antibiotics make so little difference to most children with acute otitis media?",
        status: "established",
        answer: {
          beginner: "The body clears most ear infections on its own within a few days, so most children would have got better anyway. Antibiotics shorten the illness only a little for the average child, and they can cause tummy upset and rashes.",
          student: "Spontaneous resolution is the rule: many episodes are viral or mixed, and the immune response and reopening of the Eustachian tube clear the rest. Antibiotics do not reduce pain in the first day and give only a small average benefit later, balanced by diarrhoea, vomiting and rash. Benefit is concentrated in children with otorrhoea and in those under two with bilateral infection.",
          advanced: "Serious complications are too rare for trials to show whether routine antibiotics prevent them, so safety-netting carries the weight. Diagnostic uncertainty dilutes trial effects: studies that required a bulging drum for entry found larger benefits, which suggests part of the apparent ineffectiveness reflects treating children who did not have bacterial AOM.",
        },
        discriminate: "Comparing outcomes in trials with strict otoscopic entry criteria against those with loose criteria separates a true lack of drug effect from diagnostic dilution.",
        limits: "Trials largely exclude very young infants, immunocompromised children and those already seriously unwell, so the findings do not apply to them.",
        claims: ["ENT-OM-010", "ENT-OM-020"],
      },
    ],
  },
  sources: [S.ng91, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-OM-010", text: "Middle ear and Eustachian tube anatomy and function in children; the sequence from viral infection through tube obstruction, effusion and bacterial infection; usual organisms and risk factors; clinical and otoscopic features of acute otitis media and otitis media with effusion; perforation; complications including mastoiditis, facial palsy and intracranial infection; effects of prolonged hearing loss; and the natural history and evidence on antibiotic benefit. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-OM-001", text: "NG91: acute otitis media is self-limiting (about 3 days, up to 1 week); regular paracetamol or ibuprofen; consider phenazone with lidocaine eardrops if no immediate antibiotic and no perforation or discharge. Most children: no antibiotic or back-up prescription (use if no improvement in 3 days). Otorrhoea, or under 2 with bilateral infection: consider no, back-up or immediate antibiotic. Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or complications such as mastoiditis. Amoxicillin 5 to 7 days first choice; clarithromycin if allergic (erythromycin in pregnancy). Decongestants and antihistamines do not help.", source: "nice-ng91", locator: "Recommendations 1.1.3 to 1.1.14, 1.2.1 (table 1)", review: "unreviewed" },
    { id: "ENT-OM-020", text: "Glue ear management and grommets (NICE NG233 not read); tympanometry; ear swabs; imaging for complications; ENT referral for recurrent disease; mastoid surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
