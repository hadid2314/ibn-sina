import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chronic glaucoma (primary open-angle glaucoma). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const chronicGlaucoma: TopicPage = {
  slug: "chronic-glaucoma",
  vignette: {
    text:
      "A 67-year-old man of African-Caribbean heritage goes for a routine sight test because his reading glasses need renewing. He has no eye complaints, although he has clipped the kerb twice when parking. His mother went blind in old age. He reads the bottom line of the chart with each eye. The optometrist finds raised pressure in both eyes, a deep pale hollow in the centre of each optic disc, and missing patches in the upper outer part of his field of vision that he had not noticed.",
    question: "How can he have lost part of his sight without noticing, while still reading the bottom line of the chart?",
    reveal:
      "Chronic (primary open-angle) glaucoma. Slow failure of the eye's drain raises the pressure, which kills optic nerve fibres a few at a time. The fibres serving side vision go first and the brain fills in the gaps, so central reading vision stays sharp until late. Lost fibres cannot be restored, so treatment lowers the pressure for life with laser to the drain or daily drops, and with surgery if these fail.",
  },
  summary: {
    beginner:
      "Glaucoma is slow damage to the nerve that carries sight from the eye to the brain, usually because the pressure inside the eye is too high for it. It is painless and takes side vision first, so people do not notice until a lot has gone. Sight tests pick it up. Laser or daily drops lower the pressure and protect the sight that is left.",
    student:
      "Chronic glaucoma is a progressive optic neuropathy with characteristic optic disc cupping and visual field loss, most often primary open-angle glaucoma (POAG), in which the drainage angle is open but outflow through the trabecular meshwork is reduced. Raised intraocular pressure (IOP; normal roughly 10 to 21 mmHg) is the main modifiable risk factor. Other risks: age, family history, African or Caribbean family origin, myopia and diabetes. It is asymptomatic until late and usually found by an optometrist: raised IOP on tonometry, increased cup-to-disc ratio, and arcuate or nasal-step field defects. Treatment lowers IOP: selective laser trabeculoplasty or a prostaglandin analogue drop first, then other drops, then surgery (trabeculectomy).",
    advanced:
      "IOP is a risk factor and a treatment target, not the definition: many people with raised pressure never develop glaucoma (ocular hypertension), and a substantial minority with glaucoma have pressures in the statistically normal range (normal-tension glaucoma), where vascular perfusion and the mechanics of the lamina cribrosa are thought to matter. Lowering IOP slows progression in both.",
  },
  normal: {
    beginner: "The front of the eye is filled with a clear fluid that is made and drained all the time. The balance sets the pressure in the eye.",
    student:
      "Aqueous humour is secreted by the ciliary body, passes through the pupil into the anterior chamber and drains mainly through the trabecular meshwork into Schlemm's canal at the iridocorneal angle, with a smaller uveoscleral route. About a million retinal ganglion cell axons leave the eye at the optic disc.",
    advanced: "IOP is set by aqueous production, outflow resistance and episcleral venous pressure. It varies through the day and the measured value depends on corneal thickness.",
  },
  keyPoints: [
    "Painless and symptomless until late: found by sight tests, not by patients.",
    "The triad: raised eye pressure, a cupped optic disc, and peripheral visual field loss.",
    "The damage is irreversible; treatment only slows further loss.",
    "Laser trabeculoplasty or a prostaglandin analogue drop (such as latanoprost) is the usual first treatment.",
    "Timolol drops can cause bronchospasm and bradycardia: avoid in asthma and heart block.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, family history, African or Caribbean origin, myopia",
      why: {
        beginner: "Glaucoma becomes commoner with age, runs in families and is commoner and earlier in people of African or Caribbean family origin.",
        student: "Non-modifiable risks identify who to screen: first-degree relatives are advised to have regular sight tests. Long-term corticosteroid use (especially eye drops) can also raise IOP.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "outflow",
      kind: "process",
      label: "Trabecular meshwork drains aqueous poorly",
      from: [{ id: "risk", verb: "predispose to", type: "causes" }],
      why: {
        beginner: "The eye's drain is open but slowly silts up, so fluid leaves more slowly than it is made.",
        student: "The angle looks open on gonioscopy; resistance lies within the trabecular meshwork. This distinguishes it from angle closure, where the iris blocks the angle.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "iop",
      kind: "lab",
      label: "Raised intraocular pressure on tonometry",
      from: [{ id: "outflow", verb: "raises pressure, measured as", type: "reveals" }],
      why: {
        beginner: "A pressure test at the sight test shows a reading above the usual range.",
        student: "Goldmann applanation tonometry is the reference method. The rise is gradual, so the cornea stays clear and there is no pain, unlike acute angle closure.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "axons",
      kind: "process",
      label: "Retinal ganglion cell axons die at the optic nerve head",
      from: [{ id: "iop", verb: "over years damages the nerve, so", type: "causes" }],
      predict: "Nerve fibres are being lost a few at a time from the edge of the disc. What will the disc look like, and which part of vision will go first?",
      why: {
        beginner: "The pressure squeezes the nerve fibres where they leave the eye, and they slowly die.",
        student: "Mechanical strain at the lamina cribrosa and impaired perfusion of the nerve head interrupt axonal transport; ganglion cells die by apoptosis. Loss is permanent.",
      },
      uncertain: true,
      claims: ["EYE-CGL-010"],
    },
    {
      id: "cupping",
      kind: "sign",
      label: "Optic disc cupping",
      from: [{ id: "axons", verb: "thins the nerve rim, seen as", type: "causes" }],
      why: {
        beginner: "As fibres are lost, the hollow in the middle of the nerve head gets wider and deeper.",
        student: "Increased or asymmetric cup-to-disc ratio, thinning of the neuroretinal rim (often inferior and superior first), disc haemorrhages and bayoneting of vessels at the cup edge.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "field",
      kind: "lab",
      label: "Peripheral field defects on perimetry",
      from: [{ id: "axons", verb: "removes patches of vision, shown by", type: "reveals" }],
      why: {
        beginner: "A field test, pressing a button when lights appear, maps patches of missing side vision.",
        student: "Arcuate scotomas and a nasal step respect the horizontal midline because they follow the arching nerve fibre bundles. Fixation is spared until late.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "silent",
      kind: "symptom",
      label: "No symptoms until late, then tunnel vision",
      from: [{ id: "field", verb: "goes unnoticed, then is felt as", type: "causes" }],
      why: {
        beginner: "Each eye covers for the other and the brain fills in gaps, so people do not notice until they bump into things or have trouble driving.",
        student: "Overlapping binocular fields and cortical filling-in hide early defects. Central acuity is preserved, so the letter chart is normal until advanced disease.",
      },
      claims: ["EYE-CGL-010"],
    },
    {
      id: "blind",
      kind: "complication",
      label: "Irreversible sight loss",
      from: [{ id: "axons", verb: "if untreated progress to", type: "risk" }],
      why: {
        beginner: "Without treatment the tunnel narrows until central sight is lost too. Lost sight cannot be brought back.",
        student: "A leading cause of irreversible blindness and of loss of fitness to drive. Late presentation is the main risk factor for blindness.",
      },
      claims: ["EYE-CGL-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Raised intraocular pressure", "Older age", "Family history", "African or Caribbean family origin", "Myopia", "Diabetes", "Corticosteroid use"] },
    { label: "Findings", items: ["Raised pressure on tonometry", "Increased cup-to-disc ratio", "Arcuate scotoma and nasal step", "Open angle on gonioscopy"] },
    { label: "Related diagnoses", items: ["Ocular hypertension (raised pressure, no damage)", "Normal-tension glaucoma", "Chronic angle closure", "Secondary glaucoma (steroid, neovascular, uveitic)"] },
    { label: "Drops", items: ["Prostaglandin analogue (latanoprost)", "Beta-blocker (timolol)", "Carbonic anhydrase inhibitor (dorzolamide)", "Alpha-2 agonist (brimonidine)"] },
    { label: "Procedures", items: ["Selective laser trabeculoplasty", "Trabeculectomy", "Drainage tube surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: detected at a routine sight test", node: "silent" },
      { text: "Late: bumping into objects, difficulty driving or missing steps from loss of side vision", node: "silent", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "No pain, redness or haloes (these suggest angle closure)", node: "iop" },
    ],
    signs: [
      { text: "Normal central acuity until advanced disease", node: "silent" },
      { text: "Cupped optic disc with a thin rim, often asymmetric between the eyes", node: "cupping" },
      { text: "Relative afferent pupillary defect when damage is markedly asymmetric", node: "axons" },
    ],
    labs: [
      { text: "Intraocular pressure above the normal range (it may be normal in normal-tension glaucoma)", node: "iop" },
      { text: "Arcuate or nasal-step defects on automated perimetry", node: "field" },
      { text: "Thinned retinal nerve fibre layer on optical coherence tomography (OCT)", node: "cupping" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Optometrist assessment: tonometry, optic disc examination and automated visual fields",
        shows: {
          beginner: "The pressure, the look of the nerve and a map of side vision. Together they raise the suspicion.",
          student: "Case finding in the UK is by community optometrists, who refer suspected glaucoma or ocular hypertension to the hospital eye service. No single test is enough.",
        },
        node: "iop",
        claims: ["EYE-CGL-001", "EYE-CGL-020"],
      },
    ],
    confirmatory: [
      { test: "Goldmann applanation tonometry and central corneal thickness", shows: "Accurate pressure; a thick cornea overestimates and a thin cornea underestimates it.", node: "iop", claims: ["EYE-CGL-001"] },
      { test: "Gonioscopy", shows: "An open drainage angle, excluding angle closure and secondary causes.", node: "outflow", claims: ["EYE-CGL-001"] },
      { test: "Dilated stereoscopic slit-lamp examination of the optic disc, with a baseline disc image or OCT", shows: "Cupping and nerve fibre layer thinning, recorded as a baseline.", node: "cupping", claims: ["EYE-CGL-001"] },
    ],
    definitive: [
      { test: "Repeated standard automated perimetry over time", shows: "Reproducible field defects matching the disc, and the rate of progression, which sets how low the target pressure must be.", node: "field", claims: ["EYE-CGL-001", "EYE-CGL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Optometrist case finding with perimetry, slit-lamp disc examination, Goldmann-type tonometry and angle assessment; refer for a disc or field abnormality or a pressure of 24 mmHg or more (repeated first), never on non-contact tonometry alone; it is not an emergency unless there are features of acute angle closure", claims: ["EYE-CGL-001"] },
    ],
    firstLine: [
      { action: "Newly diagnosed, not advanced: offer 360° selective laser trabeculoplasty (not with pigment dispersion), or a generic prostaglandin analogue drop such as latanoprost if declined, unsuitable, awaiting laser or not enough alone; advanced disease at presentation goes to augmented surgery", detail: "Prostaglandin analogues increase uveoscleral outflow. Adverse effects: longer, darker lashes, darkening of the iris and skin around the eye, and redness.", claims: ["EYE-CGL-001"] },
      { action: "Demonstrate and watch drop technique when first prescribed; check adherence and technique before changing treatment", claims: ["EYE-CGL-001"] },
    ],
    definitive: [
      { action: "If pressure is not low enough despite good adherence, add or switch to another class, or offer laser or surgery: beta-blocker (timolol), carbonic anhydrase inhibitor (dorzolamide or brinzolamide) or alpha-2 agonist (brimonidine)", detail: "Beta-blockers and carbonic anhydrase inhibitors reduce aqueous production. Topical beta-blockers are absorbed systemically: avoid in asthma, bradycardia and heart block.", claims: ["EYE-CGL-001", "EYE-CGL-020"] },
      { action: "Lifelong monitoring of pressure, discs and fields at intervals set by risk of progression", claims: ["EYE-CGL-020"] },
    ],
    escalation: [
      { action: "Advanced disease, or progression despite drops from 2 classes and laser: glaucoma surgery (most often trabeculectomy) augmented with mitomycin C", claims: ["EYE-CGL-001"] },
      { action: "Advise on driving and the duty to tell the licensing agency when field loss affects fitness to drive; sight impairment registration and low vision support; advise first-degree relatives to have sight tests", claims: ["EYE-CGL-020"] },
    ],
  },
  reasoning: [
    { answer: "Aqueous is made by the ciliary body and drains through the trabecular meshwork; the balance sets eye pressure." },
    { answer: "Outflow resistance rises in an open angle, pressure climbs slowly and optic nerve fibres die." },
    { answer: "The disc cups and peripheral field is lost in arcuate patterns; the loss is permanent." },
    { answer: "Silently: found at a sight test as raised pressure, a cupped disc and field defects with normal acuity." },
    { answer: "Ocular hypertension, normal-tension glaucoma, chronic angle closure, secondary glaucoma, a physiologically large cup, and other optic neuropathies (compressive, ischaemic)." },
    { answer: "A painful red eye with haloes and a fixed mid-dilated pupil is acute angle closure. A pale disc beyond the cupping, or field loss respecting the vertical midline, suggests a neurological cause." },
    { answer: "Pressure is the only modifiable factor: lower it with laser or drops to a target, and monitor for life." },
    { answer: "Asthma or heart block rules out timolol; progression on treatment or advanced disease moves the plan to surgery." },
  ],
  twist: {
    change: "The same man has raised pressure in both eyes, but his optic discs and visual fields are entirely normal.",
    consequence: "This is ocular hypertension, not glaucoma. There is no nerve damage; the decision is whether his level of pressure and risk justify treatment to prevent glaucoma, or monitoring alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with chronic glaucoma can read the bottom line of the letter chart yet be unsafe to drive.",
      prompt: "Which fibres are lost first, and what does the letter chart test?",
      keyPoints: ["Axons are lost in arcuate bundles", "Peripheral field goes first", "Fixation and central acuity are spared until late", "The other eye and the brain fill in the gaps"],
      model: "Glaucoma destroys ganglion cell axons in arching bundles, producing peripheral and arcuate field defects. The letter chart tests only central (foveal) vision, which is spared until late, and overlapping fields and cortical filling-in hide the gaps, so acuity is normal while the field is badly constricted.",
      rule: "Glaucoma takes the field before the acuity.",
    },
    q2: {
      kind: "recognition",
      stem: "A symptom-free 70-year-old with a family history of blindness has eye pressures above normal, cup-to-disc ratios that are large and unequal, and a nasal step on field testing. The eyes are white and the angles are open.",
      prompt: "What is the diagnosis?",
      keyPoints: ["No symptoms", "Raised pressure", "Cupped discs", "Peripheral field loss with an open angle"],
      model: "Primary open-angle (chronic) glaucoma: raised pressure, disc cupping and matching field loss with an open angle.",
      answerLabel: "Chronic open-angle glaucoma",
      rule: "Pressure, cup, field.",
    },
    q3: {
      kind: "management",
      stem: "A 64-year-old with newly diagnosed primary open-angle glaucoma chooses eye drops rather than laser. She has well-controlled asthma.",
      lead: "Which drop is the most appropriate first choice?",
      options: [
        { text: "Latanoprost", why: "Correct. A prostaglandin analogue is the usual first-line drop, once daily and safe in asthma." },
        { text: "Timolol", why: "A beta-blocker absorbed systemically; it can provoke bronchospasm in asthma.", errorType: "application" },
        { text: "Pilocarpine", why: "A miotic used in angle closure; rarely used long term in open-angle disease.", errorType: "discrimination" },
        { text: "Atropine", why: "Dilates the pupil; it does not lower pressure and can precipitate angle closure.", errorType: "mechanism" },
        { text: "Prednisolone", why: "Steroid drops can raise intraocular pressure.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Prostaglandin analogues increase uveoscleral outflow and are first-line drops; beta-blocker drops are avoided in asthma and heart block.",
      rule: "Prostaglandin first; no timolol in asthma.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A patient started on a glaucoma drop six months ago notices that the lashes of the treated eye are longer and the iris has become browner.",
      lead: "Which drop is responsible?",
      options: [
        { text: "Latanoprost", why: "Correct. Prostaglandin analogues cause lash growth and iris and periocular pigmentation." },
        { text: "Timolol", why: "Adverse effects are systemic beta-blockade: bradycardia and bronchospasm.", errorType: "knowledge" },
        { text: "Dorzolamide", why: "Causes stinging and a bitter taste.", errorType: "knowledge" },
        { text: "Brimonidine", why: "Causes allergic redness, dry mouth and drowsiness.", errorType: "knowledge" },
        { text: "Pilocarpine", why: "Causes a small pupil, brow ache and dim vision.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Lash growth and iris darkening are characteristic of prostaglandin analogues; the iris change is permanent.",
      rule: "Long lashes, darker iris: prostaglandin.",
    },
    q5: {
      kind: "investigation",
      stem: "An optometrist refers a 58-year-old with raised eye pressures. Before chronic open-angle glaucoma is diagnosed, the drainage angle must be shown to be open.",
      lead: "Which test does this?",
      options: [
        { text: "Gonioscopy", why: "Correct. A contact lens with mirrors gives a direct view of the iridocorneal angle." },
        { text: "Tonometry", why: "Measures pressure, not the angle.", errorType: "discrimination" },
        { text: "Perimetry", why: "Maps the visual field.", errorType: "discrimination" },
        { text: "Fluorescein staining", why: "Shows corneal epithelial defects.", errorType: "application" },
        { text: "Fluorescein angiography", why: "Images the retinal circulation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Gonioscopy separates open-angle from angle-closure and secondary glaucomas, which are treated differently.",
      rule: "Gonioscopy looks at the angle.",
    },
  },
  levels: {
    "Age, family history, African or Caribbean origin, myopia": { beginner: "Age, family history, family origin, short sight" },
    "Trabecular meshwork drains aqueous poorly": { beginner: "The eye's drain slowly silts up" },
    "Raised intraocular pressure on tonometry": { beginner: "Pressure in the eye is high" },
    "Retinal ganglion cell axons die at the optic nerve head": { beginner: "Nerve fibres slowly die" },
    "Optic disc cupping": { beginner: "The nerve head looks hollowed out" },
    "Peripheral field defects on perimetry": { beginner: "Patches of side vision are missing" },
    "No symptoms until late, then tunnel vision": { beginner: "Nothing is noticed until late" },
    "Irreversible sight loss": { beginner: "Sight lost for good" },
  },
  enquiry: {
    opening: "Glaucoma is taught as a disease of high pressure, yet some people lose nerve fibres at ordinary pressures and others tolerate high pressures for life.",
    questions: [
      {
        question: "If pressure is the cause, why do some people with normal pressure get glaucoma and many with raised pressure never do?",
        status: "debated",
        answer: {
          beginner: "Optic nerves differ in how much pressure they can stand. Pressure is the part we can change, so we lower it even when it is not high.",
          student: "Pressure is one input; the susceptibility of the nerve head is the other. Normal-tension glaucoma and ocular hypertension are the two ends. Lowering pressure slows progression across the range, which is why treatment sets an individual target rather than aiming for 'normal'.",
          advanced: "Proposed determinants of susceptibility include the stiffness and structure of the lamina cribrosa, perfusion of the nerve head and its autoregulation (including low blood pressure at night), and the pressure difference between the eye and the cerebrospinal fluid behind it. None yet gives a test that guides individual treatment, and treatments aimed at protecting the nerve directly, rather than lowering pressure, have not been established.",
        },
        discriminate: "If vascular supply were dominant, progression should relate to measures of perfusion more than to eye pressure; so far only pressure lowering has been shown to alter the course.",
        limits: "A single clinic pressure reading misses daily variation, so some 'normal-tension' cases may have unrecorded peaks.",
        claims: ["EYE-CGL-010"],
      },
    ],
  },
  sources: [S.ng81, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-CGL-010", text: "Aqueous production and trabecular outflow; open-angle mechanism and risk factors; approximate normal range of intraocular pressure; ganglion cell axon loss at the lamina cribrosa; disc cupping and arcuate field loss with late loss of acuity; ocular hypertension and normal-tension glaucoma; distinction from angle closure; hypotheses about nerve head susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-CGL-001", text: "Pre-referral tests (perimetry, stereoscopic disc examination, Goldmann-type tonometry, gonioscopy or van Herick); no referral on non-contact tonometry alone; referral at 24 mmHg or more or disc or field damage, after repeat; diagnostic tests including central corneal thickness and baseline disc image; 360° selective laser trabeculoplasty first for new non-advanced COAG and ocular hypertension at 24 mmHg or more with lifetime risk; generic prostaglandin analogue otherwise; drop technique; adding another class (beta-blocker, carbonic anhydrase inhibitor, sympathomimetic), laser or augmented surgery; surgery for advanced disease.", source: "nice-ng81", locator: "Recommendations 1.1.1 to 1.1.7, 1.2.1, 1.2.4, 1.2.6, 1.4.3 to 1.4.8, 1.4.14 to 1.4.23", review: "unreviewed" },
    { id: "EYE-CGL-020", text: "Monitoring intervals; drop adverse effects and cautions; driving, sight impairment registration and advice to relatives. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
