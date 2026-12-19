import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nasal obstruction: how air normally flows through the nose and how mucosal swelling, structural narrowing, polyps
 * and tumours block it, with the red flags (unilateral obstruction with bleeding, septal haematoma, neonatal choanal
 * atresia) and the first steps. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const nasalObstruction: TopicPage = {
  slug: "nasal-obstruction",
  vignette: {
    text:
      "A 27-year-old man has had a blocked nose on both sides for most of the year for three years. It is worse in spring and summer, with sneezing, an itchy nose and eyes and a clear runny nose. For the past two months he has been using an over-the-counter decongestant spray several times a day and now feels completely blocked without it. Anterior rhinoscopy shows swollen, pale-red inferior turbinates on both sides and no polyps.",
    question: "What is causing his blocked nose, and what should he do first?",
    reveal:
      "Allergic rhinitis, now complicated by rhinitis medicamentosa from prolonged decongestant spray use. Allergen exposure triggers IgE-mediated mast cell release of histamine and other mediators, causing turbinate swelling, sneezing, itch and clear discharge. Topical decongestants shrink the mucosa briefly, but used for more than a few days they cause rebound swelling. He should stop the decongestant, use allergen avoidance where practical, saline rinses and a regular intranasal corticosteroid used with correct technique, with a non-sedating oral antihistamine if needed.",
  },
  summary: {
    beginner:
      "A blocked nose is most often caused by the lining of the nose swelling, from a cold, hay fever or overuse of decongestant sprays. It can also be caused by a bent middle wall of the nose, soft growths called polyps, or in children large adenoids. A blocked nose on one side only, especially with bleeding, needs a specialist to rule out a growth.",
    student:
      "Mucosal causes: viral rhinitis, allergic rhinitis (sneezing, itch, clear discharge, seasonal or perennial), non-allergic rhinitis, rhinitis medicamentosa (decongestant overuse), drugs (for example some antihypertensives) and pregnancy. Structural: septal deviation, nasal valve collapse, turbinate hypertrophy, adenoid hypertrophy in children, choanal atresia in neonates, and septal haematoma after trauma. Chronic rhinosinusitis with nasal polyps causes bilateral obstruction with reduced smell. Unilateral obstruction with bleeding, discharge, facial pain or numbness suggests a tumour. Examine with anterior rhinoscopy (and nasendoscopy in ENT); look at the septum after any nasal injury.",
    advanced:
      "Perceived obstruction correlates poorly with measured airflow, partly because sensation depends on trigeminal cold receptors stimulated by menthol and airflow cooling. The normal nasal cycle alternates congestion between sides every few hours, so people with a fixed one-sided narrowing often notice blockage when the other side congests. Nasal polyps in children are unusual enough to prompt testing for cystic fibrosis.",
  },
  normal: {
    beginner: "Air passes through the nose to be warmed, moistened and filtered; the lining swells and shrinks a little on each side in turn during the day.",
    student:
      "The narrowest point is the internal nasal valve (between septum, upper lateral cartilage and inferior turbinate head). Turbinate venous sinusoids, under sympathetic control, swell and shrink, alternating between sides in the nasal cycle. Total resistance stays fairly constant.",
    advanced: "Because resistance varies with the fourth power of the radius, small changes in mucosal thickness at the valve cause large changes in airflow; this is why decongestants and steroids relieve mucosal obstruction but not fixed structural narrowing.",
  },
  keyPoints: [
    "Bilateral, fluctuating obstruction with sneezing and itch: allergic rhinitis; intranasal corticosteroid is the mainstay.",
    "Decongestant sprays used for more than a few days cause rebound obstruction (rhinitis medicamentosa).",
    "Unilateral obstruction with bleeding, discharge, pain or numbness: urgent ENT for suspected tumour.",
    "After nasal trauma, always look for a septal haematoma; drain it urgently.",
    "A neonate with cyanosis that improves on crying: think bilateral choanal atresia.",
  ],
  mechanism: [
    {
      id: "flow",
      kind: "trigger",
      label: "Air flows through the nasal valve past turbinates that swell and shrink",
      why: {
        beginner: "Air goes through a narrow gap in the nose; anything that makes the lining swell or narrows the gap blocks it.",
        student: "The internal nasal valve limits airflow; turbinate venous sinusoids under sympathetic control change mucosal thickness, alternating in the nasal cycle.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "mucosa",
      kind: "process",
      label: "Mucosa swells (viral, allergic or drug-induced rhinitis)",
      from: [{ id: "flow", verb: "is blocked when", type: "causes" }],
      predict: "Why does a decongestant spray eventually make a blocked nose worse?",
      why: {
        beginner: "Colds, allergies and some medicines make the lining of the nose swell.",
        student: "IgE-mediated mast cell degranulation in allergic rhinitis; viral inflammation; rebound vasodilatation after repeated topical alpha-agonists (rhinitis medicamentosa); hormonal congestion in pregnancy; drugs that reduce sympathetic tone.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "structure",
      kind: "process",
      label: "Septum, valve, turbinates or adenoids narrow the airway",
      from: [{ id: "flow", verb: "is blocked when", type: "causes" }],
      why: {
        beginner: "A bent middle wall, a narrow nostril, or large adenoids at the back of the nose in children block the airflow.",
        student: "Septal deviation (developmental or traumatic), valve collapse, inferior turbinate hypertrophy and adenoid hypertrophy cause fixed obstruction that does not respond to steroids. Choanal atresia blocks the posterior nose from birth.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "polyps",
      kind: "process",
      label: "Inflamed sinus mucosa forms polyps (chronic rhinosinusitis)",
      from: [{ id: "flow", verb: "is blocked when", type: "causes" }],
      why: {
        beginner: "Long-standing swelling of the sinuses forms soft grape-like growths that fill the nose.",
        student: "Type 2 (eosinophilic) inflammation produces oedematous polyps from the ethmoid region, often with asthma and sometimes aspirin sensitivity; they block airflow and the olfactory cleft.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "A tumour fills one side of the nose",
      from: [{ id: "flow", verb: "is blocked when", type: "causes" }],
      why: {
        beginner: "Rarely, a growth in the nose or behind it blocks one side.",
        student: "Sinonasal carcinoma (linked to wood dust), inverted papilloma, nasopharyngeal carcinoma (with a middle ear effusion on that side) and juvenile nasopharyngeal angiofibroma in adolescent boys.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "allergic",
      kind: "symptom",
      label: "Bilateral, fluctuating blockage with sneezing, itch and clear discharge",
      from: [{ id: "mucosa", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Both sides block on and off, with sneezing, an itchy nose and a runny nose.",
        student: "Seasonal (pollen) or perennial (house dust mite, animal dander) symptoms, often with itchy eyes and asthma; swollen pale or bluish turbinates.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "onesided",
      kind: "sign",
      label: "Fixed unilateral obstruction, with bleeding or discharge in tumour",
      from: [
        { id: "structure", verb: "is shown by", type: "reveals" },
        { id: "tumour", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "One side is always blocked; with bleeding or a smelly discharge it may be a growth.",
        student: "Deviated septum gives constant one-sided obstruction without other symptoms; obstruction with blood-stained discharge, facial pain or numbness, proptosis or a neck lump suggests malignancy.",
      },
      claims: ["ENP-NOB-010"],
    },
    {
      id: "scope",
      kind: "lab",
      label: "Nasendoscopy shows polyps, a deviated septum or a mass; CT maps the sinuses",
      from: [
        { id: "polyps", verb: "are shown by", type: "reveals" },
        { id: "tumour", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A thin camera looks deep into the nose, and a scan shows the sinuses.",
        student: "Nasendoscopy shows polyps in the middle meatus, posterior septal deviation, adenoids or a mass; CT sinuses plans surgery; MRI and biopsy assess tumours. Skin prick tests or specific IgE confirm allergy.",
      },
      claims: ["ENP-NOB-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Sleep-disordered breathing, septal abscess, or neonatal airway obstruction",
      from: [
        { id: "structure", verb: "can cause", type: "risk" },
        { id: "mucosa", verb: "can worsen, causing", type: "risk" },
      ],
      why: "Chronic obstruction causes mouth breathing, snoring and poor sleep, and with adenotonsillar hypertrophy obstructive sleep apnoea in children. An undrained septal haematoma after trauma can become an abscess and destroy cartilage (saddle nose). Neonates breathe mainly through the nose, so bilateral choanal atresia causes cyanosis relieved by crying.",
      claims: ["ENP-NOB-010"],
    },
  ],
  mindMap: [
    { label: "Mucosal", items: ["Viral rhinitis", "Allergic rhinitis", "Non-allergic rhinitis", "Rhinitis medicamentosa", "Pregnancy rhinitis", "Drug-induced"] },
    { label: "Structural", items: ["Septal deviation", "Nasal valve collapse", "Turbinate hypertrophy", "Adenoid hypertrophy", "Choanal atresia", "Septal haematoma", "Foreign body"] },
    { label: "Polyps and sinus", items: ["Chronic rhinosinusitis with nasal polyps", "Antrochoanal polyp", "Cystic fibrosis (polyps in children)"] },
    { label: "Tumours", items: ["Sinonasal carcinoma", "Inverted papilloma", "Nasopharyngeal carcinoma", "Juvenile nasopharyngeal angiofibroma"] },
    { label: "Red flags", items: ["Unilateral obstruction with bleeding or discharge", "Facial pain, swelling or numbness", "Proptosis or diplopia", "Neck lump", "Septal haematoma after injury", "Neonatal cyanosis relieved by crying"] },
    { label: "Key tests", items: ["Anterior rhinoscopy", "Nasendoscopy", "Skin prick tests or specific IgE", "CT sinuses", "MRI and biopsy for a mass"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bilateral blockage with sneezing, itch and clear runny nose, seasonal or perennial", node: "allergic", presents: ["ear-and-nasal-discharge"] },
      { text: "Needs decongestant spray to breathe through the nose", node: "mucosa" },
      { text: "Constant one-sided blockage, worse after an old nasal injury", node: "structure" },
      { text: "Bilateral blockage with loss of smell and asthma", node: "polyps", presents: ["anosmia", "wheeze"] },
      { text: "One-sided blockage with nosebleeds, facial pain or numbness", node: "onesided", presents: ["epistaxis-presentation", "facial-pain"] },
      { text: "Child who snores, mouth-breathes and has pauses in breathing at night", node: "harm", presents: ["snoring", "sleep-problems"] },
    ],
    signs: [
      { text: "Swollen pale or bluish inferior turbinates", node: "allergic" },
      { text: "Deviated septum or collapse of the nasal valve on inspiration", node: "structure" },
      { text: "Pale grey, insensate polyps", node: "polyps" },
      { text: "Boggy, fluctuant swelling of the septum after trauma", node: "harm", presents: ["minor-trauma"] },
      { text: "Unilateral middle ear effusion with nasal obstruction in an adult", node: "tumour", presents: ["hearing-loss"] },
    ],
    labs: [
      { text: "Polyps, a mass or posterior septal deviation on nasendoscopy", node: "scope", claims: ["ENP-NOB-020"] },
      { text: "Positive skin prick test or specific IgE to aeroallergens", node: "scope", claims: ["ENP-NOB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (sides, constant or fluctuating, allergy, drugs and sprays, trauma, smell, bleeding) and anterior rhinoscopy",
        shows: {
          beginner: "Finds out whether one or both sides are blocked and looks inside the nose.",
          student: "Mucosal versus structural pattern; septal deviation or haematoma; polyps; a unilateral mass; neck and cranial nerve check if red flags.",
        },
        node: "structure",
        claims: ["ENP-NOB-001", "ENP-NOB-020"],
      },
      { test: "Skin prick tests or specific IgE when allergen avoidance is planned or the history is unclear", shows: "Sensitisation to pollen, house dust mite or animal dander.", node: "allergic", claims: ["ENP-NOB-001", "ENP-NOB-020"] },
    ],
    confirmatory: [
      { test: "Flexible nasendoscopy (ENT)", shows: "Polyps, adenoids, posterior septal deviation or a mass.", node: "scope", claims: ["ENP-NOB-020"] },
    ],
    definitive: [
      { test: "CT sinuses before surgery; MRI and biopsy for a suspected tumour", shows: "Extent of sinus disease and anatomy; nature and spread of a mass.", node: "scope", claims: ["ENP-NOB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Septal haematoma after trauma: same-day ENT for incision and drainage, then packing and antibiotics", claims: ["ENP-NOB-020"] },
      { action: "Neonate with cyanosis relieved by crying: oral airway and urgent neonatal and ENT review for choanal atresia", claims: ["ENP-NOB-020"] },
    ],
    firstLine: [
      { action: "Allergic rhinitis: allergen avoidance, saline irrigation, regular intranasal corticosteroid with correct technique, and a non-sedating oral or intranasal antihistamine", claims: ["ENP-NOB-001", "ENP-NOB-020"] },
      { action: "Rhinitis medicamentosa: stop the topical decongestant and start an intranasal corticosteroid; limit decongestants to a few days", claims: ["ENP-NOB-020"] },
      { action: "Nasal polyps: intranasal corticosteroid (drops reach polyps better than sprays) and saline; a short oral corticosteroid course via ENT for severe obstruction", claims: ["ENP-NOB-020"] },
    ],
    definitive: [
      { action: "Symptomatic septal deviation: septoplasty; turbinate hypertrophy: turbinate reduction; polyps resistant to medical treatment: endoscopic sinus surgery", claims: ["ENP-NOB-020"] },
      { action: "Children with adenoid hypertrophy and sleep-disordered breathing: ENT for adenoidectomy, often with tonsillectomy", claims: ["ENP-NOB-020"] },
    ],
    escalation: [
      { action: "Unilateral obstruction with bleeding, discharge, pain, numbness or a neck lump: urgent ENT on a suspected cancer pathway. Polyps in a child: consider cystic fibrosis testing. Severe allergy not controlled: allergy clinic for immunotherapy", claims: ["ENP-NOB-020"] },
    ],
  },
  reasoning: [
    { answer: "Air passes the narrow internal nasal valve and turbinates whose swelling alternates between sides in the nasal cycle." },
    { answer: "Mucosa swells, the septum, valve, turbinates or adenoids narrow the airway, polyps fill it, or a tumour occupies one side." },
    { answer: "Mouth breathing, snoring, sleep-disordered breathing, reduced smell, and from trauma a septal abscess and saddle nose." },
    { answer: "One or both sides, constant or fluctuating, allergic features, decongestant use, smell loss, bleeding, trauma, age." },
    { answer: "Common: viral and allergic rhinitis, rhinitis medicamentosa, septal deviation, polyps, adenoids in children. Dangerous: sinonasal or nasopharyngeal tumours, septal haematoma, bilateral choanal atresia in neonates." },
    { answer: "Unilateral obstruction with bleeding, discharge, pain or numbness; proptosis; neck lump; septal swelling after trauma; neonatal cyanosis relieved by crying." },
    { answer: "Treat mucosal causes medically with intranasal steroid and saline, stop decongestant overuse, and reserve surgery for fixed structural causes or resistant polyps." },
    { answer: "Response to steroids separates mucosal from structural obstruction; a unilateral mass changes the plan to imaging and biopsy." },
  ],
  twist: {
    change: "A 55-year-old carpenter has six months of right-sided nasal obstruction with blood-stained discharge and a dull ache over the right cheek. Steroid spray has not helped.",
    consequence: "Sinonasal malignancy (associated with wood dust) must be excluded. He needs urgent ENT referral on a suspected cancer pathway for nasendoscopy, imaging and biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a decongestant spray used for weeks leaves the nose more blocked than before.",
      prompt: "What do topical alpha-agonists do to the turbinate vessels, and what happens when they wear off?",
      keyPoints: ["Alpha-agonist vasoconstricts turbinate sinusoids", "Mucosa shrinks briefly", "Repeated use causes tolerance and rebound vasodilatation", "Mucosa swells more between doses", "Cycle of overuse: rhinitis medicamentosa"],
      model: "Topical decongestants constrict the venous sinusoids of the turbinates, so the mucosa shrinks and the airway opens. With repeated use, receptors become less responsive and rebound vasodilatation and oedema follow each dose, so the nose blocks more between doses and the person uses the spray more often. Stopping the spray, usually with an intranasal steroid, breaks the cycle.",
      rule: "The spray that clears it now blocks it later.",
    },
    q2: {
      kind: "recognition",
      stem: "A 17-year-old boy was punched on the nose yesterday. His nose is now completely blocked on both sides and painful. Rhinoscopy shows a soft, red, fluctuant swelling on both sides of the septum.",
      prompt: "What is the diagnosis and why is it urgent?",
      keyPoints: ["Nasal trauma", "Bilateral obstruction", "Fluctuant septal swelling", "Septal haematoma", "Risk of abscess and cartilage necrosis (saddle nose)"],
      model: "Septal haematoma. Blood separates the perichondrium from the septal cartilage, cutting off its blood supply; untreated it can become infected and the cartilage can die, causing a septal perforation and saddle nose deformity. It needs same-day ENT incision and drainage.",
      answerLabel: "Septal haematoma",
      rule: "Nose injury and a boggy septum: drain today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman with asthma has bilateral nasal blockage and loss of smell for two years. Her symptoms flare after taking ibuprofen. Rhinoscopy shows pale grey, insensate, mobile swellings in both nasal cavities.",
      lead: "Which is the most likely cause of her obstruction?",
      options: [
        { text: "Chronic rhinosinusitis with nasal polyps", why: "Correct. Bilateral pale grey insensate polyps with asthma, anosmia and NSAID sensitivity." },
        { text: "Allergic rhinitis", why: "Causes turbinate swelling, not polyps, and smell loss is less marked.", errorType: "reading" },
        { text: "Sinonasal carcinoma", why: "Usually unilateral, with bleeding; bilateral mobile polyps are benign.", errorType: "discrimination" },
        { text: "Septal deviation", why: "Fixed structural narrowing without polyps or smell loss.", errorType: "discrimination" },
        { text: "Rhinitis medicamentosa", why: "Requires decongestant overuse and does not form polyps.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bilateral polyps with asthma and NSAID sensitivity suggest aspirin-exacerbated respiratory disease, a form of chronic rhinosinusitis with polyps.",
      rule: "Pale grey grapes, both sides, asthma: polyps.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man of Southern Chinese heritage has three months of right nasal blockage and right ear fullness. Otoscopy shows a right middle ear effusion; he has a firm lump in the upper right neck.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent ENT nasendoscopy to examine the nasopharynx", why: "Correct. Unilateral adult effusion with nasal obstruction and a neck lump suggests nasopharyngeal carcinoma." },
        { text: "Grommet insertion", why: "Treats the effusion but misses the cause.", errorType: "sequencing" },
        { text: "Trial of intranasal corticosteroid for three months", why: "Delays diagnosis of a likely malignancy.", errorType: "threshold" },
        { text: "Skin prick allergy testing", why: "Does not explain unilateral effusion and a neck lump.", errorType: "application" },
        { text: "Oral antibiotics for otitis media", why: "No infection features; misses the tumour.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "An adult with a unilateral middle ear effusion needs the nasopharynx examined; with nasal obstruction and a neck lump, nasopharyngeal carcinoma is the concern.",
      rule: "Adult, one-sided glue ear: look in the nasopharynx.",
    },
    q5: {
      kind: "management",
      stem: "A 24-year-old woman has perennial bilateral blocked nose, sneezing and clear discharge. She has house dust mite sensitivity and no red flags. She has not tried any treatment.",
      lead: "What is the most appropriate first-line management?",
      options: [
        { text: "Regular intranasal corticosteroid with correct technique, saline and allergen reduction", why: "Correct. The mainstay for persistent allergic rhinitis with obstruction." },
        { text: "Topical decongestant spray daily", why: "Causes rebound congestion if used for more than a few days.", errorType: "knowledge" },
        { text: "Septoplasty", why: "The obstruction is mucosal, not structural.", errorType: "mechanism" },
        { text: "Long-term oral corticosteroids", why: "Systemic risks outweigh benefits for rhinitis.", errorType: "application" },
        { text: "Urgent ENT referral", why: "No red flags; manage in primary care first.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Intranasal corticosteroids reduce mucosal inflammation and are most effective for obstruction; antihistamines help sneezing and itch.",
      rule: "Allergic blockage: steroid spray, daily, done right.",
    },
  },
  levels: {
    "Air flows through the nasal valve past turbinates that swell and shrink": { beginner: "Air passes through a narrow gap in the nose" },
    "Mucosa swells (viral, allergic or drug-induced rhinitis)": { beginner: "The nose lining swells" },
    "Septum, valve, turbinates or adenoids narrow the airway": { beginner: "The nose is narrowed by its shape" },
    "Inflamed sinus mucosa forms polyps (chronic rhinosinusitis)": { beginner: "Soft growths fill the nose" },
    "A tumour fills one side of the nose": { beginner: "A growth blocks one side" },
    "Bilateral, fluctuating blockage with sneezing, itch and clear discharge": { beginner: "Blocked both sides with sneezing" },
    "Fixed unilateral obstruction, with bleeding or discharge in tumour": { beginner: "Always blocked on one side" },
    "Nasendoscopy shows polyps, a deviated septum or a mass; CT maps the sinuses": { beginner: "A camera or scan shows the cause" },
    "Sleep-disordered breathing, septal abscess, or neonatal airway obstruction": { beginner: "Poor sleep or a dangerous swelling" },
  },
  enquiry: {
    opening: "Some people with a wide-open nose on examination feel blocked, and some with a narrow one feel fine.",
    questions: [
      {
        question: "Why does the feeling of nasal blockage often not match measured airflow?",
        status: "emerging",
        answer: {
          beginner: "The feeling of air moving in the nose comes partly from cool-sensing nerves, not just from how much air goes through.",
          student: "Trigeminal cold receptors (TRPM8) detect mucosal cooling by airflow; menthol stimulates them and makes the nose feel clearer without changing resistance. Measurements such as rhinomanometry correlate only modestly with symptoms.",
          advanced: "Computational airflow studies suggest that local mucosal cooling and heat flux relate better to perceived patency than resistance does, which may explain empty nose syndrome after excessive turbinate surgery; the evidence is still developing.",
        },
        discriminate: "Does measured mucosal heat loss predict symptom improvement after septoplasty better than change in nasal resistance?",
        limits: "Studies are small, measurements vary with the nasal cycle, and perception is influenced by expectation.",
        claims: ["ENP-NOB-010"],
      },
    ],
  },
  sources: [S.cksAllergicRhinitis, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-NOB-010", text: "Nasal airflow, the internal nasal valve and the nasal cycle; mechanisms and features of viral, allergic, non-allergic and drug-induced rhinitis including rhinitis medicamentosa; septal deviation, valve collapse, turbinate and adenoid hypertrophy, choanal atresia and septal haematoma; chronic rhinosinusitis with nasal polyps and aspirin sensitivity; sinonasal and nasopharyngeal tumours and angiofibroma; complications including sleep-disordered breathing, septal abscess and saddle nose; perception of airflow by trigeminal cold receptors. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-NOB-001", text: "Allergic rhinitis (CKS): give advice on saline irrigation and avoiding an identified allergen; use an as-needed intranasal or non-sedating oral antihistamine for mild or intermittent symptoms, and a regular intranasal corticosteroid during allergen exposure for moderate to severe persistent symptoms or if first treatment fails; review after 2 to 4 weeks. If refractory, offer a combined intranasal antihistamine and corticosteroid spray, possible add-ons (intranasal decongestant, intranasal anticholinergic, leukotriene receptor antagonist) and, in adults with severe uncontrolled symptoms, a short oral corticosteroid course. Refer to allergy or ENT for red flags, persistent symptoms, uncertain diagnosis, when allergen avoidance is planned (allergy testing may be needed) or to consider immunotherapy. Complications include asthma, sinusitis and nasal polyps.", source: "nice-cks-allergic-rhinitis", locator: "Summary", review: "unreviewed" },
    { id: "ENP-NOB-020", text: "History and anterior rhinoscopy; skin prick tests or specific IgE; nasendoscopy; CT sinuses before surgery; MRI and biopsy for a mass; same-day drainage of septal haematoma; airway and urgent review for neonatal choanal atresia; allergen avoidance, saline, intranasal corticosteroid and antihistamine for allergic rhinitis; stopping decongestants for rhinitis medicamentosa; intranasal and short oral corticosteroid for polyps; septoplasty, turbinate reduction and endoscopic sinus surgery; adenoidectomy for children with sleep-disordered breathing; urgent suspected cancer referral for unilateral red flags; cystic fibrosis testing for polyps in children; allergy clinic and immunotherapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
