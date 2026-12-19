import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Painful ear (otalgia): how ear pain arises in the ear itself or is referred from the throat, teeth and jaw, and how
 * to separate otitis externa, acute otitis media and referred pain from dangerous causes such as mastoiditis,
 * necrotising otitis externa, Ramsay Hunt syndrome and head and neck cancer. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const painfulEar: TopicPage = {
  slug: "painful-ear",
  vignette: {
    text:
      "A 3-year-old girl has had a cold for three days and last night woke crying, pulling at her right ear. She is feverish at 38.6 °C but drinking and playing between doses of paracetamol. On otoscopy the right eardrum is red and bulging with loss of the light reflex; the ear canal is normal. There is no swelling or tenderness behind the ear and the ear is not pushed forward.",
    question: "What is causing the pain, and what should be done first?",
    reveal:
      "Acute otitis media: a viral cold has blocked the Eustachian tube and pus is trapped under pressure in the middle ear, stretching the eardrum. Most cases settle within a few days without antibiotics. The first step is pain and fever relief with paracetamol or ibuprofen, clear safety-netting, and a decision about no antibiotic or a delayed prescription. Antibiotics are considered sooner if she becomes systemically unwell, has discharge from the ear, is at high risk of complications or does not improve. Swelling behind the ear with the ear pushed forward would suggest mastoiditis and need same-day referral.",
  },
  summary: {
    beginner:
      "Ear pain can come from an infection of the ear canal (often after swimming), an infection behind the eardrum (common in young children with colds), or from somewhere else entirely, such as the teeth, jaw joint or throat, because these share nerves with the ear. Most ear infections clear on their own, but a few spread to the bone behind the ear or the skull and need urgent treatment.",
    student:
      "Otalgia is primary (otological) or referred. Primary: otitis externa (OE, painful canal, tragal tenderness, discharge), acute otitis media (AOM, red bulging drum, fever, young children), furuncle, foreign body, trauma, herpes zoster oticus (Ramsay Hunt syndrome, vesicles with facial palsy). Referred otalgia with a normal ear examination comes from the temporomandibular joint (TMJ), teeth, tonsils (including quinsy), cervical spine, and cancer of the pharynx or larynx. Dangerous causes: mastoiditis, necrotising (malignant) otitis externa in older people with diabetes or immunosuppression, intracranial spread of infection, and head and neck cancer.",
    advanced:
      "Necrotising otitis externa is an osteomyelitis of the skull base, usually caused by Pseudomonas aeruginosa; pain out of proportion to the findings, granulation tissue on the canal floor and lower cranial nerve palsies are late but telling features, and imaging rather than otoscopy defines it. Referred otalgia in an older smoker with a normal ear warrants examination of the upper aerodigestive tract for malignancy.",
  },
  normal: {
    beginner: "The ear is supplied by several nerves that also supply the throat, teeth and jaw, so the brain can confuse where pain is coming from.",
    student:
      "Sensation from the external ear and drum is carried by the auriculotemporal branch of the trigeminal nerve (V3), the facial nerve (VII), the glossopharyngeal nerve (IX, middle ear via the tympanic plexus), the vagus (X, Arnold's nerve to the canal) and the great auricular and lesser occipital nerves (C2 and C3). The Eustachian tube ventilates and drains the middle ear.",
    advanced: "In young children the Eustachian tube is shorter and more horizontal, which helps explain why AOM is commonest in early childhood.",
  },
  keyPoints: [
    "Examine the ear: a normal ear with pain means look for referred causes in the teeth, jaw, throat and neck.",
    "Tragal tenderness and a swollen, discharging canal: otitis externa. Red bulging drum with fever: acute otitis media.",
    "Most AOM settles without antibiotics; give analgesia and safety-net.",
    "Swelling behind the ear with the pinna pushed forward: mastoiditis, same-day ENT.",
    "Severe ear pain in an older person with diabetes: think necrotising otitis externa.",
  ],
  mechanism: [
    {
      id: "nerves",
      kind: "trigger",
      label: "Ear sensation shares nerves with the jaw, teeth and throat",
      why: {
        beginner: "The nerves that carry pain from the ear also carry pain from the jaw, teeth and throat.",
        student: "The ear is supplied by V3, VII, IX, X and C2 to C3. Inflammation of the canal or middle ear stimulates these directly; disease elsewhere in their territory is referred to the ear.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "oe",
      kind: "process",
      label: "Inflamed ear canal skin (otitis externa)",
      from: [{ id: "nerves", verb: "are stimulated when", type: "causes" }],
      why: {
        beginner: "Water, scratching or skin problems damage the skin of the ear canal and it becomes infected and swollen.",
        student: "Loss of the protective wax and acidic skin barrier (swimming, cotton buds, eczema, hearing aids) allows bacterial (Pseudomonas, Staphylococcus aureus) or fungal infection. The tightly bound canal skin swells over cartilage and bone, so movement is very painful.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "aom",
      kind: "process",
      label: "Pus trapped under pressure in the middle ear (acute otitis media)",
      from: [{ id: "nerves", verb: "are stimulated when", type: "causes" }],
      predict: "Why does the pain of acute otitis media often ease suddenly when the ear starts to discharge?",
      why: {
        beginner: "A cold blocks the tube that drains the middle ear, and fluid behind the eardrum becomes infected and pushes on it.",
        student: "Viral upper respiratory infection causes Eustachian tube dysfunction; middle ear secretions become infected (Streptococcus pneumoniae, Haemophilus influenzae, Moraxella catarrhalis), pressure stretches the drum, and perforation relieves it.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "referred",
      kind: "process",
      label: "Pain from the jaw, teeth or throat felt in the ear (referred)",
      from: [{ id: "nerves", verb: "carry pain when", type: "causes" }],
      why: {
        beginner: "A problem in the jaw joint, a tooth or the throat can be felt as earache even though the ear is healthy.",
        student: "TMJ dysfunction and dental disease refer via V3; tonsillitis, quinsy and pharyngeal cancer via IX; laryngeal and hypopharyngeal cancer via X; cervical spine disease via C2 and C3.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "canal",
      kind: "sign",
      label: "Tender tragus with a swollen, discharging canal",
      from: [{ id: "oe", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Pressing the flap in front of the ear or pulling the ear hurts, and the canal is red and swollen with discharge.",
        student: "Pain on moving the pinna or pressing the tragus, canal oedema and debris; the drum may be hard to see. Hearing may be dulled by debris.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "drum",
      kind: "sign",
      label: "Red, bulging eardrum with fever",
      from: [{ id: "aom", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The eardrum looks red and pushed outward, and the child often has a temperature.",
        student: "Bulging, erythematous or opaque drum with loss of the light reflex; otorrhoea if it has perforated. Pain on moving the pinna is not a feature.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "normal",
      kind: "sign",
      label: "Normal ear examination with tenderness elsewhere",
      from: [{ id: "referred", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "The ear looks healthy, but the jaw, teeth or throat are sore or abnormal.",
        student: "A normal canal and drum with jaw clicking or tenderness over the TMJ, dental tenderness, tonsillar inflammation, or a neck lump and hoarseness in an older smoker.",
      },
      claims: ["ENP-PEA-010"],
    },
    {
      id: "necrot",
      kind: "lab",
      label: "Raised inflammatory markers and skull base erosion on imaging",
      from: [{ id: "oe", verb: "can spread, shown by", type: "reveals" }],
      why: {
        beginner: "In some older people with diabetes the canal infection spreads into the bone of the skull, which shows on blood tests and scans.",
        student: "Necrotising otitis externa: persistent severe pain, granulation tissue in the canal, raised CRP and ESR, and bone erosion on CT or MRI; cranial nerve palsies (often VII) suggest skull base spread.",
      },
      claims: ["ENP-PEA-020"],
    },
    {
      id: "mastoid",
      kind: "complication",
      label: "Mastoiditis, facial palsy or intracranial infection",
      from: [
        { id: "aom", verb: "can cause", type: "risk" },
        { id: "oe", verb: "can cause", type: "risk" },
      ],
      why: "Middle ear infection can spread into the mastoid air cells (postauricular swelling, the pinna pushed forward), the facial nerve, or intracranially (meningitis, brain abscess, venous sinus thrombosis). Necrotising otitis externa spreads through the skull base.",
      claims: ["ENP-PEA-010"],
    },
  ],
  mindMap: [
    { label: "Outer ear", items: ["Otitis externa", "Furuncle", "Foreign body or impacted wax", "Perichondritis", "Herpes zoster oticus (Ramsay Hunt)", "Necrotising otitis externa"] },
    { label: "Middle ear", items: ["Acute otitis media", "Otitis media with effusion", "Barotrauma", "Mastoiditis", "Cholesteatoma (usually painless discharge)"] },
    { label: "Referred", items: ["Temporomandibular joint dysfunction", "Dental disease", "Tonsillitis and quinsy", "Cervical spine", "Pharyngeal or laryngeal cancer"] },
    { label: "Red flags", items: ["Postauricular swelling, pinna pushed forward", "Facial weakness", "Vesicles in the ear", "Older person with diabetes and severe pain", "Neck lump, hoarseness or dysphagia", "Headache, neck stiffness or drowsiness"] },
    { label: "Key tests", items: ["Otoscopy", "Ear swab if discharge persists", "Blood glucose and inflammatory markers", "CT or MRI of temporal bone", "Flexible nasendoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itchy then painful ear after swimming or cotton bud use, with discharge and muffled hearing", node: "oe", presents: ["ear-and-nasal-discharge", "hearing-loss"] },
      { text: "Child with a cold, fever and ear pulling or waking at night", node: "aom", presents: ["fever"] },
      { text: "Pain that eases suddenly when the ear begins to discharge", node: "aom", presents: ["ear-and-nasal-discharge"] },
      { text: "Pain on chewing, jaw clicking or toothache", node: "referred", presents: ["facial-pain"] },
      { text: "One-sided earache with sore throat, hoarseness or difficulty swallowing in an older smoker", node: "normal", presents: ["sore-throat", "hoarseness-and-voice-change", "swallowing-problems", "neck-lump"] },
    ],
    signs: [
      { text: "Tragal tenderness, canal oedema and debris", node: "canal" },
      { text: "Red, bulging drum; or perforation with discharge", node: "drum" },
      { text: "Vesicles in the canal or on the pinna with facial weakness (Ramsay Hunt syndrome)", node: "nerves", presents: ["facial-weakness"], claims: ["ENP-PEA-020"] },
      { text: "Postauricular tenderness and swelling, pinna pushed forward", node: "mastoid" },
      { text: "Normal otoscopy with TMJ tenderness, dental tenderness or abnormal tonsils", node: "normal" },
    ],
    labs: [
      { text: "Raised CRP or ESR with bone erosion on CT or MRI", node: "necrot", claims: ["ENP-PEA-020"] },
      { text: "High blood glucose in a person with severe or persistent otitis externa", node: "necrot" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Otoscopy of both ears, with examination of the jaw, teeth, mouth, throat and neck",
        shows: {
          beginner: "Looking in the ear shows whether the ear itself is the problem; if not, the doctor looks where the pain might come from.",
          student: "Canal inflammation, drum appearance, perforation, vesicles; then TMJ, dentition, tonsils, neck nodes and cranial nerves (especially VII).",
        },
        node: "nerves",
        claims: ["ENP-PEA-020"],
      },
      { test: "Temperature and observations in children; capillary glucose in adults with otitis externa", shows: "Systemic illness that changes the antibiotic decision; undiagnosed or poorly controlled diabetes.", node: "aom", claims: ["ENP-PEA-020"] },
    ],
    confirmatory: [
      { test: "Ear swab for culture when discharge persists or fails to respond to treatment", shows: "Bacterial or fungal organism and sensitivities.", node: "canal", claims: ["ENP-PEA-002", "ENP-PEA-020"] },
      { test: "Inflammatory markers and CT or MRI of the temporal bone and skull base", shows: "Mastoiditis, abscess, necrotising otitis externa or intracranial spread.", node: "necrot", claims: ["ENP-PEA-020"] },
    ],
    definitive: [
      { test: "Flexible nasendoscopy and, if indicated, biopsy", shows: "Pharyngeal or laryngeal cancer causing referred otalgia with a normal ear.", node: "normal", claims: ["ENP-PEA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia (paracetamol or ibuprofen) for all; assess for systemic illness, mastoiditis, facial palsy and meningism", claims: ["ENP-PEA-001", "ENP-PEA-020"] },
      { action: "Mastoiditis, intracranial signs or a very unwell child: same-day ENT and paediatric assessment, IV antibiotics and imaging", claims: ["ENP-PEA-001", "ENP-PEA-020"] },
    ],
    firstLine: [
      { action: "Acute otitis media: most settle within a few days; no antibiotic or a delayed prescription, with immediate antibiotics (amoxicillin first line) if systemically unwell, at high risk of complications, or with discharge or bilateral infection in very young children", claims: ["ENP-PEA-001"] },
      { action: "Otitis externa: keep the ear dry, remove debris, and use acidifying or antibiotic (with or without steroid) ear drops; an ear wick if the canal is too swollen for drops", claims: ["ENP-PEA-002"] },
    ],
    definitive: [
      { action: "Necrotising otitis externa: urgent ENT admission, prolonged IV antipseudomonal antibiotics, glucose control and imaging follow-up", claims: ["ENP-PEA-002", "ENP-PEA-020"] },
      { action: "Ramsay Hunt syndrome: prompt antiviral and corticosteroid treatment with eye protection if closure is incomplete; referred pain: treat the dental, TMJ or throat source", claims: ["ENP-PEA-020"] },
    ],
    escalation: [
      { action: "Same-day ENT for mastoiditis, suspected necrotising otitis externa, facial palsy or failure of treatment; suspected cancer pathway referral for persistent unexplained otalgia with a normal ear in a high-risk patient", claims: ["ENP-PEA-020"] },
    ],
  },
  reasoning: [
    { answer: "The ear is innervated by V3, VII, IX, X and C2 to C3, which also supply the jaw, teeth, throat and neck." },
    { answer: "Inflammation of the canal or middle ear stimulates these nerves directly, or disease in their wider territory is referred to the ear." },
    { answer: "Most infections settle, but they can spread to the mastoid, facial nerve, skull base or brain, and referred pain can hide a cancer." },
    { answer: "Pain with canal swelling and tragal tenderness; pain with fever and a bulging drum; or pain with a normal ear and symptoms in the jaw, teeth or throat." },
    { answer: "Most likely: AOM in children, OE, TMJ and dental pain. Most dangerous: mastoiditis, necrotising OE, Ramsay Hunt syndrome, intracranial infection, head and neck cancer." },
    { answer: "Postauricular swelling, facial weakness, vesicles, severe pain in an older person with diabetes, meningism, neck lump, hoarseness or dysphagia." },
    { answer: "Examine the ear first; treat AOM with analgesia and selective antibiotics, OE with aural care and drops, and send complications and cancer suspicion to ENT." },
    { answer: "A normal ear redirects the search; systemic illness, complications, diabetes or immunosuppression make antibiotics, imaging and admission more likely." },
  ],
  twist: {
    change: "The patient is instead a 74-year-old man with type 2 diabetes who has had worsening right ear pain and discharge for six weeks despite ear drops, now with right-sided facial weakness.",
    consequence: "Necrotising otitis externa becomes the leading diagnosis. He needs same-day ENT assessment, inflammatory markers, glucose control, CT or MRI of the skull base and prolonged IV antipseudomonal antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with cancer of the larynx may present with ear pain and a normal ear examination.",
      prompt: "Which cranial nerve supplies both the larynx and part of the ear canal?",
      keyPoints: ["Vagus nerve supplies the larynx", "Arnold's (auricular) branch of the vagus supplies part of the canal", "Afferents converge centrally", "Brain attributes pain to the ear", "Hence referred otalgia"],
      model: "The vagus nerve carries sensation from the larynx and hypopharynx and, through its auricular branch, from part of the external ear canal. Signals from a laryngeal tumour converge centrally with those from the ear, so the brain attributes the pain to the ear, which looks normal.",
      rule: "Normal ear, sore ear: look in the throat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old boy had an ear infection a week ago. He now has a fever, a tender red swelling behind the right ear, and the ear is pushed forward and outward.",
      prompt: "What is the most dangerous likely diagnosis, and what should happen?",
      keyPoints: ["Recent otitis media", "Postauricular swelling and tenderness", "Pinna displaced forward", "Fever", "Acute mastoiditis: same-day ENT, IV antibiotics, imaging"],
      model: "Acute mastoiditis: infection has spread from the middle ear into the mastoid air cells. He needs same-day ENT and paediatric assessment, IV antibiotics and imaging to look for abscess or intracranial spread.",
      answerLabel: "Acute mastoiditis",
      rule: "Ear pushed forward: mastoid.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 25-year-old swimmer has a painful, itchy right ear with a small amount of discharge. Pressing on the tragus is very painful. The canal is red and swollen.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Otitis externa", why: "Correct. Water exposure, tragal tenderness and an inflamed canal." },
        { text: "Acute otitis media", why: "Pain does not worsen with tragal pressure, and the drum, not the canal, is abnormal.", errorType: "discrimination" },
        { text: "Temporomandibular joint dysfunction", why: "The ear examination would be normal.", errorType: "discrimination" },
        { text: "Cholesteatoma", why: "Usually painless, chronic, foul discharge with hearing loss.", errorType: "knowledge" },
        { text: "Necrotising otitis externa", why: "A complication in older or immunosuppressed people, with severe persistent pain.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Pain on tragal pressure with an inflamed canal localises the problem to the external ear.",
      rule: "Tug the tragus: if it hurts, it's the canal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old smoker has had left ear pain for six weeks. Otoscopy is normal. He reports a hoarse voice and food sticking in his throat.",
      lead: "Which investigation is most important?",
      options: [
        { text: "Flexible nasendoscopy of the pharynx and larynx", why: "Correct. Referred otalgia with hoarseness and dysphagia in a smoker suggests upper aerodigestive tract cancer." },
        { text: "Ear swab", why: "The ear is normal; there is nothing to swab.", errorType: "reading" },
        { text: "Pure-tone audiogram", why: "Does not look for the cause of referred pain.", errorType: "application" },
        { text: "Dental radiograph only", why: "Dental pain is possible but the red flags point to the throat.", errorType: "discrimination" },
        { text: "Repeat otoscopy in four weeks", why: "Delays diagnosis of possible cancer.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Persistent otalgia with a normal ear and throat symptoms in a high-risk patient needs urgent upper airway examination.",
      rule: "Normal ear plus hoarse smoker: scope.",
    },
    q5: {
      kind: "management",
      stem: "A 2-year-old has a one-day history of fever and left ear pain after a cold. She is alert, feeding and well hydrated. The left drum is red and bulging; there is no discharge and the right ear is normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Paracetamol or ibuprofen, safety-netting, and no or delayed antibiotics", why: "Correct. A well child with unilateral AOM usually recovers without antibiotics." },
        { text: "Immediate IV antibiotics", why: "She is well, with no complications.", errorType: "threshold" },
        { text: "Antibiotic ear drops", why: "Drops do not treat middle ear infection behind an intact drum.", errorType: "mechanism" },
        { text: "Urgent CT of the temporal bone", why: "No sign of complication.", errorType: "application" },
        { text: "Same-day referral for grommets", why: "Grommets are for recurrent AOM or persistent effusion, not one episode.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Analgesia and watchful waiting suit most children with AOM; antibiotics are reserved for those unwell, at high risk or not improving.",
      rule: "Well child, red drum: pain relief first.",
    },
  },
  levels: {
    "Ear sensation shares nerves with the jaw, teeth and throat": { beginner: "The ear shares nerves with nearby parts" },
    "Inflamed ear canal skin (otitis externa)": { beginner: "Infected ear canal" },
    "Pus trapped under pressure in the middle ear (acute otitis media)": { beginner: "Infection behind the eardrum" },
    "Pain from the jaw, teeth or throat felt in the ear (referred)": { beginner: "Pain from somewhere else" },
    "Tender tragus with a swollen, discharging canal": { beginner: "Sore, swollen canal" },
    "Red, bulging eardrum with fever": { beginner: "Red bulging eardrum" },
    "Normal ear examination with tenderness elsewhere": { beginner: "Healthy ear, sore jaw or throat" },
    "Raised inflammatory markers and skull base erosion on imaging": { beginner: "Tests show spread to bone" },
    "Mastoiditis, facial palsy or intracranial infection": { beginner: "Infection spreads further" },
  },
  enquiry: {
    opening: "Most children with acute otitis media get better on their own, yet it remains one of the commonest reasons children are given antibiotics.",
    questions: [
      {
        question: "Which children with acute otitis media actually benefit from antibiotics?",
        status: "established",
        answer: {
          beginner: "Most children improve within a few days without antibiotics; a smaller group who are very young, unwell or have both ears affected or a discharging ear seem to gain more.",
          student: "Trials and pooled analyses show antibiotics give a small reduction in pain at a few days, with more side effects such as diarrhoea and rash; the benefit appears larger in younger children with bilateral AOM or otorrhoea. Serious complications such as mastoiditis are rare either way.",
          advanced: "The exact size of benefit in each subgroup and the effect of antibiotic policy on rare complications at population level are harder to measure; delayed prescribing is a compromise that preserves access while cutting use.",
        },
        discriminate: "Would a reliable bedside marker of bacterial rather than viral middle ear infection identify the children who benefit?",
        limits: "Trial populations differ in diagnostic certainty, and rare complications are too uncommon for trials to measure precisely.",
        claims: ["ENP-PEA-010"],
      },
    ],
  },
  sources: [S.cksOtitisExterna, S.ng91, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-PEA-010", text: "Sensory innervation of the ear (V3, VII, IX, X, C2 to C3) and referred otalgia; mechanisms and features of otitis externa, acute otitis media, Eustachian tube dysfunction, temporomandibular and dental pain, pharyngeal and laryngeal causes; complications including mastoiditis, facial palsy, intracranial infection and necrotising otitis externa; evidence on antibiotic benefit in acute otitis media. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-PEA-001", text: "NG91: acute otitis media is self-limiting (about 3 days, up to 1 week); regular paracetamol or ibuprofen; consider phenazone with lidocaine eardrops if no immediate antibiotic and no perforation or discharge. Most children: no antibiotic or back-up prescription (use if no improvement in 3 days). Otorrhoea, or under 2 with bilateral infection: consider no, back-up or immediate antibiotic. Systemically very unwell or high risk: immediate antibiotic; refer to hospital for severe systemic infection or complications such as mastoiditis. Amoxicillin 5 to 7 days first choice; clarithromycin if allergic (erythromycin in pregnancy). Decongestants and antihistamines do not help.", source: "nice-ng91", locator: "Recommendations 1.1.3 to 1.1.14, 1.2.1 (table 1)", review: "unreviewed" },
    { id: "ENP-PEA-002", text: "Acute otitis externa (under 6 weeks) is usually bacterial (Pseudomonas aeruginosa or Staphylococcus aureus); chronic (over 3 months) may be fungal; necrotising otitis externa is a life-threatening osteomyelitis of the temporal bone, associated with diabetes, immunocompromise, older age and radiotherapy, with unremitting pain, discharge, granulation tissue and possible facial palsy. Examine the canal, pinna and local nodes. Swab for microscopy, culture and sensitivity if treatment fails, infection is severe, recurrent or chronic, the canal is occluded or cellulitis spreads beyond it. Self-care: avoid ear trauma, keep the ear clean and dry, consider over-the-counter acetic acid 2% drops or spray; analgesia; aural toilet for debris; consider a topical antibiotic or antifungal with or without corticosteroid; follow-up or specialist referral for persistent or severe symptoms, immunocompromise or canal stenosis.", source: "nice-cks-otitis-externa", locator: "CKS Otitis externa: Summary", review: "unreviewed" },
    { id: "ENP-PEA-020", text: "Otoscopy and examination of the jaw, mouth, throat, neck and cranial nerves; glucose in otitis externa; ear swab when discharge persists; inflammatory markers and CT or MRI for complications; nasendoscopy for referred otalgia; analgesia; no, delayed or immediate antibiotics for acute otitis media with amoxicillin first line; aural care and ear drops for otitis externa; IV antipseudomonal antibiotics for necrotising otitis externa; antivirals and corticosteroids for Ramsay Hunt syndrome; same-day ENT for complications and cancer pathway referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
