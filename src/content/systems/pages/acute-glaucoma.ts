import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute glaucoma (acute primary angle closure). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const acuteGlaucoma: TopicPage = {
  slug: "acute-glaucoma",
  vignette: {
    text:
      "A 68-year-old long-sighted woman develops severe pain around her right eye while watching television in a dim room in the evening. She sees coloured rings around the lamp, her vision in that eye is blurred and she has vomited twice. The eye is red, the cornea looks hazy and the pupil is oval, mid-dilated and does not react to light. The eye feels hard through the closed lid compared with the other side.",
    question: "Why did this start in dim light, and why is the pupil fixed and the cornea hazy?",
    reveal:
      "Acute angle-closure glaucoma. In a small, long-sighted eye the lens sits close to the iris. When the pupil is mid-dilated the iris presses against the lens, fluid is trapped behind it and bows the iris forward to shut the drainage angle. Pressure rises within hours, waterlogging the cornea and starving the iris muscle and optic nerve. This is a same-day emergency: lower the pressure medically and arrange laser iridotomy to both eyes.",
  },
  summary: {
    beginner:
      "The front of the eye is filled with a clear fluid that is made all the time and drains away through a tiny gutter where the iris meets the cornea. In some eyes the gutter is narrow and can suddenly shut. Fluid then has nowhere to go, the pressure inside the eye shoots up, and the eye becomes very painful, red and blurred, often with sickness. It can destroy the nerve of sight within hours to days, so it needs emergency treatment.",
    student:
      "Acute angle-closure glaucoma (AACG): sudden rise in intraocular pressure (IOP) because the peripheral iris blocks the trabecular meshwork. Risk factors: hypermetropia, older age, female sex, East Asian ancestry, a thick or cataractous lens, and pupil dilatation (dim light, antimuscarinic or sympathomimetic drugs, mydriatic drops). Features: severe ocular or periocular pain, headache, nausea and vomiting, blurred vision, haloes around lights, a red eye with circumcorneal injection, a hazy cornea, a fixed mid-dilated pupil and a stony-hard globe. Refer the same day to ophthalmology. Emergency treatment lowers IOP (topical pilocarpine, topical beta-blocker, systemic acetazolamide, analgesia and antiemetic); definitive treatment is laser peripheral iridotomy to both eyes, or lens extraction.",
    advanced:
      "The usual mechanism is relative pupillary block: iridolenticular contact is greatest in mid-dilatation, the posterior-to-anterior chamber pressure gradient bows the peripheral iris forward (iris bombe) and appositional closure follows. Plateau iris and lens-induced (phacomorphic) closure do not depend on pupillary block and may not be cured by iridotomy. At very high pressures the iris sphincter is ischaemic and may not respond to pilocarpine until pressure has fallen. Subacute, self-limiting attacks and chronic angle closure with peripheral anterior synechiae blur the line with chronic glaucoma.",
  },
  normal: {
    beginner: "A gland behind the iris makes clear fluid. It flows through the pupil to the front of the eye and drains out through a sieve in the angle between the iris and the cornea. Making and draining are balanced, so the pressure stays steady.",
    student:
      "Aqueous humour is secreted by the ciliary body into the posterior chamber, passes through the pupil into the anterior chamber and leaves mainly through the trabecular meshwork and canal of Schlemm in the iridocorneal angle, with a smaller uveoscleral route. Normal IOP is about 10 to 21 mmHg.",
    advanced: "IOP reflects aqueous production, outflow facility and episcleral venous pressure. Angle width depends on axial length, anterior chamber depth and lens thickness, and the lens thickens throughout life.",
  },
  keyPoints: [
    "Painful red eye with reduced vision, haloes and vomiting: think acute angle closure.",
    "Fixed, mid-dilated pupil and a hazy cornea are the discriminating signs.",
    "Long-sighted, older, dim light or a dilating drug: the classic setting.",
    "Same-day ophthalmology referral; start pressure-lowering treatment without delay.",
    "Laser peripheral iridotomy to both eyes prevents further attacks.",
  ],
  mechanism: [
    {
      id: "narrow",
      kind: "trigger",
      label: "Narrow angle plus a mid-dilated pupil",
      why: {
        beginner: "Small, long-sighted eyes are crowded at the front. Dim light or some medicines widen the pupil and bunch the iris up.",
        student: "Hypermetropia, a shallow anterior chamber and a thickening lens narrow the angle; mid-dilatation from dim light, antimuscarinics, sympathomimetics or mydriatic drops precipitates closure.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Pupillary block: aqueous trapped behind the iris",
      from: [{ id: "narrow", verb: "presses iris on lens, causing", type: "causes" }],
      why: {
        beginner: "The iris sits tightly on the lens, so fluid cannot get through the pupil.",
        student: "Iris-lens contact is greatest in mid-dilatation; aqueous accumulates in the posterior chamber.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "closure",
      kind: "process",
      label: "Iris bows forward and closes the drainage angle",
      from: [{ id: "block", verb: "pushes the iris forward, which", type: "causes" }],
      predict: "Fluid is still being made but can no longer reach the drain. What happens to the pressure, and how quickly?",
      why: {
        beginner: "The trapped fluid balloons the iris forward until it covers the drain.",
        student: "Iris bombe brings the peripheral iris against the trabecular meshwork, stopping outflow.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "iop",
      kind: "lab",
      label: "Intraocular pressure rises steeply",
      from: [{ id: "closure", verb: "stops outflow, so", type: "causes" }],
      why: {
        beginner: "Fluid keeps being made with no way out, so the eye becomes rock hard.",
        student: "Tonometry shows a markedly raised IOP, often above 40 mmHg; the globe feels hard on gentle palpation.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "cornea",
      kind: "sign",
      label: "Corneal oedema: hazy cornea, haloes, blurred vision",
      from: [{ id: "iop", verb: "forces fluid into the cornea, giving", type: "causes" }],
      why: {
        beginner: "The clear window at the front becomes waterlogged and misty, so lights have rainbow rings.",
        student: "High pressure overwhelms the endothelial pump; epithelial oedema scatters light.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe eye pain, headache, nausea and vomiting",
      from: [{ id: "iop", verb: "stretches and inflames the eye, causing", type: "causes" }],
      why: {
        beginner: "The swollen, inflamed eye is very painful and the pain makes people sick.",
        student: "Trigeminal pain with a vagal response; systemic symptoms can dominate and mimic migraine or an abdominal emergency.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "pupil",
      kind: "sign",
      label: "Fixed mid-dilated pupil and red eye",
      from: [{ id: "iop", verb: "makes the iris ischaemic, giving", type: "causes" }],
      why: {
        beginner: "The iris muscle is starved of blood and stops working, and the blood vessels around the cornea swell.",
        student: "Sphincter ischaemia fixes the pupil, often vertically oval; circumcorneal (ciliary) injection.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "nerve",
      kind: "complication",
      label: "Optic nerve damage and permanent visual loss",
      from: [{ id: "iop", verb: "if not lowered quickly causes", type: "risk" }],
      why: {
        beginner: "High pressure squeezes the nerve of sight and its blood supply.",
        student: "Ischaemic and mechanical injury to the optic nerve head; retinal vascular occlusion can also follow.",
      },
      claims: ["EYE-AG-010"],
    },
    {
      id: "fellow",
      kind: "complication",
      label: "Fellow eye attack and chronic angle closure",
      from: [{ id: "narrow", verb: "is present in both eyes, risking", type: "risk" }],
      why: {
        beginner: "The other eye has the same shape, so it can do the same thing.",
        student: "The anatomy is bilateral; adhesions (peripheral anterior synechiae) after an attack cause chronic pressure rise.",
      },
      claims: ["EYE-AG-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Hypermetropia", "Older age", "Female sex", "East Asian ancestry", "Thick or cataractous lens", "Family history"] },
    { label: "Precipitants", items: ["Dim light", "Antimuscarinic drugs", "Sympathomimetic drugs", "Tricyclic antidepressants", "Mydriatic drops"] },
    { label: "Features", items: ["Severe eye pain", "Haloes around lights", "Vomiting", "Hazy cornea", "Fixed mid-dilated pupil", "Hard globe"] },
    { label: "Lowering pressure", items: ["Pilocarpine drops", "Topical beta-blocker", "Acetazolamide", "Osmotic agent in hospital"] },
    { label: "Definitive", items: ["Laser peripheral iridotomy to both eyes", "Lens extraction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in or around one eye, with headache", node: "pain", presents: ["eye-pain-discomfort", "headache"] },
      { text: "Blurred vision and coloured haloes around lights", node: "cornea", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Nausea and vomiting", node: "pain", presents: ["nausea", "vomiting"] },
      { text: "Earlier brief episodes of blur and haloes in the evening that settled with sleep", node: "block" },
    ],
    signs: [
      { text: "Red eye with injection around the cornea", node: "pupil", presents: ["red-eye"] },
      { text: "Hazy cornea", node: "cornea" },
      { text: "Fixed, mid-dilated, often oval pupil", node: "pupil" },
      { text: "Globe feels hard compared with the other eye", node: "iop" },
      { text: "Reduced visual acuity", node: "cornea" },
    ],
    labs: [
      { text: "Markedly raised intraocular pressure on tonometry", node: "iop" },
      { text: "Closed angle on gonioscopy; shallow anterior chamber in both eyes", node: "closure" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, pupil examination and inspection of the cornea with a pen torch",
        shows: {
          beginner: "Blurred sight, a misty cornea and a pupil that does not move.",
          student: "Reduced acuity, corneal haze and a fixed mid-dilated pupil make the diagnosis likely enough to refer immediately; do not delay for tests.",
        },
        node: "pupil",
        claims: ["EYE-AG-001", "EYE-AG-020"],
      },
    ],
    confirmatory: [
      { test: "Tonometry", shows: "A markedly raised intraocular pressure (normal is about 10 to 21 mmHg).", node: "iop", claims: ["EYE-AG-020"] },
      { test: "Slit-lamp examination", shows: "Corneal oedema, a shallow anterior chamber, and cells and flare.", node: "cornea", claims: ["EYE-AG-020"] },
    ],
    definitive: [
      { test: "Gonioscopy of both eyes", shows: "A contact lens with mirrors views the angle directly: closed in the affected eye and narrow in the other.", node: "closure", claims: ["EYE-AG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day emergency referral to ophthalmology; do not wait for the pain to settle", claims: ["EYE-AG-001", "EYE-AG-020"] },
      { action: "While awaiting transfer: lie the person flat on their back without a pillow, give analgesia and an antiemetic, and do not cover or patch the eye", detail: "Lying supine lets the lens fall back from the iris; darkness or a patch dilates the pupil.", claims: ["EYE-AG-020"] },
    ],
    firstLine: [
      { action: "Lower the pressure medically: topical pilocarpine to constrict the pupil, a topical beta-blocker such as timolol, and systemic acetazolamide", detail: { beginner: "One drop makes the pupil small and pulls the iris off the drain; the others slow the making of fluid.", student: "Pilocarpine opens the angle by miosis; timolol and acetazolamide reduce aqueous production. Topical steroid is often added for inflammation." }, claims: ["EYE-AG-020"] },
    ],
    definitive: [
      { action: "Laser peripheral iridotomy to the affected eye once the cornea clears, and prophylactically to the fellow eye", detail: "A small hole in the peripheral iris lets aqueous bypass the pupil and removes the pupillary block.", claims: ["EYE-AG-020"] },
    ],
    escalation: [
      { action: "If pressure does not fall: intravenous osmotic agent under specialist care, then lens extraction or drainage surgery", claims: ["EYE-AG-020"] },
      { action: "Review medicines that dilate the pupil and explain the symptoms that need urgent review", claims: ["EYE-AG-020"] },
    ],
  },
  reasoning: [
    { answer: "Aqueous is made by the ciliary body, passes through the pupil and drains through the trabecular meshwork in the angle; pressure stays at about 10 to 21 mmHg." },
    { answer: "In a crowded eye a mid-dilated pupil causes pupillary block, the iris bows forward and closes the angle." },
    { answer: "Pressure rises within hours: the cornea becomes oedematous, the iris ischaemic and the optic nerve is damaged." },
    { answer: "Painful red eye with blurred vision, haloes, vomiting, a hazy cornea and a fixed mid-dilated pupil." },
    { answer: "Anterior uveitis (small irregular pupil), keratitis (corneal staining), scleritis, migraine or cluster headache, and giant cell arteritis." },
    { answer: "Any painful red eye with reduced vision needs same-day ophthalmology; vomiting and headache must not distract from examining the eye." },
    { answer: "Lower the pressure first with drops and acetazolamide, then remove the cause with iridotomy, and protect the other eye." },
    { answer: "A cornea too cloudy for laser, a plateau iris or a swollen lens changes the definitive procedure; failure to respond needs osmotic agents or surgery." },
  ],
  twist: {
    change: "The same red, painful eye has a small, irregular pupil, marked photophobia, a clear cornea and a normal pressure.",
    consequence: "This is anterior uveitis, not angle closure. The pupil is dilated with a cycloplegic and steroid drops are given under ophthalmology, the opposite of constricting it with pilocarpine.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how watching television in a dim room can precipitate an attack in a long-sighted eye.",
      prompt: "Follow the aqueous from where it is made to where it should drain.",
      keyPoints: ["Short eye with shallow anterior chamber and narrow angle", "Mid-dilated pupil increases iris-lens contact", "Aqueous trapped behind the iris bows it forward", "Angle closes, outflow stops, pressure rises"],
      model: "A hypermetropic eye is short, so the lens sits close to the iris and the angle is narrow. In dim light the pupil is mid-dilated and the iris presses most firmly on the lens, blocking flow through the pupil. Aqueous collects behind the iris and pushes its periphery forward onto the trabecular meshwork. Outflow stops while production continues, so pressure rises rapidly.",
      rule: "Crowded eye plus mid-dilated pupil shuts the drain.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman attends with headache and vomiting. One eye is red with a hazy cornea and a pupil that is larger than the other and unreactive.",
      prompt: "What is the diagnosis and the next step?",
      keyPoints: ["Red eye with reduced vision", "Hazy cornea", "Fixed mid-dilated pupil", "Emergency ophthalmology referral"],
      model: "Acute angle-closure glaucoma. Refer to ophthalmology as an emergency and start pressure-lowering treatment.",
      answerLabel: "Acute angle-closure glaucoma",
      rule: "Vomiting and headache: look at the eyes.",
    },
    q3: {
      kind: "management",
      stem: "A 66-year-old woman has a confirmed acute angle-closure attack in the left eye. Her pressure has been controlled with drops and acetazolamide and the cornea has cleared.",
      lead: "Which treatment prevents recurrence?",
      options: [
        { text: "Laser peripheral iridotomy to both eyes", why: "Correct. It bypasses the pupillary block, and the fellow eye shares the anatomy." },
        { text: "Long-term pilocarpine drops to the left eye only", why: "Does not remove the block and leaves the fellow eye at risk.", errorType: "application" },
        { text: "Laser iridotomy to the left eye only", why: "The other eye has the same narrow angle and a high risk of an attack.", errorType: "knowledge" },
        { text: "Pan-retinal photocoagulation", why: "Treats retinal ischaemia, not pupillary block.", errorType: "mechanism" },
        { text: "Atropine drops", why: "Dilating the pupil worsens angle closure.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Medical treatment buys time; iridotomy (or lens extraction) removes the mechanism, in both eyes.",
      rule: "Treat the attack, laser both eyes.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 58-year-old man has a painful red eye with reduced vision.",
      lead: "Which finding most favours acute angle closure over anterior uveitis?",
      options: [
        { text: "A fixed, mid-dilated pupil with a hazy cornea", why: "Correct. Uveitis gives a small, sometimes irregular pupil with a clear cornea." },
        { text: "Photophobia", why: "Present in both, and prominent in uveitis.", errorType: "discrimination" },
        { text: "Redness around the corneal edge", why: "Ciliary injection occurs in both.", errorType: "discrimination" },
        { text: "A small irregular pupil", why: "This is the sign of uveitis with posterior synechiae.", errorType: "knowledge" },
        { text: "Sticky discharge", why: "Suggests conjunctivitis, which does not reduce vision.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pupil size and corneal clarity separate the two main causes of a painful red eye with reduced vision.",
      rule: "Big fixed pupil: closure. Small pupil: uveitis.",
    },
    q5: {
      kind: "management",
      stem: "A GP sees a woman at home with a suspected acute attack. An ambulance to the eye unit will take 40 minutes.",
      lead: "Which advice is most appropriate while waiting?",
      options: [
        { text: "Lie flat on her back with the eye uncovered", why: "Correct. Supine posture lets the lens fall back, and light keeps the pupil small." },
        { text: "Rest in a darkened room with an eye pad", why: "Darkness and occlusion dilate the pupil and worsen the block.", errorType: "mechanism" },
        { text: "Lie face down", why: "The lens moves forward and worsens the block.", errorType: "mechanism" },
        { text: "Take a sedating antihistamine for nausea", why: "Antimuscarinic effects dilate the pupil.", errorType: "application" },
        { text: "Wait to see whether the pain settles overnight", why: "Delay risks permanent optic nerve damage.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Simple measures favour a smaller pupil and a lens that sits further back; none replaces urgent treatment.",
      rule: "Flat on the back, eye uncovered, go now.",
    },
  },
  levels: {
    "Narrow angle plus a mid-dilated pupil": { beginner: "A crowded eye and a half-open pupil" },
    "Pupillary block: aqueous trapped behind the iris": { beginner: "Fluid is trapped behind the iris" },
    "Iris bows forward and closes the drainage angle": { beginner: "The iris balloons forward and covers the drain" },
    "Intraocular pressure rises steeply": { beginner: "Eye pressure shoots up" },
    "Corneal oedema: hazy cornea, haloes, blurred vision": { beginner: "Misty front window, rainbow rings, blurred sight" },
    "Severe eye pain, headache, nausea and vomiting": { beginner: "Bad eye pain, headache and sickness" },
    "Fixed mid-dilated pupil and red eye": { beginner: "Red eye with a pupil that will not move" },
    "Optic nerve damage and permanent visual loss": { beginner: "The nerve of sight is damaged for good" },
    "Fellow eye attack and chronic angle closure": { beginner: "The other eye can do the same" },
  },
  enquiry: {
    opening: "Many people have narrow angles on examination, yet only a few ever have an acute attack.",
    questions: [
      {
        question: "Should every person found to have narrow angles be given a preventive laser iridotomy?",
        status: "debated",
        answer: {
          beginner: "Not everyone with a narrow drain goes on to have an attack, so treating all of them means many laser treatments to prevent a few attacks. Doctors weigh each person's risk.",
          student: "The fellow eye of an acute attack is treated because its risk is high. For narrow angles found by chance, with normal pressure and no nerve damage, the yearly risk of an attack appears low, so prophylaxis is selective and guided by risk features.",
          advanced: "Population screening studies suggest a low conversion rate from primary angle-closure suspect to acute closure, which makes the number needed to treat large. Imaging of the anterior segment may refine risk, but which measurements best predict an attack is not settled, and results from one population may not transfer to another.",
        },
        discriminate: "Long follow-up of untreated narrow-angle eyes, with baseline anterior segment imaging, would show which features predict closure.",
        limits: "Attack rates differ between populations and the long-term effect of iridotomy on lens and cornea is incompletely known.",
        claims: ["EYE-AG-010", "EYE-AG-020"],
      },
    ],
  },
  sources: [S.cksRedEye, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-AG-010", text: "Aqueous humour production and outflow and the normal intraocular pressure range; risk factors and precipitants for angle closure; relative pupillary block, iris bombe and appositional closure; corneal oedema, iris ischaemia and the fixed mid-dilated pupil; systemic symptoms; optic nerve damage; fellow eye risk and peripheral anterior synechiae; plateau iris and phacomorphic closure; differentiation from anterior uveitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-AG-001", text: "NICE CKS Red eye (revised March 2026): serious or sight-threatening causes include acute glaucoma, anterior uveitis, corneal ulcer, contact lens-related keratitis or corneal foreign body, ophthalmia neonatorum, trauma (penetrating injury or high-velocity foreign body), chemical injury, scleritis and endophthalmitis. Assessment covers onset, pain, visual change, discharge, photophobia, contact lens use, trauma or chemical exposure, then inspection, visual acuity, fluorescein staining and pupil size and reactions. Red flags: reduced acuity, moderate to severe pain, headache, photophobia, ciliary injection, corneal staining, abnormal pupils, pain on pupil constriction, loss of red reflex, hyphaema or hypopyon. Referral need and urgency depend on the suspected cause and red flags.", source: "nice-cks-red-eye", locator: "CKS Red eye: Summary", review: "unreviewed" },
    { id: "EYE-AG-020", text: "Bedside recognition, tonometry, slit-lamp examination and gonioscopy; same-day emergency ophthalmology referral; supine positioning without covering the eye, analgesia and antiemetic; topical pilocarpine, topical beta-blocker and systemic acetazolamide; osmotic agents; laser peripheral iridotomy to both eyes; lens extraction or drainage surgery; review of pupil-dilating medicines. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
