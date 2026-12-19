import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Retinal detachment, centred on the rhegmatogenous type. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const retinalDetachment: TopicPage = {
  slug: "retinal-detachment",
  vignette: {
    text:
      "A 61-year-old woman who has worn thick glasses for short sight since childhood noticed a shower of new black specks in her right eye three days ago, with brief flashes of light at the edge of her vision in the dark. This morning a dark shadow appeared in the lower part of her vision in that eye and it has been creeping upwards. The eye is not red or painful, and she can still read with it.",
    question: "What do the flashes, the specks and the shadow each tell you, and why does it matter that she can still read?",
    reveal:
      "A retinal detachment following a tear. The flashes come from the vitreous gel tugging on the retina, the specks from pigment or blood released when the retina tore, and the shadow from retina that has lifted off its supporting layer. Because she can still read, the macula is probably still attached, and urgent surgery can save her central vision. She needs to be seen by an ophthalmologist the same day.",
  },
  summary: {
    beginner:
      "The retina is the light-sensing film that lines the back of the eye. With age the jelly that fills the eye shrinks and pulls away, and sometimes it tears the retina as it goes. Fluid can then seep through the tear and peel the retina off the wall of the eye, like wallpaper lifting. The person sees flashes, new floaters and then a dark curtain. It is painless, and it needs urgent surgery to save sight.",
    student:
      "Retinal detachment is separation of the neurosensory retina from the retinal pigment epithelium (RPE). Rhegmatogenous detachment (the commonest) follows a retinal tear, usually caused by posterior vitreous detachment (PVD); fluid from the vitreous passes through the break. Tractional detachment is pulled off by fibrovascular membranes (proliferative diabetic retinopathy); exudative detachment is pushed off by fluid from tumour or inflammation without a break. Risk factors: myopia, age, previous cataract surgery, trauma, family history, and detachment in the other eye. Symptoms: flashes (photopsia), new floaters, then a painless progressive field defect like a curtain; central vision falls when the macula detaches. Signs: reduced red reflex, field loss, a relative afferent pupillary defect (RAPD) if extensive, pigment cells in the anterior vitreous, and a grey, mobile, folded retina. Refer the same day. Tears are sealed by laser or cryotherapy; detachments are repaired by vitrectomy, scleral buckling or pneumatic retinopexy.",
    advanced:
      "The simple model (tear, then fluid, then detachment) holds only when three things coincide: a full-thickness break, liquefied vitreous able to reach it, and traction strong enough to overcome the forces that hold the retina down. Most retinal holes found by chance never detach because the traction is absent. Photoreceptors separated from the RPE and choroid begin to degenerate within days, which is why the state of the macula sets both the urgency and the visual result.",
  },
  normal: {
    beginner: "The retina lies flat against the back wall of the eye, which feeds it. Clear jelly called the vitreous fills the space in front of it.",
    student:
      "The neurosensory retina is not firmly bonded to the RPE; it is held by the RPE pumping fluid out of the potential subretinal space and by the interphotoreceptor matrix. Photoreceptors depend on the RPE and choroid for oxygen and nutrients. The vitreous is attached most firmly at the vitreous base near the ora serrata, at the disc and along vessels.",
    advanced: "The potential space between retina and RPE is the remnant of the embryonic optic vesicle cavity, which is why the two layers separate along this plane.",
  },
  keyPoints: [
    "New flashes and floaters mean vitreous traction; a few of these eyes have a retinal tear.",
    "A painless curtain or shadow across the vision is a detachment until proven otherwise.",
    "Same-day ophthalmology referral; macula still attached is the most urgent.",
    "Myopia, previous cataract surgery, trauma and detachment in the other eye raise the risk.",
    "Tears are sealed with laser or cryotherapy; detachments need surgery.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Ageing vitreous, myopia, cataract surgery, trauma",
      why: {
        beginner: "The jelly in the eye turns watery and shrinks with age. This happens earlier in short-sighted eyes and after eye operations or injury.",
        student: "Vitreous liquefaction (syneresis) with age; axial myopia gives a longer eye with thinner peripheral retina and lattice degeneration; cataract surgery and blunt trauma accelerate vitreous change.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "pvd",
      kind: "process",
      label: "Posterior vitreous detachment pulls on the retina",
      from: [{ id: "risk", verb: "lead to", type: "causes" }],
      why: {
        beginner: "The shrinking jelly peels away from the retina. Where it is stuck firmly, it tugs.",
        student: "The posterior hyaloid separates from the retina; at points of firm adhesion it exerts traction. PVD is common and usually harmless.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "flashes",
      kind: "symptom",
      label: "Flashes and new floaters",
      from: [{ id: "pvd", verb: "stimulates the retina and casts shadows, felt as", type: "causes" }],
      why: {
        beginner: "The retina reports any tug as light, so pulling causes flashes. Floaters are bits of jelly, pigment or blood drifting in front of the retina.",
        student: "Photopsia from mechanical stimulation of photoreceptors, most obvious in the dark; floaters from condensed vitreous, the detached hyaloid ring, or pigment and blood from a tear. A sudden shower of floaters suggests a tear or vitreous haemorrhage.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Retinal tear",
      from: [{ id: "pvd", verb: "where adhesion is strong rips a", type: "risk" }],
      why: {
        beginner: "If the jelly pulls hard enough on a thin patch, the retina tears.",
        student: "A horseshoe (U-shaped) tear, with the flap held up by persisting traction, usually in the superotemporal periphery; it may cross a vessel and bleed.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Fluid passes through the tear and lifts the retina",
      from: [{ id: "tear", verb: "lets liquid vitreous through, so", type: "causes" }],
      predict: "The retina is fed by the layer beneath it. What happens to the part of the visual field served by retina that has lifted off?",
      why: {
        beginner: "Watery jelly seeps through the tear and spreads behind the retina, peeling it off the wall of the eye.",
        student: "Liquefied vitreous enters the subretinal space faster than the RPE can pump it out, separating the neurosensory retina from the RPE; gravity and eye movements spread the fluid.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "curtain",
      kind: "symptom",
      label: "Painless curtain or shadow in the field",
      from: [{ id: "fluid", verb: "cuts photoreceptors off from their supply, causing", type: "causes" }],
      why: {
        beginner: "Detached retina stops working, so a dark curtain appears. It is on the opposite side to the detachment: lifting at the top gives a shadow at the bottom.",
        student: "A relative then absolute field defect corresponding to the detached area, inverted by the optics of the eye; it advances over hours to days.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "exam",
      kind: "lab",
      label: "Dilated examination or ultrasound shows detached retina",
      from: [{ id: "fluid", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "With the pupil widened, the specialist sees a grey, wrinkled sheet that ripples as the eye moves. If blood blocks the view, an ultrasound scan shows it.",
        student: "Slit-lamp biomicroscopy and indirect ophthalmoscopy with scleral indentation: pigment cells in the anterior vitreous (tobacco dust), a grey, corrugated, mobile retina and the causative break. B-scan ultrasound is used when vitreous haemorrhage or cataract hides the fundus.",
      },
      claims: ["EYE-RD-010", "EYE-RD-020"],
    },
    {
      id: "macula",
      kind: "complication",
      label: "Macula detaches: central vision lost",
      from: [{ id: "fluid", verb: "spreading to the centre causes", type: "risk" }],
      why: {
        beginner: "When the lifting reaches the centre of the retina, reading vision goes, and it may not fully return even after a successful operation.",
        student: "Macula-off detachment causes a sudden fall in acuity and distortion; photoreceptor degeneration limits recovery, so macula-on detachments are repaired with greater urgency.",
      },
      claims: ["EYE-RD-010"],
    },
    {
      id: "pvr",
      kind: "complication",
      label: "Scarring and permanent blindness if untreated",
      from: [{ id: "macula", verb: "left untreated progresses to", type: "risk" }],
      why: {
        beginner: "Scar tissue grows on the loose retina and stiffens it, making repair harder and sight worse.",
        student: "Proliferative vitreoretinopathy: RPE and glial cells form contractile membranes on the retina, the main cause of failed repair. A long-standing total detachment leaves a blind eye.",
      },
      claims: ["EYE-RD-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Rhegmatogenous (tear)", "Tractional (diabetic membranes)", "Exudative (tumour, inflammation)"] },
    { label: "Risk factors", items: ["Myopia", "Increasing age", "Cataract surgery", "Eye trauma", "Family history", "Detachment in the other eye", "Lattice degeneration"] },
    { label: "Symptoms", items: ["Flashes", "New floaters", "Curtain or shadow", "Fall in central vision", "No pain"] },
    { label: "Signs", items: ["Reduced red reflex", "Field defect", "RAPD if extensive", "Tobacco dust", "Grey mobile retina"] },
    { label: "Treatment", items: ["Laser retinopexy", "Cryotherapy", "Vitrectomy with gas or oil", "Scleral buckle", "Pneumatic retinopexy"] },
    { label: "Mimics", items: ["Uncomplicated PVD", "Vitreous haemorrhage", "Migraine aura", "Retinal vein or artery occlusion"] },
  ],
  presentation: {
    symptoms: [
      { text: "Flashes of light at the edge of vision, worse in the dark", node: "flashes", presents: ["flashes-and-floaters-in-visual-fields"] },
      { text: "Sudden new floaters or a shower of black dots", node: "flashes", presents: ["flashes-and-floaters-in-visual-fields"] },
      { text: "A dark curtain or shadow spreading from the edge of the field", node: "curtain", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Sudden loss or distortion of central vision", node: "macula", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "No pain and no redness", node: "curtain" },
    ],
    signs: [
      { text: "Visual field defect on confrontation, opposite to the detached retina", node: "curtain" },
      { text: "Reduced acuity when the macula is involved", node: "macula" },
      { text: "Dull or grey red reflex over the detached area", node: "exam", presents: ["loss-of-red-reflex"] },
      { text: "Relative afferent pupillary defect in an extensive detachment", node: "macula" },
      { text: "Grey, folded retina that moves with the eye on fundoscopy", node: "exam", claims: ["EYE-RD-010"] },
    ],
    labs: [
      { text: "Pigment cells in the anterior vitreous on slit lamp", node: "exam" },
      { text: "B-scan ultrasound: a mobile membrane attached at the optic disc", node: "exam" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, fields to confrontation, pupils and red reflex",
        shows: {
          beginner: "Shows how much of the vision is affected and whether the centre is still working.",
          student: "Acuity indicates whether the macula is on or off; a field defect and RAPD suggest an established detachment. A normal direct ophthalmoscope view does not exclude a peripheral tear.",
        },
        node: "curtain",
        claims: ["EYE-RD-001", "EYE-RD-020"],
      },
    ],
    confirmatory: [
      { test: "Dilated slit-lamp biomicroscopy and indirect ophthalmoscopy with scleral indentation by an ophthalmologist", shows: "Tobacco dust, the tear or tears, the extent of detachment and the state of the macula. Both eyes are examined.", node: "exam", claims: ["EYE-RD-020"] },
    ],
    definitive: [
      { test: "B-scan ocular ultrasound when the fundus cannot be seen", shows: "Detached retina behind a vitreous haemorrhage or dense cataract.", node: "exam", claims: ["EYE-RD-020"] },
      { test: "Optical coherence tomography (OCT) of the macula", shows: "Whether subretinal fluid has reached the fovea.", node: "macula", claims: ["EYE-RD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Field loss, a curtain, or reduced acuity with flashes or floaters: same-day referral to the eye emergency service", claims: ["EYE-RD-001"] },
      { action: "New flashes or floaters without field loss or reduced vision: urgent assessment within 24 hours by someone competent in slit-lamp examination and indirect ophthalmoscopy, with advice to return at once if a shadow appears", claims: ["EYE-RD-001"] },
    ],
    firstLine: [
      { action: "Retinal tear without detachment: laser retinopexy or cryotherapy to weld the retina around the break", claims: ["EYE-RD-020"] },
      { action: "While awaiting surgery, follow the surgeon's advice on rest and head positioning to limit spread of fluid towards the macula", claims: ["EYE-RD-020"] },
    ],
    definitive: [
      { action: "Surgical repair: vitrectomy with gas or silicone oil tamponade, scleral buckling, or pneumatic retinopexy for selected detachments, each combined with sealing of the break", claims: ["EYE-RD-020"] },
      { action: "After gas tamponade: posture as instructed, and no flying or nitrous oxide anaesthesia until the gas has gone", claims: ["EYE-RD-020"] },
    ],
    escalation: [
      { action: "Re-detachment or proliferative vitreoretinopathy: further vitreoretinal surgery; examine and counsel about the other eye; tractional and exudative detachments are treated through their cause", claims: ["EYE-RD-020"] },
    ],
  },
  reasoning: [
    { answer: "The retina lies against the RPE and choroid, which nourish the photoreceptors and pump the space between them dry; the vitreous sits in front." },
    { answer: "The ageing vitreous separates, tears the retina where it is stuck, and liquid vitreous passes through the tear and lifts the retina off." },
    { answer: "Detached photoreceptors stop working and then die; if the macula lifts, central vision is lost, and untreated detachments scar." },
    { answer: "Flashes and new floaters, then a painless curtain across part of the field, then loss of central vision." },
    { answer: "Uncomplicated posterior vitreous detachment, vitreous haemorrhage, migraine aura, retinal vascular occlusion and stroke." },
    { answer: "Any field shadow or fall in acuity with flashes or floaters is a same-day emergency, most of all while the macula is still on." },
    { answer: "Find the tear before it detaches and seal it; if detached, relieve traction, close the break and reattach the retina surgically." },
    { answer: "Macula on or off sets the urgency; no fundal view calls for ultrasound; no break with diabetes or tumour points to a tractional or exudative cause." },
  ],
  twist: {
    change: "A 34-year-old woman sees shimmering zigzag lines spreading across the same side of the field in both eyes for 20 minutes, followed by a one-sided headache. Her vision then returns completely to normal.",
    consequence: "Flashes that are bilateral, patterned, last minutes and resolve fully are a migraine aura arising in the visual cortex, not vitreoretinal traction. She does not need emergency retinal examination.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a posterior vitreous detachment can lead to a retinal detachment.",
      prompt: "Give the three steps between a shrinking vitreous and a lifted retina.",
      keyPoints: ["Vitreous liquefies and separates", "Traction at a firm adhesion tears the retina", "Liquid vitreous passes through the break", "Neurosensory retina separates from the RPE"],
      model: "With age the vitreous liquefies and its posterior surface peels away from the retina. Where it is firmly attached, traction can tear the retina. Liquefied vitreous then passes through the tear into the potential space between the neurosensory retina and the RPE faster than the RPE can remove it, and the retina lifts off.",
      rule: "Traction makes the tear; fluid makes the detachment.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old short-sighted man has had flashes and floaters in one eye for two days and now sees a dark shadow rising from the lower nasal field. The eye is white and painless. Acuity is 6/6.",
      prompt: "What is the likely diagnosis, where is the lesion, and how urgent is it?",
      keyPoints: ["Rhegmatogenous retinal detachment", "Shadow is opposite the detachment: superotemporal retina", "Acuity 6/6 means macula still on", "Same-day ophthalmology referral"],
      model: "A rhegmatogenous retinal detachment of the superotemporal retina with the macula still attached. He needs same-day referral, because prompt repair before the macula detaches preserves central vision.",
      answerLabel: "Retinal detachment, macula on",
      rule: "Shadow below, detachment above.",
    },
    q3: {
      kind: "management",
      stem: "A 66-year-old woman had cataract surgery two years ago. She reports a day of flashes and a grey curtain across the upper field of her left eye. Acuity is 6/9. The eye is not red.",
      lead: "Which is the most appropriate action in general practice?",
      options: [
        { text: "Same-day referral to the eye emergency service", why: "Correct. A field defect with flashes suggests detachment, and her macula is still attached." },
        { text: "Routine referral to the cataract clinic", why: "Weeks of delay would allow the macula to detach.", errorType: "sequencing" },
        { text: "Reassure that floaters are common with age", why: "A curtain is not a floater.", errorType: "discrimination" },
        { text: "Prescribe chloramphenicol eye drops", why: "This is not infection; the eye is white and painless.", errorType: "mechanism" },
        { text: "Arrange an optician appointment next week", why: "Too slow for a sight-threatening emergency.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A curtain or shadow with flashes or floaters needs same-day specialist examination of the peripheral retina.",
      rule: "Curtain plus flashes: same day.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 60-year-old with new flashes and floaters is examined at the slit lamp after pupil dilatation.",
      lead: "Which finding most strongly suggests a retinal tear rather than an uncomplicated posterior vitreous detachment?",
      options: [
        { text: "Pigment cells in the anterior vitreous", why: "Correct. Tobacco dust is RPE pigment released through a retinal break." },
        { text: "A ring-shaped floater in front of the optic disc", why: "A Weiss ring marks posterior vitreous detachment itself, with or without a tear.", errorType: "discrimination" },
        { text: "Flashes that are worse in the dark", why: "Occur with traction from any vitreous detachment.", errorType: "discrimination" },
        { text: "Normal visual acuity", why: "Acuity is normal in both until the macula is involved.", errorType: "reading" },
        { text: "A white, painless eye", why: "Neither condition causes redness or pain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Pigment or blood in the vitreous means the retina has been breached and the periphery must be searched for a tear.",
      rule: "Tobacco dust: find the tear.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 52-year-old man with long-standing poorly controlled type 1 diabetes has gradual loss of vision in one eye. Fundoscopy shows new vessels with fibrous membranes and an area of retina raised into a taut, immobile, concave tent. No retinal break is found.",
      lead: "Which type of retinal detachment is this?",
      options: [
        { text: "Tractional", why: "Correct. Contracting fibrovascular membranes pull the retina off without a break." },
        { text: "Rhegmatogenous", why: "Requires a retinal break and gives a mobile, convex, corrugated retina.", errorType: "discrimination" },
        { text: "Exudative", why: "Fluid from tumour or inflammation gives smooth, shifting detachment without membranes.", errorType: "discrimination" },
        { text: "Posterior vitreous detachment", why: "Separation of the vitreous, not of the retina.", errorType: "knowledge" },
        { text: "Retinoschisis", why: "A split within the retina, usually peripheral and unrelated to diabetic membranes.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Pulled (tractional), torn (rhegmatogenous) or pushed (exudative): the appearance and the presence of a break tell them apart.",
      rule: "Torn, pulled or pushed.",
    },
  },
  levels: {
    "Ageing vitreous, myopia, cataract surgery, trauma": { beginner: "Age, short sight, eye surgery or injury" },
    "Posterior vitreous detachment pulls on the retina": { beginner: "The eye jelly shrinks and tugs the retina" },
    "Flashes and new floaters": { beginner: "Flashes of light and new floating specks" },
    "Retinal tear": { beginner: "The retina tears" },
    "Fluid passes through the tear and lifts the retina": { beginner: "Fluid gets behind the retina and peels it off" },
    "Painless curtain or shadow in the field": { beginner: "A dark curtain across the vision" },
    "Dilated examination or ultrasound shows detached retina": { beginner: "The specialist sees the lifted retina" },
    "Macula detaches: central vision lost": { beginner: "The centre lifts and reading vision goes" },
    "Scarring and permanent blindness if untreated": { beginner: "Scarring and lasting loss of sight" },
  },
  enquiry: {
    opening: "Holes in the retina are found by chance in many healthy eyes, and nearly all of them stay flat for life.",
    questions: [
      {
        question: "Why do most retinal holes never cause a detachment?",
        status: "established",
        answer: {
          beginner: "A hole alone is not enough. The retina is held down by a pump in the layer beneath it, and fluid only gets through if the jelly is watery and is pulling the edge of the hole up. Small round holes with no pulling usually stay sealed.",
          student: "Detachment needs a full-thickness break, liquefied vitreous with access to it, and traction holding the break open. The RPE pump and the interphotoreceptor matrix keep the retina attached against a small leak. Atrophic round holes lack traction; symptomatic horseshoe tears with a flap under tension are the ones that progress.",
          advanced: "This is the reason that prophylactic laser is aimed at symptomatic tears with persisting traction and not at every asymptomatic lesion. What remains uncertain is how to treat lesions in between, such as asymptomatic lattice degeneration in the fellow eye of a detachment, where practice varies.",
        },
        discriminate: "Following untreated asymptomatic breaks with and without vitreous traction, and counting which detach, separates the effect of the hole from the effect of the pull.",
        limits: "Natural-history studies are old and modest in size, and the benefit of treating asymptomatic lesions has not been settled by randomised trials.",
        claims: ["EYE-RD-010", "EYE-RD-020"],
      },
    ],
  },
  sources: [S.cksRD, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-RD-010", text: "Attachment of the neurosensory retina to the RPE and dependence of photoreceptors on it; vitreous liquefaction and posterior vitreous detachment; formation of horseshoe tears; rhegmatogenous, tractional and exudative types; risk factors; symptoms of flashes, floaters and field loss and the inverted relationship between field defect and detachment; examination findings including tobacco dust; consequences of macular detachment; proliferative vitreoretinopathy; conditions needed for a retinal break to progress; features of migraine aura. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-RD-001", text: "Retinal detachment separates the neurosensory retina from the pigment epithelium: rhegmatogenous (most common, from a tear as the vitreous separates), exudative and tractional (proliferative diabetic retinopathy). Incidence about 10 to 15 per 100,000 a year. Risk factors: myopia, family history, trauma, cataract surgery, proliferative diabetic retinopathy. Untreated symptomatic detachment leads to permanent visual loss; repair before the macula detaches reduces the risk. Suspect with new floaters or flashes, sudden painless progressive field loss or reduced, blurred or distorted vision. With signs of sight-threatening disease (field loss, reduced acuity, fundal signs of detachment or vitreous haemorrhage): same-day referral to an ophthalmologist with retinal expertise. Without them: urgent review within 24 hours by someone competent in slit-lamp and indirect ophthalmoscopy. Advise on driving, warning signs and eye protection in at-risk sports.", source: "nice-cks-retinal-detachment", locator: "CKS Retinal detachment: Summary", review: "unreviewed" },
    { id: "EYE-RD-020", text: "Specialist examination with indentation, B-scan ultrasound and OCT; laser or cryotherapy for tears; positioning while awaiting surgery; vitrectomy, buckling and pneumatic retinopexy; gas tamponade precautions; re-detachment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
