import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cataracts. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const cataracts: TopicPage = {
  slug: "cataracts",
  vignette: {
    text:
      "A 74-year-old man with type 2 diabetes has noticed over two years that his sight has become misty, worse in the left eye. Oncoming headlights dazzle him and he has stopped driving at night. Colours look washed out and yellowish. Oddly, he can now read the newspaper without the reading glasses he has needed for years. His eyes are white and comfortable. With the ophthalmoscope held at arm's length the red reflex in the left eye is dull with dark spoke-like shadows.",
    question: "Why is there glare from headlights, and why has his reading vision improved?",
    reveal:
      "Age-related cataract. The proteins of the lens have clumped and discoloured, so light is scattered rather than focused, which causes mistiness and glare. A hardening lens nucleus bends light more strongly, shifting the eye towards short sight, so near vision improves for a time ('second sight'). If the symptoms limit his daily life, the lens is removed by phacoemulsification and replaced with an artificial intraocular lens.",
  },
  summary: {
    beginner:
      "The lens sits behind the pupil and focuses light onto the back of the eye. It should be perfectly clear. With age, and faster with diabetes, steroids or sunlight, it slowly turns cloudy and yellow, like a window frosting over. Sight becomes misty, lights dazzle and colours fade, without pain or redness. Glasses help early on. When the clouding interferes with daily life, a short operation replaces the lens with a clear plastic one.",
    student:
      "A cataract is an opacity of the crystalline lens, the commonest cause of reversible visual loss worldwide. Mostly age-related; other causes include diabetes, corticosteroids, trauma, uveitis, ultraviolet light, smoking, previous eye surgery or radiation, and congenital causes (rubella, galactosaemia, inherited). Types: nuclear sclerotic (myopic shift, faded colours), cortical (spoke opacities, glare) and posterior subcapsular (steroids and diabetes; glare and poor near vision, progresses faster). Presents with gradual painless blurring, glare, haloes and a reduced red reflex. Treatment is surgical: phacoemulsification with intraocular lens (IOL) implantation, offered on the basis of symptoms and effect on life, not acuity alone. Key complications: endophthalmitis, posterior capsule rupture, cystoid macular oedema, retinal detachment and posterior capsule opacification (treated with YAG laser capsulotomy). In infants an absent red reflex needs urgent referral to prevent amblyopia and to exclude retinoblastoma.",
    advanced:
      "Lens fibres lose their organelles and are never replaced, so crystallins must stay soluble for a lifetime; oxidation, glycation and failure of chaperone function lead to aggregation and light scatter. Acuity charts underestimate disability because contrast sensitivity and glare are affected first. Cataract can itself narrow the angle (phacomorphic glaucoma) or, when hypermature, leak protein (phacolytic glaucoma). Biometry errors, previous refractive surgery and coexisting macular disease limit the visual result.",
  },
  normal: {
    beginner: "The lens is a clear, flexible disc that fine-tunes focus. It has no blood vessels and is fed by the fluid around it. In young people it changes shape to focus on near objects.",
    student:
      "The lens is avascular and transparent because its fibres are regularly packed, lack organelles and contain densely ordered crystallin proteins. It provides about one third of the eye's refractive power (the cornea provides the rest) and accommodates through ciliary muscle contraction relaxing the zonules. It is nourished by aqueous humour.",
    advanced: "New fibres are laid down throughout life beneath the capsule, compressing older fibres into the nucleus, so the lens grows thicker and stiffer; the nucleus contains protein as old as the person.",
  },
  keyPoints: [
    "Gradual, painless loss of vision with glare in a white eye: cataract until shown otherwise.",
    "Red reflex is dull or shows dark opacities.",
    "Posterior subcapsular cataract: think steroids and diabetes.",
    "Surgery is offered when symptoms affect daily life, not at a fixed acuity.",
    "Painful red eye with falling vision after surgery: endophthalmitis, same-day referral.",
    "Absent red reflex in a baby: urgent referral.",
  ],
  mechanism: [
    {
      id: "causes",
      kind: "trigger",
      label: "Age, diabetes, steroids, ultraviolet light, smoking, trauma",
      why: {
        beginner: "Years of wear, sugar, sunlight and some medicines damage the lens.",
        student: "Cumulative oxidative and osmotic stress; corticosteroids (any route) and diabetes accelerate change; trauma and uveitis act locally.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "protein",
      kind: "process",
      label: "Lens proteins oxidise, cross-link and clump",
      from: [{ id: "causes", verb: "damage crystallins, which", type: "causes" }],
      why: {
        beginner: "The lens cannot renew its proteins, so damaged ones build up and stick together.",
        student: "Lens fibres have no organelles and no turnover; modified crystallins aggregate, and in diabetes sorbitol accumulation draws water into the fibres.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "opacity",
      kind: "process",
      label: "Lens becomes opaque, yellow and scatters light",
      from: [{ id: "protein", verb: "disrupts transparency, so the", type: "causes" }],
      predict: "The lens nucleus also becomes denser and bends light more. What will happen to the person's need for reading glasses?",
      why: {
        beginner: "Clumps and water gaps scatter light instead of letting it pass straight through.",
        student: "Nuclear sclerosis, cortical spokes or a posterior subcapsular plaque; brown pigment absorbs blue light.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "blur",
      kind: "symptom",
      label: "Gradual painless blurring, glare and faded colours",
      from: [{ id: "opacity", verb: "degrades the image, felt as", type: "causes" }],
      why: {
        beginner: "The world looks misty and washed out, and bright lights dazzle.",
        student: "Scatter reduces contrast and causes glare and haloes, worst with a central posterior opacity when the pupil is small.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "myopia",
      kind: "symptom",
      label: "Myopic shift: frequent changes of glasses, 'second sight'",
      from: [{ id: "opacity", verb: "raises refractive power, giving", type: "causes" }],
      why: {
        beginner: "The denser lens focuses more strongly, so near sight improves for a while and distance sight worsens.",
        student: "Index myopia from nuclear sclerosis; monocular diplopia can also occur.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "reflex",
      kind: "lab",
      label: "Dull red reflex; lens opacity on slit lamp",
      from: [{ id: "opacity", verb: "blocks reflected light, shown as", type: "reveals" }],
      why: {
        beginner: "Light shone into the eye normally glows red off the back; a cloudy lens dims it or casts shadows.",
        student: "Opacities appear dark against the red reflex; dilated slit-lamp examination grades type and density and allows fundus assessment.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Visual disability, falls and loss of driving",
      from: [{ id: "blur", verb: "as it progresses leads to", type: "risk" }],
      why: {
        beginner: "Poor sight makes driving, reading and getting about harder and falls more likely.",
        student: "Reduced acuity and contrast impair mobility and independence; in children deprivation causes amblyopia.",
      },
      claims: ["EYE-CAT-010"],
    },
    {
      id: "lensGlaucoma",
      kind: "complication",
      label: "Lens-induced glaucoma in advanced cataract",
      from: [{ id: "opacity", verb: "when swollen or hypermature can cause", type: "risk" }],
      why: {
        beginner: "A very swollen lens can block the eye's drain and raise the pressure.",
        student: "Phacomorphic angle closure from a swollen lens, or phacolytic glaucoma from leaked lens protein.",
      },
      claims: ["EYE-CAT-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Ageing", "Diabetes", "Corticosteroids", "Trauma", "Uveitis", "Ultraviolet light", "Smoking", "Congenital"] },
    { label: "Types", items: ["Nuclear sclerotic", "Cortical", "Posterior subcapsular"] },
    { label: "Symptoms", items: ["Misty vision", "Glare and haloes", "Faded colours", "Myopic shift", "Monocular diplopia"] },
    { label: "Surgery", items: ["Biometry", "Phacoemulsification", "Intraocular lens", "Local anaesthetic day case"] },
    { label: "Complications of surgery", items: ["Endophthalmitis", "Posterior capsule rupture", "Cystoid macular oedema", "Retinal detachment", "Posterior capsule opacification"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual, painless blurring or misting of vision, often asymmetrical", node: "blur", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Glare and haloes, especially from headlights at night", node: "blur" },
      { text: "Colours look faded or yellowed", node: "blur" },
      { text: "Frequent changes of glasses; reading without glasses again", node: "myopia" },
      { text: "Double vision in one eye that persists when the other is covered", node: "myopia", presents: ["diplopia"] },
    ],
    signs: [
      { text: "Reduced visual acuity that may improve partly with a pinhole", node: "blur" },
      { text: "Dull red reflex or dark opacities against it", node: "reflex", presents: ["loss-of-red-reflex"] },
      { text: "Grey or white pupil in dense cataract", node: "opacity" },
      { text: "Normal pupil reactions and no relative afferent pupillary defect", node: "opacity" },
    ],
    labs: [
      { text: "Lens opacity graded on dilated slit-lamp examination", node: "reflex" },
      { text: "HbA1c or glucose if diabetes is suspected", node: "causes" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity with pinhole, red reflex and direct ophthalmoscopy; optometrist refraction",
        shows: {
          beginner: "How much sight is reduced and whether new glasses can help.",
          student: "Reduced acuity with a dull red reflex. Pupil responses are normal: an afferent defect means retinal or optic nerve disease as well.",
        },
        node: "reflex",
        claims: ["EYE-CAT-020"],
      },
    ],
    confirmatory: [
      { test: "Dilated slit-lamp examination and fundus examination", shows: "Confirms the type and density of cataract and looks for macular degeneration, diabetic retinopathy or glaucoma that would limit the result of surgery.", node: "opacity", claims: ["EYE-CAT-020"] },
    ],
    definitive: [
      { test: "Biometry before surgery", shows: "Axial length and corneal curvature are measured to calculate the power of the intraocular lens.", node: "myopia", claims: ["EYE-CAT-001"] },
      { test: "Ocular ultrasound (B-scan) if the fundus cannot be seen", shows: "Excludes retinal detachment or tumour behind a dense cataract.", node: "opacity", claims: ["EYE-CAT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Infant with an absent or abnormal red reflex: urgent ophthalmology referral", detail: "Dense congenital cataract must be treated within weeks to prevent amblyopia, and retinoblastoma must be excluded.", claims: ["EYE-CAT-020"] },
      { action: "Advise on driving: the person must meet the legal visual standard and should not drive if they cannot", claims: ["EYE-CAT-001", "EYE-CAT-020"] },
    ],
    firstLine: [
      { action: "Early cataract: update glasses, improve lighting, reduce glare and optimise diabetes control; no drops or medicines reverse cataract", claims: ["EYE-CAT-020"] },
      { action: "Refer for surgery when symptoms affect daily activities or quality of life, after discussing risks and benefits; acuity alone should not decide", claims: ["EYE-CAT-001"] },
    ],
    definitive: [
      { action: "Phacoemulsification with intraocular lens implantation, usually as a day case under sub-Tenon\'s or topical anaesthesia (not retrobulbar), with intracameral cefuroxime against endophthalmitis", detail: { beginner: "The cloudy lens is broken up with ultrasound through a tiny cut and removed, and a clear plastic lens is placed in the lens bag.", student: "The posterior capsule is kept to support the IOL. Postoperative steroid and antibiotic drops are usual; the second eye is done later or, in selected people, at the same sitting." }, claims: ["EYE-CAT-001"] },
    ],
    escalation: [
      { action: "Pain, redness and falling vision in the days after surgery: same-day referral for suspected endophthalmitis", claims: ["EYE-CAT-020"] },
      { action: "Gradual blurring months to years after surgery: posterior capsule opacification, treated with YAG laser capsulotomy", claims: ["EYE-CAT-020"] },
      { action: "New flashes, floaters or a curtain after surgery: urgent assessment for retinal detachment", claims: ["EYE-CAT-020"] },
    ],
  },
  reasoning: [
    { answer: "The clear, avascular lens focuses light on the retina and, when young, changes shape for near vision." },
    { answer: "Lens proteins that are never replaced are damaged over time and aggregate, so the lens becomes opaque, yellow and denser." },
    { answer: "Light is scattered and absorbed: acuity and contrast fall, glare rises and the refraction shifts towards myopia." },
    { answer: "Gradual, painless, often asymmetrical blurring with glare, in a white eye with a dull red reflex and normal pupils." },
    { answer: "Refractive error, age-related macular degeneration, chronic glaucoma, diabetic retinopathy and corneal disease." },
    { answer: "Sudden loss, pain, redness, an afferent pupillary defect or an absent red reflex in a child are not simple cataract and need urgent review." },
    { answer: "Glasses help early; the only treatment is lens replacement, timed by the effect on the person's life." },
    { answer: "Coexisting macular or optic nerve disease limits benefit; only one seeing eye, anticoagulation or an alpha-blocker (floppy iris) alter surgical planning." },
  ],
  twist: {
    change: "Four days after an uneventful operation the same man has increasing pain, a red eye and rapidly falling vision.",
    consequence: "This is endophthalmitis until proven otherwise: a same-day emergency needing vitreous sampling and intravitreal antibiotics, not a routine post-operative check.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why some people with early cataract find they can read again without glasses.",
      prompt: "What does nuclear sclerosis do to the lens as an optical element?",
      keyPoints: ["Nucleus becomes denser", "Refractive index rises", "Eye becomes more myopic", "Near focus improves, distance worsens, temporarily"],
      model: "In nuclear sclerosis the compacted nucleus has a higher refractive index, so the lens bends light more strongly and the eye becomes more myopic. A presbyopic person is then in focus for near without reading glasses, but distance vision blurs and the benefit is lost as the opacity progresses.",
      rule: "Second sight is a symptom of cataract.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman on long-term oral prednisolone has troublesome glare in bright sunlight and difficulty reading, over six months. Distance acuity in dim light is still fairly good.",
      prompt: "Which type of cataract is likely, and why these symptoms?",
      keyPoints: ["Corticosteroid use", "Posterior subcapsular cataract", "Central opacity near the nodal point", "Worse when the pupil is small: bright light and near work"],
      model: "Posterior subcapsular cataract from steroids. The opacity is central at the back of the lens, so when the pupil constricts in bright light or for reading, most of the remaining aperture is blocked.",
      answerLabel: "Posterior subcapsular cataract",
      rule: "Steroids, glare, near vision: posterior subcapsular.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old retired teacher has bilateral cataracts. Acuity is moderately reduced; she has given up reading and is afraid to go out alone because of glare.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Refer for cataract surgery", why: "Correct. Symptoms are limiting her life, which is the indication." },
        { text: "Wait until the cataract is 'ripe'", why: "An outdated idea; delay adds disability and makes surgery harder.", errorType: "knowledge" },
        { text: "Wait until acuity falls below a set line on the chart", why: "The decision rests on symptoms and their impact, not acuity alone.", errorType: "threshold" },
        { text: "Prescribe antioxidant eye drops", why: "No drops reverse cataract.", errorType: "knowledge" },
        { text: "YAG laser capsulotomy", why: "This treats capsule opacification after surgery, not the cataract.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Surgery is offered when cataract affects daily life and the person wishes to proceed after discussing the risks.",
      rule: "Operate for the person, not the chart.",
    },
    q4: {
      kind: "discrimination",
      stem: "Two years after successful left cataract surgery a woman reports gradual, painless misting of that eye. The eye is white.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Posterior capsule opacification", why: "Correct. Residual lens cells grow across the capsule; laser capsulotomy clears the axis." },
        { text: "Endophthalmitis", why: "Typically early, painful and red with rapid loss.", errorType: "discrimination" },
        { text: "The cataract has grown back", why: "The lens has been removed; a cataract cannot recur.", errorType: "mechanism" },
        { text: "Retinal detachment", why: "Sudden, with flashes, floaters and a field defect.", errorType: "discrimination" },
        { text: "Acute angle closure", why: "Painful, and unlikely after lens removal deepens the chamber.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Capsule opacification is the commonest late cause of blurring after cataract surgery and is treated in clinic with a YAG laser.",
      rule: "Late painless blur after surgery: the capsule.",
    },
    q5: {
      kind: "investigation",
      stem: "At the newborn examination a baby has a normal red reflex on the right and a white reflex on the left.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent referral to ophthalmology", why: "Correct. Congenital cataract and retinoblastoma must be assessed without delay." },
        { text: "Repeat the check at the 6 to 8 week examination", why: "Delay risks dense amblyopia and misses a tumour.", errorType: "sequencing" },
        { text: "Reassure: the reflex matures with age", why: "A white reflex is never normal.", errorType: "knowledge" },
        { text: "Routine orthoptic referral at school entry", why: "Far too late for visual development.", errorType: "threshold" },
        { text: "Prescribe chloramphenicol drops", why: "This is not conjunctivitis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Visual pathways develop in the first weeks of life; an obstructed axis must be cleared early, and leukocoria may be retinoblastoma.",
      rule: "White reflex in a baby: urgent referral.",
      safetyCritical: true,
    },
  },
  levels: {
    "Age, diabetes, steroids, ultraviolet light, smoking, trauma": { beginner: "Age, diabetes, steroids, sunlight, smoking, injury" },
    "Lens proteins oxidise, cross-link and clump": { beginner: "Lens proteins are damaged and stick together" },
    "Lens becomes opaque, yellow and scatters light": { beginner: "The lens turns cloudy and yellow" },
    "Gradual painless blurring, glare and faded colours": { beginner: "Misty sight, dazzle and dull colours" },
    "Myopic shift: frequent changes of glasses, 'second sight'": { beginner: "Glasses keep changing; reading gets easier for a while" },
    "Dull red reflex; lens opacity on slit lamp": { beginner: "The red glow from the eye is dimmed" },
    "Visual disability, falls and loss of driving": { beginner: "Poor sight, falls and giving up driving" },
    "Lens-induced glaucoma in advanced cataract": { beginner: "A swollen lens can raise eye pressure" },
  },
  enquiry: {
    opening: "The lens at the centre of your eye contains proteins made before you were born, and nothing replaces them.",
    questions: [
      {
        question: "Could cataract be prevented or reversed with a medicine instead of surgery?",
        status: "unknown",
        answer: {
          beginner: "At present no drop or tablet clears a cloudy lens. Scientists are testing ideas, but surgery is the only treatment that works.",
          student: "Transparency depends on crystallins staying soluble, helped by chaperone proteins in the lens. In principle a drug that prevents or reverses aggregation could delay cataract, and reducing risk factors (smoking, ultraviolet exposure, poor glycaemic control) may slow it, but no medical treatment is established.",
          advanced: "Laboratory and animal work on compounds proposed to stabilise crystallins has been reported, with inconsistent findings on whether opacity genuinely reverses and whether enough drug reaches the avascular lens nucleus. Trials of antioxidant supplements have not shown convincing prevention. The question remains open.",
        },
        discriminate: "A controlled human trial measuring lens opacity objectively, with drug levels in the lens, would show whether any apparent benefit is real.",
        limits: "Age-related cataract develops over decades, so prevention trials need long follow-up; animal lenses differ from the human nucleus.",
        claims: ["EYE-CAT-010"],
      },
    ],
  },
  sources: [S.ng77, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-CAT-010", text: "Lens structure, transparency and refractive role; lifelong retention of lens proteins; causes and morphological types of cataract; light scatter, glare and index myopia; red reflex changes; phacomorphic and phacolytic glaucoma; amblyopia from congenital cataract and the differential of leukocoria; complications of surgery including endophthalmitis and posterior capsule opacification; state of research on medical treatment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-CAT-001", text: "NICE NG77: base referral for surgery on how the cataract affects vision and quality of life, whether one or both eyes are affected and the risks and benefits; do not restrict access by visual acuity; second-eye surgery on the same criteria. Optical biometry (ultrasound if not possible) with keratometry to calculate lens power; no multifocal lenses. Sub-Tenon\'s or topical anaesthesia, peribulbar if both contraindicated, never retrobulbar. Intracameral cefuroxime to prevent endophthalmitis; topical steroids and/or NSAIDs afterwards; no routine in-person first-day review after uncomplicated surgery; give information on driving restrictions and warning symptoms after surgery.", source: "nice-ng77", locator: "Recommendations 1.1.5, 1.2.1, 1.2.2, 1.3.1 to 1.3.3, 1.4.2, 1.6.2, 1.7.1 to 1.7.3, 1.8.5, 1.8.8, 1.9.3", review: "unreviewed" },
    { id: "EYE-CAT-020", text: "Assessment with acuity, red reflex and slit lamp; B-scan if fundus not seen; congenital cataract referral; early conservative measures; driving vision standard; posterior capsule opacification and YAG capsulotomy; endophthalmitis and retinal detachment warning signs. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
