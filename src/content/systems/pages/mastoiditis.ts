import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute mastoiditis. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const mastoiditis: TopicPage = {
  slug: "mastoiditis",
  vignette: {
    text:
      "A 2-year-old girl has had a cold for a week and three days of right ear pain with fever. Today her father noticed that the right ear sticks out further than the left. She is miserable, with a temperature of 39.2 °C. Behind the right ear the skin is red, swollen and very tender, the crease behind the ear has gone, and the ear is pushed forwards and downwards. The eardrum is red and bulging. Pulling the ear itself does not make her cry more than touching the bone behind it.",
    question: "Where has the infection gone, and why can this not be managed with oral antibiotics at home?",
    reveal:
      "Acute mastoiditis. Infection has spread from the middle ear into the air cells of the mastoid bone behind it. Pus is trapped under pressure in bone that lies next to the facial nerve, the inner ear, a large venous sinus and the brain. She needs same-day hospital admission, intravenous antibiotics and ear, nose and throat review, with drainage through the eardrum or the bone if she does not improve quickly or an abscess has formed.",
  },
  summary: {
    beginner:
      "The mastoid is the bony lump behind the ear. It is full of small air spaces that connect with the middle ear. If a middle ear infection spreads into them, pus gets trapped in the bone. The area behind the ear becomes red, swollen and painful and the ear is pushed forward. It is uncommon but serious, because the brain is close by, and it needs hospital treatment with antibiotics into a vein.",
    student:
      "Acute mastoiditis is suppurative infection of the mastoid air cells, almost always a complication of acute otitis media (AOM) and most common in young children. Features: fever, otalgia, post-auricular erythema, swelling and tenderness, loss of the post-auricular sulcus, and a pinna displaced forwards and downwards, with a bulging or perforated eardrum. It is a clinical diagnosis. Management is emergency admission under ear, nose and throat (ENT) surgery, intravenous broad-spectrum antibiotics, and contrast-enhanced computed tomography (CT) of the temporal bones when a complication is suspected or there is no early improvement. Myringotomy with or without a grommet, or cortical mastoidectomy, drains pus that does not settle. Complications are extracranial (subperiosteal abscess, facial nerve palsy, labyrinthitis) and intracranial (meningitis, abscess, sigmoid sinus thrombosis).",
    advanced:
      "Some mucosal inflammation of the mastoid accompanies every AOM because the spaces are continuous; clinical mastoiditis begins when the aditus is blocked by oedematous mucosa and granulation, converting the mastoid into a closed abscess. Acidosis, pressure and osteoclast activity then break down the bony septa (coalescent mastoiditis). Prior oral antibiotics can produce a masked form with little fever or swelling but continuing bone disease. In an adult or older child, or with recurrent episodes, an underlying cholesteatoma should be sought.",
  },
  normal: {
    beginner: "Behind the eardrum is an air-filled space, the middle ear. It opens backwards into a honeycomb of small air spaces inside the mastoid bone. Both are lined by the same thin moist lining and are kept aired through the tube to the back of the nose.",
    student:
      "The mastoid air cells communicate with the middle ear through the aditus to the mastoid antrum and are ventilated by the Eustachian tube. Thin bone separates them from the middle and posterior cranial fossae, the sigmoid sinus, the facial nerve canal and the labyrinth.",
    advanced: "Pneumatisation develops through childhood; the antrum is present at birth, and in infants the thin lateral cortex lets pus track outwards early.",
  },
  keyPoints: [
    "A complication of acute otitis media, mostly in young children.",
    "Red, tender swelling behind the ear with the pinna pushed forwards and down.",
    "Clinical diagnosis; CT is for suspected complications or failure to improve.",
    "Emergency admission, intravenous antibiotics and ENT review.",
    "No early improvement or an abscess: surgical drainage.",
    "Headache, drowsiness, facial weakness or vertigo suggest spread.",
  ],
  mechanism: [
    {
      id: "aom",
      kind: "trigger",
      label: "Acute otitis media (less often cholesteatoma)",
      why: {
        beginner: "A middle ear infection is the usual starting point. Occasionally a pocket of trapped skin in the ear is the source.",
        student: "Typical organisms are those of AOM, especially Streptococcus pneumoniae; also Streptococcus pyogenes, Staphylococcus aureus and Haemophilus influenzae.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Infection spreads through the aditus into the mastoid air cells",
      from: [{ id: "aom", verb: "extends backwards, so", type: "causes" }],
      why: {
        beginner: "The middle ear and the mastoid spaces are joined, so infection in one reaches the other.",
        student: "The mucosa is continuous, so mastoid mucosal inflammation accompanies AOM and usually resolves with it.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "trapped",
      kind: "process",
      label: "Swollen mucosa blocks drainage and pus collects under pressure",
      from: [{ id: "spread", verb: "is followed by", type: "causes" }],
      predict: "The only exit from the mastoid is a narrow passage lined with swollen mucosa. What happens to the pus?",
      why: {
        beginner: "The narrow doorway back to the middle ear swells shut. Pus cannot escape and pressure builds inside the bone.",
        student: "Obstruction of the aditus turns the mastoid into a closed cavity. Antibiotic penetration is poor and pressure rises.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "osteitis",
      kind: "process",
      label: "Osteitis destroys the bony septa (coalescent mastoiditis)",
      from: [{ id: "trapped", verb: "erodes bone, causing", type: "causes" }],
      why: {
        beginner: "The trapped infection eats into the thin walls between the air spaces and they merge into one pus-filled cavity.",
        student: "Pressure, local acidosis and osteoclastic resorption break down the septa and then the cortex.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "swelling",
      kind: "sign",
      label: "Post-auricular redness, swelling and tenderness; pinna pushed forwards and down",
      from: [{ id: "osteitis", verb: "inflames the overlying periosteum, seen as", type: "reveals" }],
      why: {
        beginner: "The inflammation reaches the surface of the bone, so the skin behind the ear swells and the ear is pushed out.",
        student: "Periostitis and oedema obliterate the post-auricular sulcus. A fluctuant swelling means a subperiosteal abscess.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Ear pain, fever and an unwell, irritable child",
      from: [{ id: "trapped", verb: "causes", type: "causes" }],
      why: {
        beginner: "Pus under pressure hurts and the body responds with fever.",
        student: "Persisting or returning otalgia and fever after AOM, sometimes with otorrhoea, should prompt examination behind the ear.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised white cells and CRP; CT shows opacified air cells and bone erosion",
      from: [{ id: "osteitis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the body fighting infection, and a scan shows the air spaces filled in and the bone damaged.",
        student: "Fluid in the mastoid on imaging is common in simple AOM; loss of septa, cortical erosion or a rim-enhancing collection is what defines disease needing drainage.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "extracranial",
      kind: "complication",
      label: "Subperiosteal abscess, facial nerve palsy, labyrinthitis",
      from: [{ id: "osteitis", verb: "can break outwards or into neighbouring structures, causing", type: "risk" }],
      why: {
        beginner: "Pus can collect under the skin behind the ear, or the infection can reach the nerve that moves the face or the inner ear.",
        student: "Lateral spread gives a subperiosteal abscess; spread through the mastoid tip into the neck is a Bezold abscess; medial spread involves the facial canal and labyrinth.",
      },
      claims: ["ENT-MAS-010"],
    },
    {
      id: "intracranial",
      kind: "complication",
      label: "Meningitis, intracranial abscess, sigmoid sinus thrombosis",
      from: [{ id: "osteitis", verb: "can spread inwards, causing", type: "risk" }],
      why: {
        beginner: "Only thin bone separates the mastoid from the coverings of the brain and a large vein, so infection can reach them.",
        student: "Spread is by bone erosion or thrombophlebitis of emissary veins: extradural or subdural collections, temporal lobe or cerebellar abscess, and venous sinus thrombosis.",
      },
      claims: ["ENT-MAS-010"],
    },
  ],
  mindMap: [
    { label: "Recognition", items: ["Recent or current otitis media", "Fever and otalgia", "Post-auricular swelling and tenderness", "Lost post-auricular sulcus", "Protruding pinna", "Bulging or discharging eardrum"] },
    { label: "Look-alikes", items: ["Otitis externa with post-auricular node", "Cellulitis or perichondritis of the pinna", "Post-auricular lymphadenitis", "Infected sebaceous cyst", "Mumps"] },
    { label: "Extracranial spread", items: ["Subperiosteal abscess", "Bezold abscess in the neck", "Facial nerve palsy", "Labyrinthitis", "Petrositis"] },
    { label: "Intracranial spread", items: ["Meningitis", "Extradural or subdural abscess", "Brain abscess", "Sigmoid sinus thrombosis"] },
    { label: "Treatment", items: ["Admission", "Intravenous antibiotics", "Analgesia and fluids", "Myringotomy with or without grommet", "Abscess drainage", "Cortical mastoidectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Ear pain that persists or returns after an ear infection", node: "systemic", presents: ["painful-ear"] },
      { text: "Fever, irritability, poor feeding", node: "systemic", presents: ["fever", "the-sick-child"] },
      { text: "Discharge from the ear", node: "aom", presents: ["ear-and-nasal-discharge"] },
      { text: "Reduced hearing on that side", node: "aom", presents: ["hearing-loss"] },
      { text: "Headache, drowsiness, neck stiffness, facial weakness or vertigo: suspect a complication", node: "intracranial", presents: ["headache", "facial-weakness"] },
    ],
    signs: [
      { text: "Redness, swelling and bony tenderness behind the ear with loss of the post-auricular sulcus", node: "swelling" },
      { text: "Pinna displaced forwards and downwards", node: "swelling" },
      { text: "Red bulging eardrum, or perforation with pus; sagging of the posterior canal wall", node: "aom" },
      { text: "Fluctuant swelling behind the ear: subperiosteal abscess", node: "extracranial" },
    ],
    labs: [
      { text: "Raised white cell count and C-reactive protein (CRP)", node: "bloods" },
      { text: "Culture of ear discharge or operative pus guides antibiotics", node: "aom" },
      { text: "Contrast CT: opacified mastoid, loss of septa, cortical erosion, collections", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination: otoscopy, inspection and palpation behind the ear, cranial nerves, neck stiffness and conscious level",
        shows: {
          beginner: "The doctor can usually make the diagnosis by looking at and feeling behind the ear and looking at the eardrum.",
          student: "Mastoiditis is diagnosed clinically. Document facial nerve function and look for meningism and focal signs.",
        },
        node: "swelling",
        claims: ["ENT-MAS-020"],
      },
      { test: "Full blood count, CRP, blood culture if febrile, and a swab of any ear discharge", shows: "Inflammatory response and the organism.", node: "bloods", claims: ["ENT-MAS-020"] },
    ],
    confirmatory: [
      { test: "Contrast-enhanced CT of the temporal bones and head", shows: "Requested when a subperiosteal abscess or intracranial complication is suspected, or there is no improvement after about 24 to 48 hours of intravenous antibiotics; shows bone destruction and collections.", node: "bloods", claims: ["ENT-MAS-020"] },
    ],
    definitive: [
      { test: "MRI with venography when intracranial spread or venous sinus thrombosis is suspected", shows: "Better than CT for meningeal, parenchymal and venous disease.", node: "intracranial", claims: ["ENT-MAS-020"] },
      { test: "Culture of pus obtained at myringotomy or mastoidectomy", shows: "Identifies the organism and sensitivities so that antibiotics can be narrowed.", node: "trapped", claims: ["ENT-MAS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency same-day admission under ENT (with paediatrics for a child); assess for sepsis and intracranial complications", claims: ["ENT-MAS-001", "ENT-MAS-020"] },
      { action: "Intravenous broad-spectrum antibiotics according to local policy, started promptly; analgesia, antipyretic and fluids", claims: ["ENT-MAS-020"] },
    ],
    firstLine: [
      { action: "Continue intravenous antibiotics with close review of fever, pain, swelling and neurological state; adjust to cultures", claims: ["ENT-MAS-020"] },
      { action: "Myringotomy, with or without a grommet, to drain the middle ear and obtain pus for culture where the eardrum is intact", claims: ["ENT-MAS-020"] },
    ],
    definitive: [
      { action: "Incision and drainage of a subperiosteal abscess and cortical mastoidectomy when there is an abscess, bone destruction or no improvement on antibiotics", claims: ["ENT-MAS-020"] },
      { action: "Complete the course with oral antibiotics once improving; check hearing after recovery and look for cholesteatoma in recurrent or atypical cases", claims: ["ENT-MAS-020"] },
    ],
    escalation: [
      { action: "Reduced consciousness, seizures, focal signs or meningism: urgent imaging and joint care with neurosurgery; sinus thrombosis is managed with specialists", claims: ["ENT-MAS-020"] },
      { action: "Facial nerve palsy or labyrinthitis complicating mastoiditis: urgent surgical drainage is considered", claims: ["ENT-MAS-020"] },
    ],
  },
  reasoning: [
    { answer: "The mastoid air cells open into the middle ear and share its lining and ventilation; thin bone separates them from the brain, sigmoid sinus, facial nerve and inner ear." },
    { answer: "Infection from acute otitis media spreads into the mastoid, the outlet swells shut, and pus is trapped in bone." },
    { answer: "Pressure and osteitis destroy the septa and cortex, so pus tracks outwards under the periosteum, into the neck, or inwards to the cranial cavity." },
    { answer: "A febrile child with ear pain, a tender red swelling behind the ear, a lost sulcus and a protruding pinna, with an abnormal eardrum." },
    { answer: "Otitis externa with a reactive post-auricular node, cellulitis or perichondritis of the pinna, lymphadenitis, an infected cyst, and mumps." },
    { answer: "Headache, drowsiness, neck stiffness, seizures, facial weakness, vertigo, a fluctuant swelling, or sepsis." },
    { answer: "Trapped pus in bone needs high antibiotic levels and, if it does not settle, drainage: admission, intravenous antibiotics, then myringotomy or mastoidectomy." },
    { answer: "Any complication or failure to improve within a day or two leads to imaging and surgery; recurrence or an adult patient prompts a search for cholesteatoma." },
  ],
  twist: {
    change: "The same child has a red swollen ear and tenderness, but moving the pinna and pressing the tragus cause most of the pain, the ear canal is swollen and full of debris, the crease behind the ear is preserved and there is a small mobile tender lump behind the ear.",
    consequence: "This is otitis externa with a reactive post-auricular lymph node. The preserved sulcus and pain on moving the pinna point to the canal, and it is treated with topical therapy and analgesia. If the eardrum cannot be seen and doubt remains, same-day ENT assessment is still safer than assuming.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an ordinary middle ear infection becomes an abscess in the mastoid bone.",
      prompt: "Follow the pus from the middle ear and ask what stops it draining.",
      keyPoints: ["Mastoid air cells are continuous with the middle ear", "Swollen mucosa blocks the aditus", "Pus is trapped under pressure", "Osteitis destroys septa and cortex", "Pus tracks to the periosteum or intracranially"],
      model: "The mastoid air cells open into the middle ear, so infection spreads into them. When swollen mucosa blocks the narrow connecting passage the mastoid becomes a closed cavity. Trapped pus under pressure causes osteitis, which destroys the bony partitions and then the outer or inner cortex, so pus reaches the periosteum behind the ear or the structures inside the skull.",
      rule: "Trapped pus in bone finds its own way out.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old treated for an ear infection a week ago has fever again. The left ear protrudes, the crease behind it is lost and the bone there is red and tender.",
      prompt: "What is the diagnosis and what should happen today?",
      keyPoints: ["Recent acute otitis media", "Post-auricular swelling with lost sulcus", "Protruding pinna", "Emergency admission for intravenous antibiotics and ENT review"],
      model: "Acute mastoiditis. Arrange emergency hospital admission for intravenous antibiotics and ENT assessment.",
      answerLabel: "Acute mastoiditis",
      rule: "Ear sticking out after otitis media: admit.",
    },
    q3: {
      kind: "management",
      stem: "A 4-year-old has fever, a bulging right eardrum and a tender red swelling behind the right ear with a protruding pinna. She is alert with no neurological signs.",
      lead: "What is the most appropriate initial management?",
      options: [
        { text: "Emergency admission for intravenous antibiotics and ENT review", why: "Correct. Mastoiditis is treated in hospital because of the risk of spread and the possible need for drainage." },
        { text: "Oral amoxicillin and review in 48 hours", why: "Appropriate for some acute otitis media, not for mastoiditis.", errorType: "application" },
        { text: "Topical antibiotic and corticosteroid ear drops", why: "Treats otitis externa.", errorType: "discrimination" },
        { text: "Routine ENT outpatient referral", why: "Delay risks intracranial complications.", errorType: "sequencing" },
        { text: "Analgesia only, as most ear infections settle", why: "True of otitis media, not of its suppurative complications.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Post-auricular signs after otitis media mean infection in bone. This needs intravenous antibiotics and surgical review the same day.",
      rule: "Mastoiditis is an inpatient diagnosis.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 5-year-old admitted with mastoiditis has had intravenous antibiotics for 48 hours. She still has fever and the swelling behind the ear is now fluctuant.",
      lead: "Which investigation is most appropriate next?",
      options: [
        { text: "Contrast-enhanced CT of the temporal bones and head", why: "Correct. It defines a subperiosteal abscess, bone destruction and intracranial spread before surgery." },
        { text: "Plain mastoid X-ray", why: "Insensitive and does not show collections.", errorType: "knowledge" },
        { text: "Tympanometry", why: "Shows middle ear fluid, which is already known.", errorType: "application" },
        { text: "Pure tone audiometry", why: "Useful after recovery, not for an abscess.", errorType: "sequencing" },
        { text: "Repeat CRP in a further 48 hours", why: "Delays drainage of an abscess.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Failure to improve or a fluctuant swelling suggests an abscess. Cross-sectional imaging guides drainage and mastoidectomy.",
      rule: "Not better in two days: image and drain.",
    },
    q5: {
      kind: "discrimination",
      stem: "An 8-year-old who swims daily has a painful right ear. There is a tender lump behind the ear.",
      lead: "Which finding most favours otitis externa over mastoiditis?",
      options: [
        { text: "Severe pain on moving the pinna, with a preserved crease behind the ear", why: "Correct. Canal skin inflammation hurts on traction, and the sulcus is kept because the bone is not involved." },
        { text: "A pinna pushed forwards and downwards", why: "Typical of mastoiditis.", errorType: "discrimination" },
        { text: "A red bulging eardrum", why: "Indicates acute otitis media, the precursor of mastoiditis.", errorType: "discrimination" },
        { text: "High fever with a recent cold", why: "More in keeping with otitis media and mastoiditis.", errorType: "reading" },
        { text: "Boggy swelling over the mastoid bone", why: "Suggests periostitis or a subperiosteal abscess.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Both can give a swelling behind the ear. Tragal and pinna tenderness with an intact sulcus localise to the canal; bony tenderness with a lost sulcus localises to the mastoid.",
      rule: "Pinna pain: canal. Bone pain and lost crease: mastoid.",
    },
  },
  levels: {
    "Acute otitis media (less often cholesteatoma)": { beginner: "A middle ear infection" },
    "Infection spreads through the aditus into the mastoid air cells": { beginner: "Infection reaches the air spaces in the bone behind the ear" },
    "Swollen mucosa blocks drainage and pus collects under pressure": { beginner: "Pus is trapped inside the bone" },
    "Osteitis destroys the bony septa (coalescent mastoiditis)": { beginner: "The infection eats into the bone" },
    "Post-auricular redness, swelling and tenderness; pinna pushed forwards and down": { beginner: "Red, sore swelling behind the ear; the ear sticks out" },
    "Ear pain, fever and an unwell, irritable child": { beginner: "Earache, fever and a miserable child" },
    "Raised white cells and CRP; CT shows opacified air cells and bone erosion": { beginner: "Blood tests and a scan show the infection" },
    "Subperiosteal abscess, facial nerve palsy, labyrinthitis": { beginner: "Abscess behind the ear, weak face or spinning" },
    "Meningitis, intracranial abscess, sigmoid sinus thrombosis": { beginner: "Spread to the brain's coverings, the brain or a large vein" },
  },
  enquiry: {
    opening: "Most children with otitis media have fluid in the mastoid on a scan, yet very few develop mastoiditis.",
    questions: [
      {
        question: "Does giving fewer antibiotics for acute otitis media lead to more mastoiditis?",
        status: "debated",
        answer: {
          beginner: "Most ear infections get better without antibiotics, so doctors now often wait. Mastoiditis is rare either way. Antibiotics probably prevent a few cases, but a very large number of children would have to be treated to prevent one, and some children get mastoiditis despite antibiotics.",
          student: "Antibiotics for AOM appear to lower the risk of mastoiditis, but the absolute risk is so small that thousands of courses would be needed to prevent one case, and a substantial share of children with mastoiditis had already received antibiotics or had no preceding diagnosed AOM. This underlies the policy of selective or delayed prescribing with clear safety-net advice.",
          advanced: "The evidence is observational: randomised trials of AOM treatment are far too small to count so rare an outcome, and database studies are confounded by which children are prescribed for and by changing vaccination and coding. Pneumococcal conjugate vaccination has shifted serotypes without removing the disease.",
        },
        discriminate: "Comparing mastoiditis admissions over time between populations with different prescribing rates but similar vaccination coverage would help separate the effect of prescribing from the effect of vaccines and case-mix.",
        limits: "Rare outcomes need very large linked datasets, and these cannot record how unwell a child looked when the prescribing decision was made.",
        claims: ["ENT-MAS-010"],
      },
    ],
  },
  sources: [S.ng91, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-MAS-010", text: "Anatomy of the mastoid air cells and their relations; spread from acute otitis media, aditus obstruction, coalescent osteitis and routes of extracranial and intracranial spread; typical organisms; clinical features and differential diagnosis including otitis externa; association with cholesteatoma; masked mastoiditis; observational evidence on antibiotic prescribing for otitis media and mastoiditis risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-MAS-001", text: "NG91: acute otitis media is self-limiting (about 3 days, up to 1 week); regular paracetamol or ibuprofen; consider phenazone with lidocaine eardrops if no immediate antibiotic and no perforation or discharge. Most children: no antibiotic or back-up prescription (use if no improvement in 3 days). Otorrhoea, or under 2 with bilateral infection: consider no, back-up or immediate antibiotic. Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or complications such as mastoiditis. Amoxicillin 5 to 7 days first choice; clarithromycin if allergic (erythromycin in pregnancy). Decongestants and antihistamines do not help.", source: "nice-ng91", locator: "Recommendations 1.1.3 to 1.1.14, 1.2.1 (table 1)", review: "unreviewed" },
    { id: "ENT-MAS-020", text: "Clinical diagnosis; blood tests and cultures; contrast CT for suspected complications or no improvement after about 24 to 48 hours; MRI for intracranial or venous complications; emergency admission under ENT with intravenous broad-spectrum antibiotics; myringotomy with or without grommet; abscess drainage and cortical mastoidectomy; neurosurgical involvement for intracranial spread; follow-up hearing assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
