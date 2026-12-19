import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Anosmia: how smell is produced and how it is lost (conductive block, post-viral damage, head injury,
 * neurodegeneration, tumours), with the red flags that need urgent imaging or ENT referral. Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const anosmia: TopicPage = {
  slug: "anosmia",
  vignette: {
    text:
      "A 46-year-old woman says she has not been able to smell anything for four months. It began during a cold with a blocked nose, the congestion settled within two weeks, but coffee and her perfume still smell of nothing and food tastes bland. She has no nosebleeds, no facial pain and no headache. Her nasal airflow feels normal, anterior rhinoscopy is unremarkable and cranial nerve examination is otherwise normal.",
    question: "What is the most likely cause of her loss of smell, and what should be offered first?",
    reveal:
      "Post-viral olfactory loss: the infection damaged the olfactory sensory neurones and supporting cells high in the nose, so smell did not return when the congestion cleared. Taste itself (sweet, salt, sour, bitter) is usually preserved; what is lost is flavour, which depends on smell. With no red flags, first-line care is explanation, safety advice and structured olfactory (smell) training over several months. Many people improve slowly. Unilateral symptoms, bleeding, neurological signs or no preceding infection would change the plan towards nasendoscopy and imaging.",
  },
  summary: {
    beginner:
      "Smell is picked up by special nerve cells at the very top of the inside of the nose. It can be lost because air cannot reach them (a blocked nose or polyps), because a virus damages them, because a head injury tears their fibres, or, rarely, because of a brain condition or growth. Most loss follows a cold or swelling of the nose lining, and much of it gets better slowly.",
    student:
      "Anosmia (absent smell) and hyposmia (reduced smell) are conductive, when odorants cannot reach the olfactory cleft (chronic rhinosinusitis with or without nasal polyps, allergic rhinitis, septal deviation, tumour), or sensorineural, when the olfactory epithelium, nerve or central pathways are damaged (post-viral, including COVID-19, head injury, neurodegenerative disease such as Parkinson disease and Alzheimer disease, olfactory groove meningioma, drugs, congenital causes such as Kallmann syndrome). Take a history of onset, preceding infection or trauma, nasal symptoms and neurological symptoms; examine the nose (anterior rhinoscopy, ideally nasendoscopy) and the cranial nerves. Unilateral nasal symptoms, blood-stained discharge or neurological signs need urgent ENT assessment or imaging.",
    advanced:
      "Olfactory neurones are among the few neurones replaced throughout life from basal stem cells, which is why post-viral and some traumatic losses recover partially over months to years, and why parosmia (distorted smell) often appears during regrowth as new axons rewire imperfectly to glomeruli. SARS-CoV-2 seems to act mainly on the supporting (sustentacular) cells, which express the entry receptors, rather than the neurones themselves. Smell loss can precede the motor signs of Parkinson disease by years, but is too non-specific to diagnose it alone.",
  },
  normal: {
    beginner: "Air carrying smell molecules rises to a small patch of nerve cells at the roof of the nose, which send signals straight to the brain.",
    student:
      "Odorants dissolve in mucus over the olfactory epithelium in the olfactory cleft and bind G-protein-coupled receptors on bipolar olfactory sensory neurones. Their axons pass through the cribriform plate as the olfactory nerve (cranial nerve I) to the olfactory bulb, then to the piriform cortex, amygdala and entorhinal cortex without a primary thalamic relay. Retronasal smell from the mouth during eating produces most of what people call flavour.",
    advanced: "Each neurone expresses one receptor type, and neurones with the same receptor converge on a few glomeruli in the bulb. The epithelium is renewed from basal cells; the trigeminal nerve separately senses irritants such as menthol or ammonia, so these may still be felt in anosmia.",
  },
  keyPoints: [
    "Conductive loss (air cannot reach the olfactory cleft) versus sensorineural loss (receptors, nerve or brain damaged).",
    "Commonest causes: chronic rhinosinusitis with or without polyps, and post-viral loss.",
    "Loss of flavour with preserved sweet, salt, sour and bitter means smell, not taste, is the problem.",
    "Red flags: unilateral blockage or bleeding, neurological signs, no clear cause with other symptoms.",
    "Advise working smoke and gas alarms and checking use-by dates; offer olfactory training for post-viral loss.",
  ],
  mechanism: [
    {
      id: "smell",
      kind: "trigger",
      label: "Odorants reach the olfactory epithelium and signal to the bulb",
      why: {
        beginner: "Smell needs air to reach the nerve cells at the top of the nose, healthy nerve cells, and an intact path to the brain.",
        student: "Odorants carried in inspired or retronasal air bind receptors in the olfactory cleft; axons cross the cribriform plate to the olfactory bulb and cortex.",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Mucosal swelling or polyps block air reaching the cleft (conductive)",
      from: [{ id: "smell", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A swollen nose lining or soft growths called polyps stop air reaching the smelling area.",
        student: "Chronic rhinosinusitis with nasal polyps, allergic rhinitis and, less often, septal deviation or tumour obstruct odorant flow. Loss tends to fluctuate with congestion and improve with steroids.",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "virus",
      kind: "process",
      label: "Viral infection damages olfactory neurones and supporting cells",
      from: [{ id: "smell", verb: "fails when", type: "causes" }],
      predict: "Why might smell not come back when the blocked nose of a cold has cleared?",
      why: {
        beginner: "Some cold viruses, including the virus that causes COVID-19, injure the smelling cells themselves, so smell stays lost after the blockage clears.",
        student: "Upper respiratory viruses injure the olfactory epithelium (SARS-CoV-2 mainly the sustentacular cells). Loss persists after congestion resolves; recovery depends on regeneration from basal stem cells.",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "trauma",
      kind: "process",
      label: "Head injury shears olfactory fibres at the cribriform plate",
      from: [{ id: "smell", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A knock to the head, often to the back of the head, can snap the thin nerve threads passing from the nose to the brain.",
        student: "Acceleration and deceleration shear the olfactory filaments where they cross the cribriform plate; frontal contusion can damage the bulbs. Anterior skull base fractures may also leak cerebrospinal fluid (CSF).",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Neurodegeneration or a tumour disrupts the central pathway",
      from: [{ id: "smell", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Rarely, a brain condition such as Parkinson disease, or a growth near the smell nerves, stops the signal getting through.",
        student: "Parkinson disease and Alzheimer disease involve the olfactory bulb and cortex early; an olfactory groove meningioma or sinonasal malignancy compresses or invades the pathway. Drugs and congenital absence (Kallmann syndrome, with hypogonadism) are other causes.",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "flavour",
      kind: "symptom",
      label: "Loss of smell and flavour, sometimes with distorted smells",
      from: [
        { id: "virus", verb: "is felt as", type: "causes" },
        { id: "block", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Food tastes bland because most flavour is really smell; some people notice odd, unpleasant smells as nerves regrow.",
        student: "Basic tastes (via cranial nerves VII, IX, X) are preserved; flavour is lost. Parosmia and phantosmia are common during recovery from post-viral loss.",
      },
      claims: ["ENP-ANS-010"],
    },
    {
      id: "scope",
      kind: "lab",
      label: "Nasendoscopy shows polyps or a mass; imaging shows sinus or skull base disease",
      from: [
        { id: "block", verb: "is shown by", type: "reveals" },
        { id: "central", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A thin camera in the nose, and sometimes a scan, shows whether something is blocking the nose or pressing on the nerves.",
        student: "Bilateral pale grey polyps suggest chronic rhinosinusitis with polyps; a unilateral mass needs biopsy. CT sinuses maps sinus disease; MRI shows the olfactory bulbs, frontal lobes and skull base when a central cause is suspected.",
      },
      claims: ["ENP-ANS-020"],
    },
    {
      id: "redflag",
      kind: "sign",
      label: "Unilateral blockage, blood-stained discharge or neurological signs",
      from: [{ id: "central", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "Problems only on one side, bleeding, or changes in behaviour, vision or other nerves point to a growth.",
        student: "Unilateral obstruction, bloody discharge, facial swelling or numbness, proptosis, frontal lobe or visual signs suggest sinonasal malignancy or meningioma and need urgent assessment.",
      },
      claims: ["ENP-ANS-010", "ENP-ANS-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Missed hazards (smoke, gas, spoiled food), poor appetite and low mood",
      from: [{ id: "flavour", verb: "can lead to", type: "risk" }],
      why: "Without smell people cannot detect fire, gas leaks or spoiled food. Loss of flavour changes appetite and weight, and persistent loss is associated with low mood and poorer quality of life.",
      claims: ["ENP-ANS-010"],
    },
  ],
  mindMap: [
    { label: "Conductive", items: ["Chronic rhinosinusitis with nasal polyps", "Allergic rhinitis", "Septal deviation", "Sinonasal tumour"] },
    { label: "Sensorineural", items: ["Post-viral (including COVID-19)", "Head injury", "Drugs and toxins", "Ageing (presbyosmia)"] },
    { label: "Central and congenital", items: ["Parkinson disease", "Alzheimer disease", "Olfactory groove meningioma", "Kallmann syndrome"] },
    { label: "Red flags", items: ["Unilateral symptoms", "Blood-stained discharge", "Neurological or visual signs", "Facial swelling or numbness", "Clear fluid from the nose after head injury"] },
    { label: "Key tests", items: ["Anterior rhinoscopy", "Nasendoscopy", "Cranial nerve examination", "Smell testing", "CT sinuses", "MRI head"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loss of smell that began with a cold and persisted after the congestion cleared", node: "virus" },
      { text: "Fluctuating smell loss with a blocked, runny nose", node: "block", presents: ["nasal-obstruction", "ear-and-nasal-discharge"] },
      { text: "Smell loss after a head injury, or clear watery fluid from the nose", node: "trauma", presents: ["head-injury"] },
      { text: "Food tastes bland; distorted or phantom smells", node: "flavour" },
      { text: "Tremor, slowness or memory problems alongside smell loss", node: "central", presents: ["tremor", "memory-loss"] },
      { text: "One-sided blockage, nosebleeds or facial pain", node: "redflag", presents: ["epistaxis-presentation", "facial-pain"] },
    ],
    signs: [
      { text: "Pale grey polyps or swollen turbinates on rhinoscopy", node: "block" },
      { text: "Unilateral mass, facial swelling, proptosis or cranial nerve deficit", node: "redflag" },
      { text: "Normal nasal examination with persistent loss", node: "virus" },
    ],
    labs: [
      { text: "Polyps or a mass on nasendoscopy", node: "scope", claims: ["ENP-ANS-020"] },
      { text: "Mucosal thickening on CT, or a frontal or skull base lesion on MRI", node: "scope", claims: ["ENP-ANS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, anterior rhinoscopy and cranial nerve examination",
        shows: {
          beginner: "Finds out how the loss started and checks the nose and other nerves.",
          student: "Onset (infection, trauma, gradual), nasal symptoms, side, drugs, neurological symptoms; polyps, septum, unilateral mass; other cranial nerves, vision, frontal signs.",
        },
        node: "block",
        claims: ["ENP-ANS-020"],
      },
      { test: "Simple smell testing where available", shows: "Confirms and grades the loss and gives a baseline for recovery.", node: "flavour", claims: ["ENP-ANS-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy (ENT clinic)", shows: "Polyps, oedema or a unilateral mass in the middle meatus or olfactory cleft.", node: "scope", claims: ["ENP-ANS-020"] },
      { test: "CT sinuses if chronic rhinosinusitis is being considered for surgery", shows: "Extent of sinus disease and anatomy.", node: "scope", claims: ["ENP-ANS-020"] },
    ],
    definitive: [
      { test: "MRI head when there is no clear cause, neurological signs or a suspected tumour", shows: "Olfactory bulbs, frontal lobes, olfactory groove meningioma, skull base lesions.", node: "scope", claims: ["ENP-ANS-002", "ENP-ANS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for red flags; refer urgently to ENT (suspected cancer pathway) for unilateral symptoms with bleeding or a mass, and urgently image neurological signs", claims: ["ENP-ANS-020"] },
      { action: "Safety advice for everyone: smoke and gas alarms, check use-by dates, care with cleaning chemicals", claims: ["ENP-ANS-020"] },
    ],
    firstLine: [
      { action: "Post-viral loss: explanation, reassurance that slow recovery is common, and olfactory training (sniffing a set of strong odours twice daily for several months)", claims: ["ENP-ANS-020"] },
      { action: "Chronic rhinosinusitis or allergic rhinitis: saline irrigation and intranasal corticosteroid used correctly; treat allergy", claims: ["ENP-ANS-001", "ENP-ANS-020"] },
    ],
    definitive: [
      { action: "Nasal polyps not controlled medically: ENT review for a short oral corticosteroid course or endoscopic sinus surgery", claims: ["ENP-ANS-020"] },
      { action: "Tumour or neurological cause: management by ENT, neurosurgery or neurology as appropriate", claims: ["ENP-ANS-020"] },
    ],
    escalation: [
      { action: "Refer to ENT if loss persists without a clear cause or does not respond to treatment; CSF leak after head injury needs neurosurgical advice", claims: ["ENP-ANS-002", "ENP-ANS-020"] },
    ],
  },
  reasoning: [
    { answer: "Odorants must reach the olfactory cleft, bind receptors on healthy olfactory neurones and signal through the cribriform plate to the bulb and cortex." },
    { answer: "The air path is blocked (conductive), or the epithelium, nerve fibres or central pathway is damaged (sensorineural)." },
    { answer: "Loss of smell and flavour, distorted smells during recovery, inability to detect hazards, poorer appetite and mood." },
    { answer: "Onset with a cold, fluctuation with a blocked nose, loss after head injury, gradual loss with neurological symptoms, or one-sided nasal symptoms." },
    { answer: "Common: chronic rhinosinusitis with or without polyps, post-viral loss, allergic rhinitis, ageing. Dangerous: sinonasal malignancy, olfactory groove meningioma, skull base fracture with CSF leak. Also neurodegenerative disease, drugs, congenital causes." },
    { answer: "Unilateral obstruction, blood-stained discharge, facial swelling or numbness, visual or neurological signs, clear fluid after head injury." },
    { answer: "Exclude red flags, give safety advice, treat a conductive cause with saline and intranasal steroid, and offer olfactory training for sensorineural loss." },
    { answer: "A unilateral mass changes the plan to urgent biopsy and imaging; neurological signs to MRI; failure of medical treatment of polyps to surgical review." },
  ],
  twist: {
    change: "The same woman says the blockage has always been on the right only, and she has had several small right-sided nosebleeds with blood-stained mucus.",
    consequence: "A sinonasal tumour must now be excluded. She needs urgent ENT referral on a suspected cancer pathway for nasendoscopy, imaging and biopsy, rather than olfactory training alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with persistent smell loss after a cold says food has lost its taste, although they can still tell salt from sugar.",
      prompt: "Which senses together make flavour?",
      keyPoints: ["Basic tastes are carried by taste buds via facial, glossopharyngeal and vagus nerves", "Flavour relies on retronasal smell", "Viral damage to olfactory epithelium removes retronasal smell", "Basic tastes remain", "Food seems bland"],
      model: "Taste buds detect only sweet, salt, sour, bitter and umami, carried by cranial nerves VII, IX and X. Most of what we call flavour is retronasal smell: odorants released in the mouth rise to the olfactory cleft. Viral damage to the olfactory epithelium removes this, so food seems tasteless even though basic tastes are intact.",
      rule: "Can tell salt from sugar: it is smell, not taste.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old former woodworker has six months of right-sided nasal blockage, reduced smell, blood-stained nasal discharge and new numbness over the right cheek.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Unilateral obstruction", "Blood-stained discharge", "Cheek numbness (maxillary nerve)", "Occupational wood dust exposure", "Sinonasal malignancy"],
      model: "Sinonasal malignancy, which is linked to hardwood dust exposure. Unilateral symptoms with bleeding and a cranial nerve deficit need urgent ENT referral on a suspected cancer pathway for nasendoscopy, imaging and biopsy.",
      answerLabel: "Sinonasal malignancy",
      rule: "One side, bloody, numb: think tumour.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 38-year-old man with asthma has years of bilateral nasal blockage and reduced smell that improves briefly when he is given oral prednisolone for asthma attacks. He reacts badly to aspirin.",
      lead: "Which is the most likely cause of his smell loss?",
      options: [
        { text: "Chronic rhinosinusitis with nasal polyps", why: "Correct. Bilateral obstruction, steroid-responsive smell loss, asthma and aspirin sensitivity suggest polyps (aspirin-exacerbated respiratory disease)." },
        { text: "Post-viral olfactory loss", why: "Would not fluctuate with steroids or come with long-standing blockage.", errorType: "discrimination" },
        { text: "Olfactory groove meningioma", why: "Causes progressive loss without nasal blockage or steroid response.", errorType: "discrimination" },
        { text: "Kallmann syndrome", why: "Congenital, lifelong anosmia with hypogonadism.", errorType: "knowledge" },
        { text: "Parkinson disease", why: "No motor features, and smell loss would not respond to steroids.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Conductive loss that improves with steroids, with bilateral obstruction and the asthma and aspirin triad, points to nasal polyps.",
      rule: "Better on steroids: conductive.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old woman has gradual loss of smell over a year with no nasal symptoms, no preceding infection and no injury. Her family notice she has become disinhibited. Nasal examination is normal.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "MRI head", why: "Correct. Unexplained loss with frontal lobe change suggests an olfactory groove meningioma." },
        { text: "CT sinuses", why: "Shows sinus disease, but the nose is normal and the signs are frontal.", errorType: "application" },
        { text: "Skin prick allergy testing", why: "There are no allergic nasal symptoms.", errorType: "application" },
        { text: "Repeat examination in six months", why: "Delays diagnosis of a possible tumour.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Do not explain smell loss with behaviour change.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Smell loss with personality change and a normal nose suggests a frontal lesion; MRI is the test.",
      rule: "Anosmia plus frontal signs: scan the brain.",
    },
    q5: {
      kind: "management",
      stem: "A 29-year-old man lost his sense of smell during a viral illness three months ago. Examination is normal and he has no red flags.",
      lead: "What is the most appropriate first management?",
      options: [
        { text: "Explanation, safety advice and olfactory training", why: "Correct. Supports recovery and keeps him safe while it happens." },
        { text: "Endoscopic sinus surgery", why: "There is no conductive problem to fix.", errorType: "application" },
        { text: "Urgent MRI head", why: "No red flags and a clear viral cause.", errorType: "threshold" },
        { text: "Long-term oral corticosteroids", why: "Risks outweigh unproven benefit in post-viral loss.", errorType: "knowledge" },
        { text: "Tell him nothing can be done", why: "Many people recover partly, and training and safety advice help.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Post-viral loss is managed with explanation, hazard advice and smell training; most people improve slowly.",
      rule: "Post-viral anosmia: train, protect, wait.",
    },
  },
  levels: {
    "Odorants reach the olfactory epithelium and signal to the bulb": { beginner: "Smell molecules reach the nerve cells in the nose" },
    "Mucosal swelling or polyps block air reaching the cleft (conductive)": { beginner: "A blocked nose stops smells getting in" },
    "Viral infection damages olfactory neurones and supporting cells": { beginner: "A virus damages the smelling cells" },
    "Head injury shears olfactory fibres at the cribriform plate": { beginner: "A head injury snaps the smell nerves" },
    "Neurodegeneration or a tumour disrupts the central pathway": { beginner: "A brain condition or growth blocks the signal" },
    "Loss of smell and flavour, sometimes with distorted smells": { beginner: "No smell, bland food, odd smells" },
    "Nasendoscopy shows polyps or a mass; imaging shows sinus or skull base disease": { beginner: "A camera or scan finds the cause" },
    "Unilateral blockage, blood-stained discharge or neurological signs": { beginner: "One-sided or bleeding: warning signs" },
    "Missed hazards (smoke, gas, spoiled food), poor appetite and low mood": { beginner: "Danger from smoke or gas, and feeling low" },
  },
  enquiry: {
    opening: "Smell neurones are replaced throughout life, yet some people never recover their sense of smell after a cold.",
    questions: [
      {
        question: "Why does smell recover in some people after viral loss but not in others?",
        status: "debated",
        answer: {
          beginner: "The smelling cells can regrow, but in some people the damage goes too deep or the new nerve connections form wrongly.",
          student: "Recovery depends on regeneration of olfactory neurones from basal stem cells and correct reconnection to glomeruli. Severity of initial loss, older age and damage to the stem cell layer are thought to reduce recovery; parosmia reflects mis-wiring during regrowth.",
          advanced: "Persistent inflammation in the olfactory mucosa, depletion of basal stem cells and changes in the olfactory bulb have all been proposed; how much each contributes, and whether olfactory training works by peripheral regeneration or central plasticity, is not settled.",
        },
        discriminate: "Do biopsies of the olfactory cleft in people who do and do not recover show different stem cell numbers or inflammation at the same time point?",
        limits: "Olfactory cleft biopsy is invasive and samples small areas, and smell testing depends on effort and culture.",
        claims: ["ENP-ANS-010"],
      },
    ],
  },
  sources: [S.ng127, S.cksAllergicRhinitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-ANS-010", text: "Olfactory anatomy and physiology; retronasal smell and flavour; conductive and sensorineural causes of smell loss (chronic rhinosinusitis, nasal polyps, allergic rhinitis, post-viral damage including SARS-CoV-2, head injury, neurodegenerative disease, olfactory groove meningioma, sinonasal malignancy, Kallmann syndrome); parosmia; hazards and quality of life effects; mechanisms of recovery. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-ANS-001", text: "Allergic rhinitis (CKS): give advice on saline irrigation and avoiding an identified allergen; use an as-needed intranasal or non-sedating oral antihistamine for mild or intermittent symptoms, and a regular intranasal corticosteroid during allergen exposure for moderate to severe persistent symptoms or if first treatment fails; review after 2 to 4 weeks. If refractory, offer a combined intranasal antihistamine and corticosteroid spray, possible add-ons (intranasal decongestant, intranasal anticholinergic, leukotriene receptor antagonist) and, in adults with severe uncontrolled symptoms, a short oral corticosteroid course. Refer to allergy or ENT for red flags, persistent symptoms, uncertain diagnosis, when allergen avoidance is planned (allergy testing may be needed) or to consider immunotherapy. Complications include asthma, sinusitis and nasal polyps.", source: "nice-cks-allergic-rhinitis", locator: "Summary", review: "unreviewed" },
    { id: "ENP-ANS-002", text: "NICE NG127: sudden distortion of smell or taste is rarely structural and usually resolves within a few months; refer transient repetitive smell or taste hallucinations for assessment for epilepsy; consider neuroimaging for unexplained loss of smell or taste lasting over 3 months; do not routinely refer loss with normal imaging, or loss immediately after a head injury.", source: "nice-ng127", locator: "Recommendations 1.12.1 to 1.12.5", review: "unreviewed" },
    { id: "ENP-ANS-020", text: "History, anterior rhinoscopy and cranial nerve examination; smell testing; nasendoscopy; CT sinuses; MRI head for unexplained loss or neurological signs; urgent suspected cancer referral for unilateral symptoms with bleeding or a mass; safety advice; olfactory training for post-viral loss; saline irrigation and intranasal corticosteroid for rhinosinusitis; oral corticosteroid or endoscopic sinus surgery for polyps; ENT referral for persistent unexplained loss; neurosurgical advice for CSF leak. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
