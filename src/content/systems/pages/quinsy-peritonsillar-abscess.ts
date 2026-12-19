import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Quinsy (peritonsillar abscess). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * Uncomplicated pharyngitis and tonsillitis are covered on their own page.
 */
export const quinsyPeritonsillarAbscess: TopicPage = {
  slug: "quinsy-peritonsillar-abscess",
  vignette: {
    text:
      "A 26-year-old man has had a sore throat for five days. Over the last two days the pain has moved to the left side and become severe, shooting to his left ear. He can barely swallow his own saliva and speaks as if he has something hot in his mouth. His temperature is 38.9 °C. He can open his mouth only about two finger-breadths. The left side of the soft palate bulges and the uvula is pushed to the right. His breathing is quiet.",
    question: "Why can he not open his mouth, and why will antibiotic tablets alone not be enough?",
    reveal:
      "Quinsy, a collection of pus between the tonsil and the muscle of the throat wall. Inflammation next to the jaw-closing muscles sends them into spasm, which limits mouth opening. Pus in a closed space is poorly reached by antibiotics, so it must be drained, by needle aspiration or incision, alongside intravenous antibiotics, fluids and analgesia. He needs same-day ENT assessment, with attention to his airway.",
  },
  summary: {
    beginner:
      "Quinsy is a pocket of pus that forms beside one tonsil, usually after a throat infection. It causes severe one-sided throat pain, a muffled voice, drooling and difficulty opening the mouth. It needs hospital treatment the same day: the pus is drained and antibiotics are given.",
    student:
      "A peritonsillar abscess (quinsy) is pus in the potential space between the tonsillar capsule and the superior constrictor muscle. It usually complicates acute tonsillitis, most often in teenagers and young adults, and is typically polymicrobial (group A streptococcus, other streptococci, anaerobes including Fusobacterium). Features: severe unilateral sore throat, odynophagia with drooling, referred otalgia, muffled 'hot potato' voice, trismus, fever, bulging of the soft palate above the tonsil and deviation of the uvula away from the affected side. The diagnosis is clinical. Management: same-day ear, nose and throat (ENT) referral, needle aspiration or incision and drainage, intravenous antibiotics, fluids, analgesia. Complications: airway obstruction, parapharyngeal and retropharyngeal spread, aspiration after rupture, Lemierre's syndrome, sepsis.",
    advanced:
      "The classical model is direct extension from infected tonsillar crypts through the capsule, passing through peritonsillar cellulitis before pus forms. An alternative is infection of Weber's glands, minor salivary glands in the supratonsillar space, which would explain cases with no preceding tonsillitis and the usual superior-pole location. Cellulitis and abscess cannot be reliably separated by inspection; a dry aspirate does not exclude pus. Spread to the parapharyngeal space brings the carotid sheath into play, with internal jugular vein thrombophlebitis and septic emboli.",
  },
  normal: {
    beginner: "Each tonsil sits in a hollow at the side of the throat. A thin layer of tissue separates it from the muscle of the throat wall. Normally there is nothing in that gap.",
    student:
      "The palatine tonsil lies in the tonsillar fossa between the palatoglossal and palatopharyngeal arches. Its capsule is separated from the superior constrictor by loose areolar tissue: the peritonsillar space. Lateral to the constrictor is the parapharyngeal space, which contains the carotid sheath. The medial pterygoid lies close by.",
    advanced: "Fascial planes of the neck are continuous: the parapharyngeal space communicates with the retropharyngeal space, and from there infection can track to the mediastinum.",
  },
  keyPoints: [
    "Severe unilateral sore throat with trismus, muffled voice and uvula pushed away from the swelling.",
    "A clinical diagnosis; imaging only if deeper spread is suspected.",
    "Same-day ENT referral: drainage plus antibiotics, fluids and analgesia.",
    "Stridor, neck swelling or neck stiffness suggest airway threat or deep neck space infection.",
    "In an older adult, or if it does not resolve, consider an underlying tonsillar tumour.",
  ],
  mechanism: [
    {
      id: "tonsillitis",
      kind: "trigger",
      label: "Acute bacterial tonsillitis",
      why: {
        beginner: "Quinsy usually follows a throat infection that is not settling.",
        student: "Usually a complication of tonsillitis in young adults; smoking and previous quinsy increase risk. Some cases arise without preceding tonsillitis.",
      },
      claims: ["ENT-QPA-010"],
    },
    {
      id: "spread",
      kind: "process",
      label: "Infection spreads through the capsule into the peritonsillar space",
      from: [{ id: "tonsillitis", verb: "extends beyond the tonsil, so", type: "causes" }],
      why: {
        beginner: "Germs break out of the tonsil into the loose tissue beside it.",
        student: "Extension from the crypts, or infection of Weber's glands at the upper pole, produces peritonsillar cellulitis first.",
      },
      uncertain: true,
      claims: ["ENT-QPA-010"],
    },
    {
      id: "pus",
      kind: "process",
      label: "Pus collects between the tonsil and the superior constrictor",
      from: [{ id: "spread", verb: "progresses to", type: "causes" }],
      predict: "A swelling is growing between the tonsil and the throat wall. Which way will the tonsil and uvula move, and which nearby muscles will be irritated?",
      why: {
        beginner: "White cells and dead tissue form pus in a closed pocket. Antibiotics from the blood reach it poorly.",
        student: "A walled-off polymicrobial abscess, usually at the superior pole. Low blood flow and acidity inside it limit antibiotic penetration, so drainage is needed.",
      },
      claims: ["ENT-QPA-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe unilateral throat pain, drooling, referred earache",
      from: [{ id: "pus", verb: "stretches tissue and is felt as", type: "causes" }],
      why: {
        beginner: "The swelling is very painful. Swallowing hurts so much that saliva pools and dribbles. The pain shoots to the ear on the same side.",
        student: "Tension in a closed space causes severe pain; odynophagia leads to drooling and dehydration; the glossopharyngeal nerve refers pain to the ear.",
      },
      claims: ["ENT-QPA-010"],
    },
    {
      id: "trismus",
      kind: "sign",
      label: "Trismus",
      from: [{ id: "pus", verb: "irritates the pterygoid muscles, causing", type: "causes" }],
      why: {
        beginner: "The jaw-closing muscles next to the abscess go into spasm, so the mouth will not open properly.",
        student: "Inflammation spreads to the medial pterygoid, producing reflex spasm. Trismus separates quinsy from uncomplicated tonsillitis.",
      },
      claims: ["ENT-QPA-010"],
    },
    {
      id: "bulge",
      kind: "sign",
      label: "Palatal bulge, uvula displaced away, muffled voice",
      from: [{ id: "pus", verb: "pushes the tonsil medially, seen as", type: "causes" }],
      why: {
        beginner: "The pus pushes the tonsil and the dangling uvula towards the other side. The swollen palate cannot move properly, so speech sounds muffled.",
        student: "Swelling above and lateral to the tonsil displaces it medially and downwards; palatal oedema and splinting give the 'hot potato' voice.",
      },
      claims: ["ENT-QPA-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised white cell count and CRP; pus on aspiration",
      from: [{ id: "pus", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the body is fighting infection. Drawing pus out with a needle proves the diagnosis and treats it.",
        student: "Neutrophilia and raised C-reactive protein are non-specific. Aspirating pus is both diagnostic and therapeutic; it can be sent for culture.",
      },
      claims: ["ENT-QPA-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Airway obstruction or aspiration of pus",
      from: [{ id: "pus", verb: "if large or ruptured can cause", type: "risk" }],
      why: "Swelling narrows the oropharynx, and spontaneous rupture can flood the airway, particularly in a drowsy or supine patient.",
      claims: ["ENT-QPA-010"],
    },
    {
      id: "deep",
      kind: "complication",
      label: "Deep neck space infection, jugular thrombophlebitis, sepsis",
      from: [{ id: "pus", verb: "can track laterally and downwards, causing", type: "risk" }],
      why: {
        beginner: "Rarely the infection spreads deeper into the neck, into a large vein or into the blood.",
        student: "Parapharyngeal and retropharyngeal abscess, mediastinitis, and Lemierre's syndrome (septic thrombophlebitis of the internal jugular vein with septic emboli, classically Fusobacterium necrophorum).",
      },
      claims: ["ENT-QPA-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Teenagers and young adults", "After tonsillitis", "Smokers", "Previous quinsy"] },
    { label: "Features", items: ["Unilateral severe sore throat", "Trismus", "Muffled voice", "Drooling", "Referred otalgia", "Uvula deviated away", "Fever"] },
    { label: "Organisms", items: ["Group A streptococcus", "Other streptococci", "Anaerobes", "Fusobacterium"] },
    { label: "Treatment", items: ["Needle aspiration", "Incision and drainage", "Intravenous antibiotics", "Fluids and analgesia", "Interval or immediate tonsillectomy in selected cases"] },
    { label: "Complications", items: ["Airway obstruction", "Aspiration", "Parapharyngeal abscess", "Retropharyngeal abscess", "Lemierre's syndrome", "Mediastinitis", "Recurrence"] },
  ],
  presentation: {
    symptoms: [
      { text: "Worsening sore throat that becomes one sided and severe", node: "pain", presents: ["sore-throat"] },
      { text: "Painful swallowing, unable to swallow saliva, drooling", node: "pain", presents: ["swallowing-problems"] },
      { text: "Earache on the same side", node: "pain", presents: ["painful-ear"] },
      { text: "Fever, malaise, reduced fluid intake", node: "pus", presents: ["fever", "dehydration"] },
    ],
    signs: [
      { text: "Limited mouth opening", node: "trismus" },
      { text: "Bulging soft palate above the tonsil with the uvula pushed to the opposite side", node: "bulge" },
      { text: "Muffled 'hot potato' voice", node: "bulge", presents: ["hoarseness-and-voice-change"] },
      { text: "Tender enlarged cervical nodes on the same side", node: "spread", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Stridor, neck swelling, torticollis or neck stiffness: airway threat or deep spread", node: "deep", presents: ["stridor"] },
    ],
    labs: [
      { text: "Neutrophilia and raised CRP", node: "bloods" },
      { text: "Raised urea or creatinine if dehydrated", node: "pain" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of the oropharynx and neck, with assessment of airway and hydration",
        shows: {
          beginner: "Looking in the mouth usually gives the answer: a one-sided bulge and a uvula pushed across.",
          student: "The diagnosis is clinical. Record degree of trismus, uvular deviation, voice, drooling, respiratory effort and neck signs.",
        },
        node: "bulge",
        claims: ["ENT-QPA-020"],
      },
      { test: "Full blood count, CRP, urea and electrolytes; glandular fever test in young adults", shows: "Inflammatory response, dehydration, and coexisting Epstein-Barr virus infection.", node: "bloods", claims: ["ENT-QPA-020"] },
    ],
    confirmatory: [
      { test: "Needle aspiration by an ENT clinician", shows: "Pus confirms an abscess and relieves it; a dry tap suggests cellulitis but does not exclude a collection.", node: "bloods", claims: ["ENT-QPA-020"] },
    ],
    definitive: [
      { test: "Contrast CT of the neck when deep neck space infection is suspected, trismus prevents examination or there is no improvement after drainage", shows: "Extent of the collection and its relation to the airway and great vessels.", node: "deep", claims: ["ENT-QPA-020"] },
      { test: "Examination and biopsy of the tonsil after recovery if a tumour is suspected", shows: "Squamous cell carcinoma or lymphoma presenting as an atypical or recurrent abscess in an older adult.", node: "tonsillitis", claims: ["ENT-QPA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess the airway first. Stridor or respiratory distress: sit upright, give oxygen, call senior anaesthetic and ENT help", claims: ["ENT-QPA-020"] },
      { action: "Refer to ENT the same day; intravenous fluids and analgesia", claims: ["ENT-QPA-001", "ENT-QPA-020"] },
    ],
    firstLine: [
      { action: "Drain the pus: needle aspiration, or incision and drainage, under local anaesthetic", claims: ["ENT-QPA-020"] },
      { action: "Intravenous antibiotics covering streptococci and anaerobes (for example a penicillin with metronidazole, or co-amoxiclav, by local policy), stepped down to oral when swallowing", claims: ["ENT-QPA-020"] },
      { action: "A single dose of a corticosteroid is sometimes given to reduce swelling and pain", claims: ["ENT-QPA-020"] },
    ],
    definitive: [
      { action: "Most people go home once they are drinking; advise return if symptoms recur", claims: ["ENT-QPA-020"] },
      { action: "Consider tonsillectomy after recovery for recurrent quinsy or quinsy on a background of recurrent tonsillitis", claims: ["ENT-QPA-020"] },
    ],
    escalation: [
      { action: "No improvement after drainage, neck swelling or systemic deterioration: CT of the neck, repeat drainage or drainage in theatre", claims: ["ENT-QPA-020"] },
      { action: "Airway compromise or deep neck space infection: senior anaesthetic involvement, secured airway and surgical drainage", claims: ["ENT-QPA-020"] },
    ],
  },
  reasoning: [
    { answer: "The tonsil sits in its fossa, separated from the superior constrictor by loose tissue that normally holds nothing." },
    { answer: "Infection from the tonsil spreads into that space, first as cellulitis and then as a walled-off abscess." },
    { answer: "The collection causes tension pain, irritates the pterygoid muscles, displaces the tonsil and uvula, and can obstruct the airway or track into the deep neck spaces." },
    { answer: "A sore throat that becomes severe and one sided, with trismus, a muffled voice, drooling and a uvula pushed away from the swelling." },
    { answer: "Severe tonsillitis, peritonsillar cellulitis, glandular fever, parapharyngeal or retropharyngeal abscess, epiglottitis, dental abscess, tonsillar tumour." },
    { answer: "Stridor, inability to swallow saliva, neck swelling or stiffness, sepsis, and rupture with aspiration." },
    { answer: "Pus in a closed space must be drained; antibiotics treat the surrounding infection; fluids and analgesia restore swallowing." },
    { answer: "Airway compromise or deeper spread needs theatre and imaging. Recurrence prompts tonsillectomy. An older adult or failure to resolve prompts a search for tumour." },
  ],
  twist: {
    change: "Two days after apparently successful aspiration the same man develops a tender swelling along the side of his neck, rigors and pleuritic chest pain.",
    consequence: "Infection has spread to the parapharyngeal space and the internal jugular vein (Lemierre's syndrome), with septic emboli to the lungs. He needs blood cultures, contrast CT of the neck and chest, prolonged intravenous antibiotics with anaerobic cover and senior ENT review, not a repeat needle in the throat alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a peritonsillar abscess causes trismus when uncomplicated tonsillitis does not.",
      prompt: "What lies just lateral to the peritonsillar space?",
      keyPoints: ["Pus lies between the tonsillar capsule and the superior constrictor", "The medial pterygoid lies close to the lateral side", "Inflammation spreads to the muscle and causes reflex spasm", "Tonsillitis confined within the capsule does not reach the muscle"],
      model: "In quinsy the infection has left the tonsil and lies against the superior constrictor. Inflammation spreads across this thin muscle to the neighbouring medial pterygoid, a jaw-closing muscle, which goes into painful spasm and limits mouth opening. In uncomplicated tonsillitis inflammation is contained by the tonsillar capsule and the pterygoids are not irritated.",
      rule: "Trismus means the infection has left the tonsil.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old has fever, drooling, refuses to move the neck and holds the head slightly extended. The tonsils look only mildly red and the uvula is central. There is soft stridor.",
      prompt: "What is the likely diagnosis and why is it not quinsy?",
      keyPoints: ["Young child", "Neck stiffness or reluctance to move the neck", "Central uvula, tonsils not displaced", "Retropharyngeal abscess", "Airway emergency: senior ENT and anaesthetic help, imaging when safe"],
      model: "A retropharyngeal abscess. It is a disease of young children, arising in retropharyngeal lymph nodes, and causes neck stiffness, drooling and stridor with little to see at the tonsil. Quinsy is commoner in teenagers and adults and gives a unilateral palatal bulge with uvular deviation and trismus. The child should be kept calm and upright, with senior ENT and anaesthetic help before imaging.",
      answerLabel: "Retropharyngeal abscess",
      rule: "Stiff neck and drooling in a small child: think behind the pharynx.",
    },
    q3: {
      kind: "management",
      stem: "A 22-year-old has a three-day history of unilateral sore throat, trismus, a muffled voice and deviation of the uvula. She is febrile and cannot swallow fluids. There is no stridor.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day ENT referral for drainage and intravenous antibiotics", why: "Correct. An abscess needs drainage as well as antibiotics." },
        { text: "Oral phenoxymethylpenicillin and review in 48 hours", why: "She cannot swallow, and antibiotics alone do not treat a collection.", errorType: "application" },
        { text: "Throat swab and await culture", why: "Delays treatment and does not change the need for drainage.", errorType: "sequencing" },
        { text: "Routine outpatient referral for tonsillectomy", why: "Tonsillectomy is considered later; the abscess is an emergency now.", errorType: "sequencing" },
        { text: "Urgent CT of the neck before any other action", why: "The diagnosis is clinical; CT is for suspected deep extension.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Quinsy is diagnosed clinically and treated the same day with aspiration or incision, intravenous antibiotics, fluids and analgesia.",
      rule: "Pus needs draining.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 45-year-old man has a sudden severe sore throat over six hours, a temperature of 39 °C, drooling and a muffled voice. He sits leaning forward. The tonsils and palate look almost normal and he opens his mouth fully.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute epiglottitis", why: "Correct. Severe symptoms out of proportion to the oropharyngeal findings, with a tripod posture." },
        { text: "Peritonsillar abscess", why: "Would show trismus, a palatal bulge and uvular deviation.", errorType: "discrimination" },
        { text: "Glandular fever", why: "Slower onset with membranous tonsillitis and generalised nodes.", errorType: "discrimination" },
        { text: "Viral pharyngitis", why: "Does not cause drooling or a tripod posture.", errorType: "reading" },
        { text: "Dental abscess", why: "Causes facial swelling and a tender tooth rather than a normal mouth with drooling.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A near-normal throat with severe odynophagia, drooling and voice change points to the supraglottis. Do not disturb the throat; get senior airway help.",
      rule: "Bad symptoms, normal-looking throat: think epiglottis.",
    },
    q5: {
      kind: "investigation",
      stem: "A 30-year-old with typical unilateral peritonsillar swelling, trismus and uvular deviation is seen by the ENT team. There is no neck swelling and the airway is safe.",
      lead: "Which investigation confirms the diagnosis?",
      options: [
        { text: "Needle aspiration of the swelling", why: "Correct. Pus confirms the abscess and treats it." },
        { text: "Lateral soft tissue radiograph of the neck", why: "Shows prevertebral swelling in retropharyngeal disease, not a peritonsillar collection.", errorType: "knowledge" },
        { text: "Throat swab", why: "Surface organisms do not show whether pus has formed.", errorType: "mechanism" },
        { text: "Anti-streptolysin O titre", why: "Shows past streptococcal infection and has no role here.", errorType: "knowledge" },
        { text: "MRI of the neck", why: "Not needed for a clinically typical quinsy with a safe airway.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Aspiration is diagnostic and therapeutic. Imaging is reserved for suspected deep neck infection or failure to improve.",
      rule: "The needle is the test and the treatment.",
    },
  },
  levels: {
    "Acute bacterial tonsillitis": { beginner: "A bacterial throat infection" },
    "Infection spreads through the capsule into the peritonsillar space": { beginner: "Germs break out beside the tonsil" },
    "Pus collects between the tonsil and the superior constrictor": { beginner: "A pocket of pus forms beside the tonsil" },
    "Severe unilateral throat pain, drooling, referred earache": { beginner: "Bad one-sided throat pain, dribbling, earache" },
    "Trismus": { beginner: "The mouth will not open fully" },
    "Palatal bulge, uvula displaced away, muffled voice": { beginner: "A bulge that pushes the uvula across; muffled speech" },
    "Raised white cell count and CRP; pus on aspiration": { beginner: "Blood tests show infection; a needle draws out pus" },
    "Airway obstruction or aspiration of pus": { beginner: "Breathing can be blocked" },
    "Deep neck space infection, jugular thrombophlebitis, sepsis": { beginner: "Infection can spread deep into the neck or blood" },
  },
  enquiry: {
    opening: "Textbooks say quinsy is tonsillitis that has burst its banks, yet a good number of people with quinsy never had tonsillitis first.",
    questions: [
      {
        question: "Does a peritonsillar abscess start in the tonsil, or in small salivary glands above it?",
        status: "debated",
        answer: {
          beginner: "Most doctors are taught that it spreads from an infected tonsil. Another idea is that it starts in tiny saliva glands that sit just above the tonsil. Both may be true in different people.",
          student: "The traditional view is extension of tonsillitis through the capsule. The alternative is obstruction and infection of Weber's glands in the supratonsillar space. The second idea fits the superior-pole location, cases without preceding tonsillitis and occasional quinsy after tonsillectomy.",
          advanced: "The two models make different predictions about timing, microbiology and prevention. If quinsy were simply late tonsillitis, earlier antibiotics for sore throat should prevent most cases, yet many patients present with quinsy as their first contact. The balance between streptococci and Fusobacterium also differs between tonsillitis and abscess series. Neither model has been tested directly.",
        },
        discriminate: "Do people whose quinsy began without tonsillar exudate differ in organism and recurrence from those with clear preceding tonsillitis?",
        limits: "Evidence is observational, from surgical series and histology; there is no direct way to watch an abscess begin.",
        claims: ["ENT-QPA-010"],
      },
    ],
  },
  sources: [S.ng84, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-QPA-010", text: "Anatomy of the tonsillar fossa, peritonsillar and parapharyngeal spaces; progression from tonsillitis through cellulitis to abscess and the Weber's gland hypothesis; polymicrobial flora; mechanism of trismus, uvular deviation, muffled voice and referred otalgia; complications including airway obstruction, deep neck space infection and Lemierre's syndrome; distinguishing features of epiglottitis and retropharyngeal abscess. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-QPA-001", text: "NG84: acute sore throat is self-limiting (about 1 week); use FeverPAIN or Centor. FeverPAIN 0 to 1 or Centor 0 to 2: no antibiotic. FeverPAIN 2 to 3: no antibiotic or back-up prescription (use if no improvement in 3 to 5 days). FeverPAIN 4 to 5 or Centor 3 to 4: immediate or back-up antibiotic. Systemically very unwell or high risk: immediate antibiotic. Refer to hospital for severe systemic infection or suppurative complications (quinsy, parapharyngeal or retropharyngeal abscess, Lemierre syndrome). Rapid strep A tests are not for routine use. Adults: phenoxymethylpenicillin 5 to 10 days; clarithromycin 5 days if allergic (erythromycin in pregnancy). Paracetamol or ibuprofen, fluids, medicated lozenges for some adults.", source: "nice-ng84", locator: "Recommendations 1.1.3 to 1.1.13, 1.2.1 to 1.2.3, 1.3.1 (table 1)", review: "unreviewed" },
    { id: "ENT-QPA-020", text: "Quinsy is a clinical diagnosis needing same-day ENT referral; blood tests and a glandular fever test are supportive; needle aspiration is diagnostic and therapeutic; drainage plus intravenous antibiotics covering streptococci and anaerobes, fluids, analgesia and sometimes a single corticosteroid dose; CT of the neck for suspected deep extension or failure to improve; airway precautions; tonsillectomy considered for recurrence; tumour considered in older adults or atypical cases. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
