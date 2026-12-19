import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Periorbital (preseptal) and orbital cellulitis. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const periorbitalAndOrbitalCellulitis: TopicPage = {
  slug: "periorbital-and-orbital-cellulitis",
  vignette: {
    text:
      "A 7-year-old boy has had a blocked nose and thick nasal discharge for a week. Over the past day his right eyelids have become red and so swollen that the eye is nearly closed. He has a temperature of 38.9 °C. When the lids are gently opened, the eye is pushed forward, he cries when asked to look up or to the side, and he says he sees two of his mother's face.",
    question: "Which findings show that this is more than an infection of the eyelid, and why does that matter?",
    reveal:
      "Orbital cellulitis. Proptosis, painful limited eye movements and double vision show that infection lies behind the orbital septum, inside the bony socket, most likely spread from the ethmoid sinus. Pressure in the socket can damage the optic nerve, and infection can spread to the brain. He needs emergency admission, intravenous antibiotics, imaging of the orbits and sinuses, and joint care from ophthalmology and ear, nose and throat (ENT) surgeons.",
  },
  summary: {
    beginner:
      "A thin sheet of tissue called the orbital septum separates the eyelids from the eye socket. Infection in front of it (periorbital or preseptal cellulitis) gives a red, swollen eyelid but the eye itself works normally. Infection behind it (orbital cellulitis) is inside the socket: the eye bulges, hurts to move and sight is at risk. The second is an emergency.",
    student:
      "Periorbital (preseptal) cellulitis is infection of the eyelid and skin anterior to the orbital septum, from a skin break, insect bite, eyelid lesion or sinusitis; it is commoner in children. Orbital (postseptal) cellulitis is infection of fat and muscle within the orbit, usually spread from ethmoid sinusitis. Both cause lid swelling, erythema and fever. Orbital features: proptosis, painful and restricted eye movements, diplopia, chemosis, reduced acuity, reduced colour vision and a relative afferent pupillary defect (RAPD). Organisms: Staphylococcus aureus, streptococci and Haemophilus influenzae. Orbital cellulitis: admit, intravenous antibiotics, contrast computed tomography (CT) of orbits and sinuses, ophthalmology and ENT review, and drainage of any abscess. Complications: subperiosteal or orbital abscess, optic nerve damage, cavernous sinus thrombosis, meningitis and brain abscess.",
    advanced:
      "The septum is a barrier, not a guarantee: preseptal infection in a young child can progress, and a child who cannot be examined properly because the lids will not open has to be managed as orbital until shown otherwise. The orbit is a closed cone, so a modest rise in volume produces a compartment syndrome with ischaemia of the optic nerve. In people with diabetes or immunosuppression, invasive fungal sinus disease can mimic bacterial orbital cellulitis and progresses despite antibiotics.",
  },
  normal: {
    beginner: "The eye sits in a bony socket padded with fat and moved by six small muscles. The eyelids are sealed off from the socket by a thin fibrous sheet.",
    student:
      "The orbital septum runs from the orbital rim periosteum to the tarsal plates and separates the preseptal eyelid tissues from the orbital contents. The medial orbital wall (lamina papyracea of the ethmoid) is paper thin and shares venous drainage with the sinuses.",
    advanced: "Orbital veins have no valves and communicate with the cavernous sinus and facial veins, which gives infection a route in both directions.",
  },
  keyPoints: [
    "Eyelid swelling with a normal eye behind it: preseptal. Any sign in the eye itself: orbital.",
    "Orbital signs: proptosis, painful or limited eye movements, diplopia, reduced acuity or colour vision, RAPD.",
    "Orbital cellulitis usually comes from ethmoid sinusitis.",
    "Orbital cellulitis is an emergency: admit, intravenous antibiotics, CT, ophthalmology and ENT.",
    "If the eye cannot be examined, treat as orbital.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Sinusitis, eyelid skin break, bite, stye or trauma",
      why: {
        beginner: "Bacteria get in through broken skin on the eyelid or spread from an infected sinus next to the eye.",
        student: "Preseptal: local skin trauma, insect bite, infected chalazion or hordeolum, dacryocystitis, or upper respiratory infection. Orbital: mostly ethmoid sinusitis; also penetrating injury, surgery and dental infection.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "preseptal",
      kind: "process",
      label: "Infection in front of the orbital septum",
      from: [{ id: "source", verb: "seeds", type: "causes" }],
      why: {
        beginner: "The loose eyelid skin swells easily, so the lid becomes red, puffy and tender.",
        student: "Cellulitis of the lid skin and subcutaneous tissue; the septum holds it out of the orbit, so the globe, its movements and vision are normal.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "postseptal",
      kind: "process",
      label: "Infection spreads behind the septum into the orbit",
      from: [
        { id: "source", verb: "from the ethmoid sinus crosses thin bone to cause", type: "causes" },
        { id: "preseptal", verb: "occasionally extends to", type: "risk" },
      ],
      predict: "The socket is a rigid cone of bone, open only at the front. What will swelling inside it do to the eye and its muscles?",
      why: {
        beginner: "Infection from the sinus passes through the paper-thin bone beside the eye and inflames the fat and muscles in the socket.",
        student: "Spread through the lamina papyracea or along valveless veins gives cellulitis of orbital fat and extraocular muscles, often starting as a subperiosteal collection on the medial wall.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Swelling and pressure in the bony orbit",
      from: [{ id: "postseptal", verb: "in a closed space raises", type: "causes" }],
      why: {
        beginner: "The swollen tissue has nowhere to go except forwards.",
        student: "Oedema and pus raise orbital pressure, displace the globe and inflame the muscles; perfusion of the optic nerve is threatened.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "lid",
      kind: "sign",
      label: "Red, swollen, tender eyelid and fever",
      from: [
        { id: "preseptal", verb: "shows as", type: "reveals" },
        { id: "postseptal", verb: "also shows as", type: "reveals" },
      ],
      why: {
        beginner: "Both kinds look similar from the outside, which is why the eye behind the lid has to be examined.",
        student: "Unilateral lid erythema, oedema and warmth, with fever and malaise; it does not tell the two conditions apart.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "proptosis",
      kind: "sign",
      label: "Proptosis and painful, limited eye movements",
      from: [{ id: "pressure", verb: "pushes the eye forward and inflames the muscles, causing", type: "causes" }],
      why: {
        beginner: "The eye bulges, hurts to move and cannot move fully, so the person sees double.",
        student: "Proptosis, ophthalmoplegia with pain on movement, diplopia and chemosis: the signs that separate orbital from preseptal disease.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "nerve",
      kind: "sign",
      label: "Reduced acuity, colour vision and RAPD",
      from: [{ id: "pressure", verb: "compresses the optic nerve, causing", type: "causes" }],
      why: {
        beginner: "Dimmer, washed-out vision means the nerve of sight is being squeezed and sight could be lost.",
        student: "Loss of red colour saturation and a relative afferent pupillary defect are early signs of optic nerve compromise and call for urgent decompression or drainage.",
      },
      claims: ["EYE-POC-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Raised inflammatory markers; CT shows orbital disease",
      from: [{ id: "postseptal", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show infection and a scan shows where it is and whether there is a pocket of pus.",
        student: "Raised white cell count and C-reactive protein (CRP). Contrast CT of orbits and sinuses shows sinus opacification, orbital fat stranding and any subperiosteal or orbital abscess.",
      },
      claims: ["EYE-POC-010", "EYE-POC-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Abscess, blindness, intracranial spread",
      from: [{ id: "pressure", verb: "if untreated progresses to", type: "risk" }],
      why: {
        beginner: "Pus can collect in the socket, sight can be lost, and the infection can reach the brain.",
        student: "Subperiosteal and orbital abscess, compressive optic neuropathy, cavernous sinus thrombosis, meningitis, and subdural or brain abscess.",
      },
      claims: ["EYE-POC-010"],
    },
  ],
  mindMap: [
    { label: "Sources", items: ["Ethmoid sinusitis", "Skin break or insect bite", "Stye or chalazion", "Dacryocystitis", "Trauma or surgery", "Dental infection"] },
    { label: "Organisms", items: ["Staphylococcus aureus", "Streptococcus pneumoniae", "Streptococcus pyogenes", "Haemophilus influenzae", "Anaerobes", "Fungi if immunosuppressed"] },
    { label: "Orbital signs", items: ["Proptosis", "Painful eye movements", "Ophthalmoplegia and diplopia", "Chemosis", "Reduced acuity", "Reduced colour vision", "RAPD"] },
    { label: "Mimics", items: ["Allergic lid swelling", "Conjunctivitis", "Thyroid eye disease", "Orbital tumour in a child", "Herpes zoster ophthalmicus"] },
    { label: "Complications", items: ["Subperiosteal abscess", "Optic neuropathy", "Cavernous sinus thrombosis", "Meningitis", "Brain abscess"] },
  ],
  presentation: {
    symptoms: [
      { text: "Swollen, red, painful eyelid on one side", node: "lid", presents: ["facial-periorbital-swelling", "red-eye"] },
      { text: "Fever and feeling unwell", node: "lid", presents: ["fever"] },
      { text: "Pain on moving the eye", node: "proptosis", presents: ["eye-pain-discomfort"] },
      { text: "Double vision", node: "proptosis", presents: ["diplopia"] },
      { text: "Blurred or dim vision", node: "nerve", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Recent cold, blocked nose or facial pain", node: "source", presents: ["nasal-obstruction"] },
    ],
    signs: [
      { text: "Lid erythema and oedema with a white, mobile eye and normal vision: preseptal", node: "preseptal", claims: ["EYE-POC-010"] },
      { text: "Proptosis, restricted painful movements and chemosis: orbital", node: "proptosis", claims: ["EYE-POC-010"] },
      { text: "Reduced acuity, red desaturation or RAPD: optic nerve at risk", node: "nerve" },
      { text: "Headache, drowsiness, neck stiffness or cranial nerve palsies: intracranial spread", node: "spread", presents: ["headache"] },
    ],
    labs: [
      { text: "Raised white cell count and CRP", node: "imaging" },
      { text: "CT: sinus opacification, orbital fat stranding, subperiosteal collection", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of the eye behind the lid: acuity, colour vision, pupils, eye movements, proptosis",
        shows: {
          beginner: "Tells an eyelid infection from an infection in the socket. Every one of these should be normal in an eyelid infection.",
          student: "Any orbital sign makes the diagnosis orbital cellulitis. Repeat the checks regularly, because optic nerve compromise can develop over hours.",
        },
        node: "proptosis",
        claims: ["EYE-POC-020"],
      },
      { test: "Temperature and observations, FBC, CRP; blood cultures if febrile or unwell", shows: "Systemic response and, sometimes, the organism.", node: "imaging", claims: ["EYE-POC-020"] },
    ],
    confirmatory: [
      { test: "Contrast CT of the orbits, sinuses and brain when orbital cellulitis is suspected, the eye cannot be examined, or there is no improvement on treatment", shows: "Postseptal inflammation, the sinus source, abscess and intracranial extension.", node: "imaging", claims: ["EYE-POC-020"] },
    ],
    definitive: [
      { test: "Culture of pus from surgical drainage, with swabs of any discharge", shows: "The organism and its sensitivities, to narrow antibiotic treatment.", node: "spread", claims: ["EYE-POC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected orbital cellulitis: emergency hospital admission, intravenous broad-spectrum antibiotics by local guideline without waiting for imaging, and urgent ophthalmology and ENT review", claims: ["EYE-POC-001", "EYE-POC-020"] },
      { action: "Regular checks of acuity, colour vision and pupils while in hospital", claims: ["EYE-POC-020"] },
    ],
    firstLine: [
      { action: "Preseptal cellulitis in a well adult or older child with a fully examinable, normal eye: oral antibiotics (co-amoxiclav is commonly used) with review within a day or two and clear advice to return if the eye or vision changes", claims: ["EYE-POC-020"] },
      { action: "Preseptal cellulitis in a young child, or anyone systemically unwell: same-day referral to hospital, with a low threshold for admission and intravenous antibiotics", claims: ["EYE-POC-020"] },
    ],
    definitive: [
      { action: "Surgical drainage of a subperiosteal or orbital abscess and of the infected sinuses when there is an abscess, optic nerve compromise or failure to improve on antibiotics", claims: ["EYE-POC-020"] },
    ],
    escalation: [
      { action: "Reduced consciousness, seizures, neck stiffness or cranial nerve palsies: urgent imaging of the brain and neurosurgical involvement; consider fungal infection in diabetes or immunosuppression", claims: ["EYE-POC-020"] },
    ],
  },
  reasoning: [
    { answer: "The orbital septum separates the eyelid from the socket, which holds the eye, its muscles and the optic nerve inside rigid bone next to the sinuses." },
    { answer: "Bacteria infect the lid in front of the septum, or spread from the ethmoid sinus through thin bone into the orbit behind it." },
    { answer: "Preseptal infection swells only the lid. Orbital infection raises pressure in the socket, pushing the eye forward, limiting its muscles and threatening the optic nerve." },
    { answer: "A red swollen lid with fever in both; proptosis, painful limited movements, diplopia and reduced vision only in orbital cellulitis." },
    { answer: "Allergic or insect-bite swelling, conjunctivitis, stye, dacryocystitis, thyroid eye disease and, in children, an orbital tumour." },
    { answer: "Any orbital sign, any fall in acuity or colour vision, an eye that cannot be examined, or signs of intracranial spread." },
    { answer: "Decide which side of the septum the infection is on. Preseptal can often have oral antibiotics with early review; orbital needs admission, intravenous antibiotics, imaging and surgeons." },
    { answer: "An abscess, optic nerve signs or no improvement moves treatment to surgical drainage; a young or unwell child moves preseptal disease into hospital." },
  ],
  twist: {
    change: "The same swollen red lid is seen in a 30-year-old woman after a mosquito bite. Her temperature is normal, the eye is white, it moves fully without pain, and acuity and colour vision are normal.",
    consequence: "This is preseptal cellulitis in a well adult. Oral antibiotics with early review and safety-net advice are appropriate; admission and CT are not needed unless orbital signs appear.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why orbital cellulitis threatens vision when preseptal cellulitis does not.",
      prompt: "Think about where the infection sits and what surrounds it.",
      keyPoints: ["Orbital septum is the barrier", "Orbit is a rigid closed space", "Swelling raises orbital pressure", "Optic nerve compression and ischaemia"],
      model: "Preseptal infection lies in the loose eyelid tissue in front of the orbital septum and can swell outwards without affecting the globe. Orbital infection is behind the septum, within rigid bone. Oedema and pus raise the pressure in the orbit, push the globe forward, inflame the muscles and compress or starve the optic nerve, which can cause permanent visual loss.",
      rule: "Behind the septum, swelling has nowhere to go.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old with a week of nasal congestion has a swollen red eyelid, fever, a bulging eye and pain on looking sideways.",
      prompt: "What is the diagnosis and the immediate plan?",
      keyPoints: ["Proptosis and painful movements are orbital signs", "Likely ethmoid sinus source", "Admit for intravenous antibiotics", "CT orbits and sinuses; ophthalmology and ENT"],
      model: "Orbital cellulitis secondary to sinusitis. Admit as an emergency, start intravenous antibiotics, arrange contrast CT of the orbits and sinuses, monitor vision and involve ophthalmology and ENT.",
      answerLabel: "Orbital cellulitis",
      rule: "Bulging eye that hurts to move: orbital.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-year-old has a red, swollen left upper and lower eyelid and a temperature of 38.2 °C.",
      lead: "Which finding most strongly indicates orbital rather than preseptal cellulitis?",
      options: [
        { text: "Pain and restriction on eye movement", why: "Correct. The extraocular muscles lie behind the septum; their involvement means orbital disease." },
        { text: "Eyelid erythema", why: "Present in both conditions.", errorType: "discrimination" },
        { text: "Fever", why: "Common to both.", errorType: "discrimination" },
        { text: "Eyelid tenderness", why: "Present in both conditions.", errorType: "discrimination" },
        { text: "A recent insect bite on the lid", why: "Points to a preseptal source.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Proptosis, painful or limited movements, diplopia, and reduced acuity or colour vision are the orbital signs.",
      rule: "Look at the eye, not the lid.",
    },
    q4: {
      kind: "management",
      stem: "A 12-year-old has lid swelling, proptosis, painful eye movements and a temperature of 39 °C. Acuity is 6/6 in both eyes.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Emergency admission for intravenous antibiotics, CT and specialist review", why: "Correct. Orbital cellulitis threatens sight and life and is treated in hospital." },
        { text: "Oral antibiotics and review in 48 hours", why: "Appropriate only for mild preseptal disease in a well patient.", errorType: "application" },
        { text: "Topical chloramphenicol", why: "Drops do not reach the orbit.", errorType: "mechanism" },
        { text: "Oral antihistamine", why: "Treats allergic swelling, which is not febrile or painful on movement.", errorType: "discrimination" },
        { text: "Routine ophthalmology outpatient referral", why: "Delay risks abscess and optic nerve damage.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Normal acuity now does not make it safe: the diagnosis rests on the orbital signs.",
      rule: "Orbital cellulitis: admit, intravenous antibiotics, scan.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A child treated for orbital cellulitis for 36 hours has ongoing fever. Colours now look washed out in the affected eye and there is a new relative afferent pupillary defect. CT shows a medial subperiosteal abscess.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Urgent surgical drainage", why: "Correct. An abscess with optic nerve compromise needs decompression." },
        { text: "Continue the same antibiotics for another 48 hours", why: "The optic nerve is already compromised; waiting risks permanent loss.", errorType: "sequencing" },
        { text: "Change to oral antibiotics", why: "Steps treatment down when it needs to step up.", errorType: "application" },
        { text: "Add topical corticosteroid drops", why: "Do not treat an orbital collection.", errorType: "mechanism" },
        { text: "Repeat CT in one week", why: "Imaging has already shown the problem.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Failure to improve, an abscess, or signs of optic neuropathy are the triggers for surgery.",
      rule: "Colour vision or pupil changes: drain.",
      safetyCritical: true,
    },
  },
  levels: {
    "Sinusitis, eyelid skin break, bite, stye or trauma": { beginner: "Bacteria from a sinus or broken eyelid skin" },
    "Infection in front of the orbital septum": { beginner: "Infection of the eyelid only" },
    "Infection spreads behind the septum into the orbit": { beginner: "Infection gets into the eye socket" },
    "Swelling and pressure in the bony orbit": { beginner: "Swelling builds pressure in the socket" },
    "Red, swollen, tender eyelid and fever": { beginner: "Red puffy eyelid and a temperature" },
    "Proptosis and painful, limited eye movements": { beginner: "Bulging eye that hurts to move" },
    "Reduced acuity, colour vision and RAPD": { beginner: "Dim, washed-out vision" },
    "Raised inflammatory markers; CT shows orbital disease": { beginner: "Blood tests and a scan show the infection" },
    "Abscess, blindness, intracranial spread": { beginner: "Pus, loss of sight or spread to the brain" },
  },
  enquiry: {
    opening: "A small collection of pus beside the eye of a young child does not always need an operation, and nobody can say with certainty which ones do.",
    questions: [
      {
        question: "Why do some subperiosteal abscesses in children settle with antibiotics alone while others need drainage?",
        status: "debated",
        answer: {
          beginner: "In young children a small pocket of pus with normal vision often clears with antibiotics through a drip. Larger pockets, older children and any change in sight usually need an operation. Where exactly the line falls is still argued over.",
          student: "Younger children tend to have single aerobic organisms and small medial collections that respond to antibiotics. Older children and adults more often have mixed infection including anaerobes. Size and position of the collection, age, visual function and response over the first day or two guide the decision.",
          advanced: "The supporting evidence is mainly retrospective case series with different size thresholds and imaging methods, so published cut-offs are not interchangeable. Selection bias is built in: the children managed without surgery were those judged likely to do well.",
        },
        discriminate: "A prospective comparison using one agreed measurement of abscess volume, with visual outcome as the end point, would show whether size or age is the better predictor.",
        limits: "The condition is uncommon and a randomised trial that withheld surgery from a child with threatened vision would not be ethical.",
        claims: ["EYE-POC-010", "EYE-POC-020"],
      },
    ],
  },
  sources: [S.ng141, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-POC-010", text: "Anatomy of the orbital septum, lamina papyracea and orbital venous drainage; sources and usual organisms of preseptal and orbital cellulitis; the orbit as a closed compartment; clinical features that separate orbital from preseptal disease; signs of optic nerve compromise; complications including subperiosteal and orbital abscess, cavernous sinus thrombosis and intracranial infection; differential diagnosis; factors associated with response of subperiosteal abscess to medical treatment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-POC-001", text: "NG141: exclude mimics (immunisation or bite reactions, venous insufficiency); consider a swab only if skin is broken with penetrating injury, water exposure or infection acquired abroad; consider marking the edge. Offer an antibiotic, orally unless unable or severely unwell; review IV by 48 hours. Adults: flucloxacillin 5 to 7 days; clarithromycin, doxycycline or (in pregnancy) erythromycin if allergic; near the eyes or nose co-amoxiclav 7 days. Manage predisposing conditions (diabetes, venous insufficiency, eczema, oedema). Reassess if worse, not improving in 2 to 3 days, systemically very unwell, disproportionate pain or spreading. Refer to hospital for orbital cellulitis, osteomyelitis, septic arthritis, necrotising fasciitis or sepsis. No routine prophylaxis; specialists may consider it after 2 or more treated episodes in 12 months.", source: "nice-ng141", locator: "Recommendations 1.1.1 to 1.1.14, 1.2.1 (table 1), 1.3.1, 1.3.2", review: "unreviewed" },
    { id: "EYE-POC-020", text: "Examination of visual function and eye movements in every case; blood tests and cultures; contrast CT of orbits and sinuses for suspected orbital disease, an unexaminable eye or failure to improve; emergency admission, intravenous antibiotics and joint ophthalmology and ENT care for orbital cellulitis; oral antibiotics with early review for mild preseptal cellulitis in well adults and older children; hospital referral for young or unwell children; surgical drainage for abscess, optic nerve compromise or failure to improve. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
