import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cholesteatoma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const cholesteatoma: TopicPage = {
  slug: "cholesteatoma",
  vignette: {
    text:
      "A 34-year-old man has had a smelly discharge from his left ear on and off for a year. Several courses of antibiotic drops helped for a week or two each time. His hearing on that side has slowly worsened. He had repeated ear infections and grommets as a child. Otoscopy shows crust and white flaky debris in a pocket at the top of the eardrum.",
    question: "Why does the discharge keep returning after drops, and why does this ear need a specialist rather than another course?",
    reveal:
      "Cholesteatoma. Skin has grown into a retraction pocket in the upper part of the eardrum and sheds keratin into the middle ear, where it becomes infected and slowly erodes bone. Drops calm the infection but cannot remove the sac. He needs referral to ear, nose and throat surgeons for microscopic examination, audiometry, imaging and surgical removal.",
  },
  summary: {
    beginner:
      "A cholesteatoma is a pocket of skin growing in the wrong place, behind the eardrum. It is not a cancer, but the trapped dead skin gets infected and slowly wears away the tiny hearing bones and the bone around the ear. It causes a smelly, runny ear that keeps coming back and gradual hearing loss on one side. Only an operation removes it.",
    student:
      "Cholesteatoma is an expanding sac of keratinising squamous epithelium in the middle ear and mastoid. Most are acquired, from a retraction pocket of the pars flaccida (attic) caused by long-standing Eustachian tube dysfunction; a few are congenital (a white mass behind an intact drum in a child). It presents with persistent or recurrent foul-smelling otorrhoea that responds poorly to antibiotics and progressive unilateral conductive hearing loss. Otoscopy: attic crust, retraction pocket or perforation with white keratin debris, or granulation tissue. Bone erosion causes complications: ossicular destruction, facial nerve palsy, labyrinthine fistula with vertigo, sensorineural loss, mastoiditis, meningitis, intracranial abscess and venous sinus thrombosis. Refer to ear, nose and throat (ENT); assess with otomicroscopy, audiometry and CT of the temporal bones; treat with mastoid surgery and follow up for residual or recurrent disease.",
    advanced:
      "Erosion is driven by inflammation rather than pressure alone: infected keratin and the surrounding granulation tissue release cytokines and enzymes that activate osteoclasts. Theories of acquired disease (retraction, epithelial migration through a perforation, basal cell hyperplasia, metaplasia) are not mutually exclusive. The choice between canal wall up and canal wall down surgery trades a dry, self-cleaning ear against a higher chance of residual disease, and diffusion-weighted MRI now replaces many second-look operations.",
  },
  normal: {
    beginner: "The eardrum and three tiny bones carry sound to the inner ear. A narrow tube to the back of the nose keeps the air pressure behind the drum equal to the outside. Ear canal skin slowly moves outwards and clears itself.",
    student:
      "The middle ear is an air-filled, mucosa-lined space ventilated by the Eustachian tube. The tympanic membrane has a stiff pars tensa and a thin upper pars flaccida. Canal skin is keratinising squamous epithelium that migrates laterally; the middle ear normally contains none.",
    advanced: "The facial nerve, lateral semicircular canal, tegmen and sigmoid sinus lie within millimetres of the attic and mastoid antrum, which explains the pattern of complications.",
  },
  keyPoints: [
    "Persistent smelly ear discharge that fails antibiotic drops: think cholesteatoma.",
    "Look at the top of the drum: attic crust or a pocket of white debris.",
    "It is not malignant but erodes bone: ossicles, facial nerve, labyrinth, skull base.",
    "Refer to ENT; treatment is surgical.",
    "Facial weakness, vertigo, severe headache or fever with a discharging ear: same-day referral.",
  ],
  mechanism: [
    {
      id: "tube",
      kind: "trigger",
      label: "Long-standing Eustachian tube dysfunction",
      why: {
        beginner: "The tube that lets air into the middle ear works poorly, often since childhood ear problems.",
        student: "Associated with recurrent otitis media, glue ear, grommets, cleft palate and Down syndrome. Congenital cholesteatoma is a separate, rare route from an epithelial rest.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "pocket",
      kind: "process",
      label: "Negative pressure retracts the pars flaccida into the attic",
      from: [{ id: "tube", verb: "leaves the middle ear under-ventilated, so", type: "causes" }],
      why: {
        beginner: "The air behind the drum is absorbed and not replaced, so the thinnest part of the drum is sucked inwards and forms a pocket.",
        student: "Mucosal gas absorption without replacement creates negative pressure; the pars flaccida lacks a fibrous middle layer and retracts first.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "keratin",
      kind: "process",
      label: "Keratin is trapped and the sac expands",
      from: [{ id: "pocket", verb: "loses its self-cleaning, so", type: "causes" }],
      why: {
        beginner: "The pocket is lined with skin that keeps shedding. The dead skin cannot escape, so it builds up like a growing pearl.",
        student: "Epithelial migration fails in a deep narrow-necked pocket; desquamated keratin accumulates and the sac enlarges into the attic, antrum and mastoid.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "discharge",
      kind: "symptom",
      label: "Recurrent foul-smelling ear discharge",
      from: [{ id: "keratin", verb: "becomes infected, causing", type: "causes" }],
      why: {
        beginner: "Bacteria grow in the damp dead skin and make a smelly discharge. Drops cannot reach or remove it.",
        student: "Keratin debris is avascular and colonised, often by Pseudomonas and anaerobes; topical antibiotics reduce discharge temporarily but the reservoir remains.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "erosion",
      kind: "process",
      label: "Inflammation erodes surrounding bone",
      from: [
        { id: "keratin", verb: "provokes", type: "causes" },
        { id: "discharge", verb: "infection accelerates", type: "worsens" },
      ],
      predict: "Which structures lie closest to the attic and mastoid antrum, and what would damage to each look like?",
      why: {
        beginner: "The inflamed sac slowly dissolves the bone it touches.",
        student: "Granulation tissue around the sac releases inflammatory mediators and enzymes that activate osteoclasts; erosion is faster when the sac is infected.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "hearing",
      kind: "sign",
      label: "Progressive unilateral conductive hearing loss",
      from: [{ id: "erosion", verb: "destroys the ossicles, causing", type: "causes" }],
      why: {
        beginner: "The tiny hearing bones are worn away, so sound is not passed on.",
        student: "The long process of the incus is usually lost first. Hearing may be deceptively good if the sac itself bridges the gap and conducts sound.",
      },
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Conductive loss on audiometry; bone erosion on CT",
      from: [{ id: "erosion", verb: "is shown by", type: "reveals" }],
      why: "An air-bone gap on the affected side. CT of the temporal bones shows a soft tissue mass with blunting of the scutum and ossicular erosion, and maps the anatomy for surgery.",
      claims: ["ENT-CHOL-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Facial palsy, labyrinthine fistula, mastoiditis and intracranial infection",
      from: [{ id: "erosion", verb: "can extend to cause", type: "risk" }],
      why: {
        beginner: "If the bone over the face nerve, the balance organ or the brain is breached, the result can be a drooping face, spinning, deafness or a brain infection.",
        student: "Facial canal: lower motor neurone palsy. Lateral semicircular canal: fistula with vertigo. Labyrinth: sensorineural loss. Tegmen and sigmoid plate: meningitis, extradural, temporal lobe or cerebellar abscess, and venous sinus thrombosis.",
      },
      claims: ["ENT-CHOL-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Childhood otitis media and glue ear", "Grommets", "Cleft palate", "Down syndrome", "Previous ear surgery"] },
    { label: "Features", items: ["Smelly discharge", "Unilateral hearing loss", "Attic crust", "White keratin debris", "Granulation or aural polyp"] },
    { label: "Complications", items: ["Ossicular erosion", "Facial nerve palsy", "Labyrinthine fistula", "Sensorineural hearing loss", "Mastoiditis", "Meningitis", "Brain abscess", "Venous sinus thrombosis"] },
    { label: "Assessment", items: ["Otomicroscopy", "Pure-tone audiometry", "CT temporal bones", "Diffusion-weighted MRI"] },
    { label: "Treatment", items: ["Microsuction", "Topical antibiotics for infection", "Mastoidectomy", "Tympanoplasty and ossicular reconstruction", "Long-term follow-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent or recurrent foul-smelling ear discharge, usually painless", node: "discharge", presents: ["ear-and-nasal-discharge"], claims: ["ENT-CHOL-010"] },
      { text: "Gradual hearing loss in one ear", node: "hearing", presents: ["hearing-loss"] },
      { text: "Tinnitus or a feeling of fullness", node: "hearing", presents: ["tinnitus"] },
      { text: "Vertigo, facial weakness, ear pain, headache or fever: complications", node: "complications", presents: ["vertigo", "facial-weakness", "painful-ear"] },
    ],
    signs: [
      { text: "Attic crust, retraction pocket or perforation with white keratin debris", node: "keratin", claims: ["ENT-CHOL-010"] },
      { text: "Granulation tissue or an aural polyp", node: "erosion" },
      { text: "Conductive pattern on tuning fork tests: Rinne negative on the affected side, Weber lateralises to it", node: "hearing" },
      { text: "Lower motor neurone facial weakness, or nystagmus when pressure is applied to the ear canal (fistula sign)", node: "complications" },
    ],
    labs: [
      { text: "Pure-tone audiogram: air-bone gap on the affected side", node: "tests" },
      { text: "CT temporal bones: soft tissue in the attic with bony erosion", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Otoscopy of the whole drum, including the attic, after clearing discharge; tuning fork tests; facial nerve examination",
        shows: {
          beginner: "A crust or white flakes at the top of the eardrum is the tell-tale sign. The top of the drum is easy to miss.",
          student: "Attic crust, retraction pocket, marginal or attic perforation, keratin or granulation. A wax-like crust over the attic should be treated as suspicious. Tuning forks suggest a conductive loss.",
        },
        node: "keratin",
        claims: ["ENT-CHOL-001", "ENT-CHOL-020"],
      },
      { test: "Ear swab only if discharge persists despite treatment", shows: "Guides topical therapy; does not make or exclude the diagnosis.", node: "discharge", claims: ["ENT-CHOL-020"] },
    ],
    confirmatory: [
      { test: "Otomicroscopy with microsuction in ENT clinic", shows: "Direct view of the sac and its extent once debris is cleared; the diagnosis is clinical.", node: "keratin", claims: ["ENT-CHOL-020"] },
      { test: "Pure-tone audiometry", shows: "Degree and type of hearing loss in both ears, as a baseline before surgery. A sensorineural component suggests inner ear involvement.", node: "tests", claims: ["ENT-CHOL-020"] },
    ],
    definitive: [
      { test: "High-resolution CT of the temporal bones", shows: "Extent of disease and erosion of the ossicles, facial canal, lateral semicircular canal and tegmen, to plan surgery.", node: "tests", claims: ["ENT-CHOL-020"] },
      { test: "Diffusion-weighted MRI", shows: "Detects residual or recurrent cholesteatoma after surgery and can avoid a second-look operation; MRI of the brain if an intracranial complication is suspected.", node: "complications", claims: ["ENT-CHOL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day ENT assessment if there is facial weakness, vertigo, sudden hearing loss, mastoid swelling, severe headache, fever, neck stiffness or drowsiness with a discharging ear", claims: ["ENT-CHOL-001", "ENT-CHOL-020"] },
    ],
    firstLine: [
      { action: "Refer suspected cholesteatoma to ENT on a prompt (not routine watch-and-wait) basis; do not keep repeating antibiotic courses in primary care", claims: ["ENT-CHOL-001", "ENT-CHOL-020"] },
      { action: "While awaiting assessment: keep the ear dry, aural toilet by microsuction, and topical antibiotic drops (with or without steroid) to settle infection", claims: ["ENT-CHOL-020"] },
    ],
    definitive: [
      { action: "Surgical removal: mastoidectomy (canal wall up or canal wall down) with repair of the drum and, at the same or a later operation, ossicular reconstruction. The first aim is a safe, dry ear; hearing comes second", claims: ["ENT-CHOL-020"] },
      { action: "Long-term follow-up for residual or recurrent disease: clinic microscopy, diffusion-weighted MRI or a planned second-look operation; regular cleaning of a mastoid cavity", claims: ["ENT-CHOL-001", "ENT-CHOL-020"] },
    ],
    escalation: [
      { action: "Intracranial or other serious complication: admit, intravenous antibiotics, urgent imaging, joint ENT and neurosurgical care and urgent mastoid surgery", claims: ["ENT-CHOL-001", "ENT-CHOL-020"] },
      { action: "Patient unfit for or declining surgery: regular microsuction and topical treatment under ENT, accepting the ongoing risk; hearing aid options (including bone conduction) for residual loss", claims: ["ENT-CHOL-020"] },
    ],
  },
  reasoning: [
    { answer: "The Eustachian tube ventilates the middle ear, the drum and ossicles conduct sound, and canal skin clears itself by migrating outwards. There is no skin in the middle ear." },
    { answer: "Poor ventilation retracts the upper drum into a pocket lined with skin that can no longer clean itself." },
    { answer: "Keratin accumulates and becomes infected; the inflamed sac erodes the ossicles and then the bone over the facial nerve, labyrinth and skull base." },
    { answer: "A chronically discharging, smelly ear with one-sided conductive hearing loss and debris in the attic." },
    { answer: "Otitis externa, chronic suppurative otitis media with a central perforation, a simple retraction pocket, wax, an aural polyp from another cause, and rarely malignancy of the ear canal or necrotising otitis externa." },
    { answer: "Facial palsy, vertigo, sensorineural loss, postauricular swelling, severe headache, fever, meningism or reduced consciousness mean the disease has breached bone." },
    { answer: "Medical treatment only controls infection. The sac must be removed surgically to make the ear safe, then hearing is reconstructed and the ear watched for recurrence." },
    { answer: "Any complication makes it urgent; disease in an only-hearing ear, a child (more aggressive disease) or a patient unfit for anaesthesia changes the surgical approach and timing." },
  ],
  twist: {
    change: "The same man now cannot close his left eye and the corner of his mouth droops on that side, including the forehead.",
    consequence: "A lower motor neurone facial palsy in an ear with cholesteatoma means the facial canal is eroded or inflamed. This is not Bell's palsy: he needs same-day ENT assessment, imaging and urgent surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A cholesteatoma is histologically benign, yet it can cause meningitis.",
      prompt: "Explain how a non-malignant sac of skin reaches the meninges.",
      keyPoints: ["Retraction pocket traps keratin", "Sac expands and becomes infected", "Inflammation activates osteoclasts and erodes bone", "Thin tegmen separates the attic from the middle cranial fossa"],
      model: "Skin in a retraction pocket sheds keratin that cannot escape, so the sac enlarges and becomes infected. Inflammatory tissue around it activates osteoclasts and erodes adjacent bone. The roof of the attic and mastoid (tegmen) is thin; once breached, infection spreads directly to the meninges and brain.",
      rule: "Benign cells, destructive behaviour.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old with a history of grommets has had a smelly discharge from the right ear for four months despite three courses of drops. The upper part of the drum is hidden by a crust.",
      prompt: "What should be suspected and what is the next step?",
      keyPoints: ["Persistent discharge despite treatment", "Attic crust hides the pocket", "Suspect cholesteatoma", "Refer to ENT for microscopy"],
      model: "Cholesteatoma until proven otherwise. A crust over the attic can hide a retraction pocket full of keratin. Refer to ENT for examination under the microscope with microsuction, audiometry and imaging.",
      answerLabel: "Suspected cholesteatoma: refer to ENT",
      rule: "A discharging ear that will not dry needs the attic inspected.",
    },
    q3: {
      kind: "discrimination",
      stem: "Four adults have chronic ear discharge. Otoscopy is performed after cleaning.",
      lead: "Which finding most suggests cholesteatoma?",
      options: [
        { text: "A retraction pocket in the attic containing white flaky debris", why: "Correct. Keratin in a pars flaccida pocket is the typical appearance." },
        { text: "A dry central perforation of the pars tensa", why: "Typical of inactive mucosal chronic otitis media.", errorType: "discrimination" },
        { text: "A swollen, tender ear canal with pain on moving the pinna", why: "Suggests otitis externa.", errorType: "discrimination" },
        { text: "A dull drum with a fluid level and no discharge", why: "Suggests otitis media with effusion.", errorType: "reading" },
        { text: "A bulging red drum with fever", why: "Suggests acute otitis media.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cholesteatoma arises in the attic or at the drum margin and shows keratin debris; mucosal disease gives a central perforation.",
      rule: "Attic debris: cholesteatoma. Central perforation: mucosal disease.",
    },
    q4: {
      kind: "management",
      stem: "A 40-year-old woman has a confirmed attic cholesteatoma with a moderate conductive hearing loss. She is otherwise well and asks whether long-term antibiotic drops would be enough.",
      lead: "What is the most appropriate definitive treatment?",
      options: [
        { text: "Mastoid surgery to remove the cholesteatoma", why: "Correct. Only removal of the sac stops bone erosion." },
        { text: "Long-term topical antibiotic drops", why: "Controls discharge but leaves the eroding sac in place.", errorType: "mechanism" },
        { text: "Grommet insertion", why: "Ventilates the middle ear for effusion; does not remove established cholesteatoma.", errorType: "application" },
        { text: "A hearing aid alone", why: "Addresses hearing but not the destructive disease, and occluding a discharging ear can worsen it.", errorType: "sequencing" },
        { text: "Oral antibiotics for six weeks", why: "Does not penetrate avascular keratin and treats nothing definitively.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The aim of surgery is a safe, dry ear. Hearing reconstruction and follow-up for recurrence come after.",
      rule: "Cholesteatoma is a surgical disease.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man with a long history of a discharging left ear presents with two days of fever, severe headache and vomiting. He is drowsy and unsteady, veering to the left.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Emergency admission with intravenous antibiotics and urgent imaging of the brain and temporal bones", why: "Correct. Suspected intracranial complication (for example cerebellar abscess) of chronic ear disease." },
        { text: "Routine ENT referral", why: "The red flags make this an emergency.", errorType: "threshold" },
        { text: "Topical antibiotic drops and review in a week", why: "Treats the ear canal while an intracranial infection progresses.", errorType: "application" },
        { text: "Epley manoeuvre", why: "Unsteadiness here is cerebellar with systemic illness, not positional vertigo.", errorType: "discrimination" },
        { text: "Outpatient audiometry", why: "Hearing assessment can wait; the brain cannot.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Fever, headache, reduced consciousness and ataxia in a chronically discharging ear suggest meningitis or an abscess and need immediate hospital treatment with ENT and neurosurgical input.",
      rule: "Discharging ear plus headache, fever or drowsiness: emergency.",
      safetyCritical: true,
    },
  },
  levels: {
    "Long-standing Eustachian tube dysfunction": { beginner: "The ear's air tube works poorly" },
    "Negative pressure retracts the pars flaccida into the attic": { beginner: "The top of the eardrum is sucked in" },
    "Keratin is trapped and the sac expands": { beginner: "Dead skin builds up in a pocket" },
    "Recurrent foul-smelling ear discharge": { beginner: "Smelly, runny ear that keeps returning" },
    "Inflammation erodes surrounding bone": { beginner: "The pocket wears away bone" },
    "Progressive unilateral conductive hearing loss": { beginner: "Hearing fades in that ear" },
    "Conductive loss on audiometry; bone erosion on CT": { beginner: "Hearing test and scan show the damage" },
    "Facial palsy, labyrinthine fistula, mastoiditis and intracranial infection": { beginner: "Face droop, spinning or brain infection" },
  },
  enquiry: {
    opening: "Skin on the hand does no harm to the bone beneath it. Skin in the middle ear dissolves the bone it rests on.",
    questions: [
      {
        question: "How does a sac of ordinary skin erode bone: by pressure or by chemistry?",
        status: "debated",
        answer: {
          beginner: "Both ideas have been put forward. The growing lump presses on bone, but the stronger view today is that the inflamed, infected tissue around it sends signals that switch on the body's own bone-dissolving cells.",
          student: "Pressure necrosis was the older explanation. Current teaching favours inflammation: the granulation tissue (perimatrix) and infected keratin release cytokines and enzymes that recruit and activate osteoclasts, which is why infected cholesteatomas erode faster than dry ones.",
          advanced: "Osteoclast activation through inflammatory cytokine and RANK ligand signalling, matrix metalloproteinases and bacterial biofilm products have all been implicated, and their relative contributions are not agreed. Pressure may act mainly by provoking that inflammatory response rather than by direct necrosis.",
        },
        discriminate: "If pressure alone were responsible, erosion should track the size of the sac; if inflammation dominates, it should track infection and inflammatory activity in the surrounding tissue.",
        limits: "Much of the evidence comes from surgical specimens and laboratory models, which show association at one point in time rather than cause over years.",
        claims: ["ENT-CHOL-010"],
      },
    ],
  },
  sources: [S.cksChol, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-CHOL-010", text: "Middle ear anatomy and ventilation, formation of attic retraction pockets, keratin accumulation and infection, mechanisms of bone erosion, typical otoscopic appearance, the pattern of ossicular loss, and the anatomical basis of facial nerve, labyrinthine and intracranial complications. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-CHOL-001", text: "Cholesteatoma is a benign but locally invasive mass of keratinising squamous epithelium in the middle ear or mastoid, usually acquired (retraction pocket, perforation or implantation) and rarely congenital. Complications include recurrent infection, hearing loss, temporal bone erosion with facial palsy, vertigo, mastoiditis, meningitis and intracranial abscess. Suspect with recurrent or persistent unilateral purulent discharge, progressive hearing loss or tinnitus, ear pain, vertigo or facial weakness (advanced disease). Examine both ears for a white mass, retraction pocket with debris, perforation or bone erosion, plus head, neck and cranial nerves; if the drum cannot be seen, treat empirically or refer for otomicroscopy. Admit as an emergency for advanced disease or serious complications; otherwise prompt ENT referral for audiology, imaging, diagnosis, surgery and follow-up. Prolonged follow-up after surgery detects residual or recurrent disease.", source: "nice-cks-cholesteatoma", locator: "CKS Cholesteatoma: Summary", review: "unreviewed" },
    { id: "ENT-CHOL-020", text: "Ear swab use; otomicroscopy, audiometry, CT and diffusion-weighted MRI; aural toilet and topical drops while waiting; mastoidectomy options; management of intracranial complications; non-surgical care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
