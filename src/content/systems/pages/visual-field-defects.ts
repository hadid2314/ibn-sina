import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Visual field defects: localising a lesion on the visual pathway from the shape of the field loss.
 * Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const visualFieldDefects: TopicPage = {
  slug: "visual-field-defects",
  vignette: {
    text:
      "A 71-year-old man with atrial fibrillation clipped a parked car on his left this morning and then walked into the left side of a door frame. He says his left eye has gone wrong. When each eye is tested in turn, he cannot see a wiggling finger anywhere to the left of the midline with either eye. His visual acuity is 6/6 in both eyes, his pupils react normally and his optic discs look healthy.",
    question: "He blames his left eye. Where is the lesion, and why can he still read the bottom line of the chart?",
    reveal:
      "A left homonymous hemianopia: the same half of the field is lost in both eyes, so the lesion is behind the optic chiasm on the right side of the brain, most likely an infarct of the right occipital cortex from an embolus. Half of each macula still works, so acuity is normal. Sudden onset makes this a stroke: he needs emergency assessment on the stroke pathway and must not drive.",
  },
  summary: {
    beginner:
      "The visual field is everything you can see without moving your eyes. Signals travel from each eye along a set route to the back of the brain, and the fibres are sorted in a strict pattern along the way. Damage at different points removes different parts of the picture: one eye only, the outer half of both eyes, or the same side in both eyes. The shape of the missing area tells the doctor where the damage is.",
    student:
      "A visual field defect is loss of part of the field of vision. Localise it by asking three questions: one eye or both, does it respect the vertical midline, and is it the same in the two eyes. Before the chiasm (retina, optic nerve) the defect is monocular: central scotoma (optic neuritis, macular disease), arcuate scotoma and peripheral constriction (glaucoma), altitudinal loss (ischaemic optic neuropathy, branch retinal artery occlusion). At the chiasm, compression of crossing nasal fibres gives bitemporal hemianopia (pituitary adenoma, craniopharyngioma). Behind the chiasm (optic tract, radiation, occipital cortex) the defect is a contralateral homonymous hemianopia or quadrantanopia: superior with temporal lobe lesions, inferior with parietal lesions, and with macular sparing in occipital infarcts. Stroke is the commonest cause of homonymous hemianopia. Assess with confrontation, then formal perimetry and imaging. A field defect affects fitness to drive.",
    advanced:
      "The clean textbook shapes are the limiting cases. Real defects are often partial and asymmetric: optic tract lesions give incongruous hemianopias, while occipital lesions give congruous ones; chiasmal compression can involve one optic nerve as well (a junctional scotoma). Acuity, colour vision and pupil reactions are spared by post-chiasmal lesions behind the lateral geniculate nucleus, and many patients are unaware of a hemianopia or attribute it to one eye.",
  },
  normal: {
    beginner: "Each eye sees a wide field. The left half of what you see is handled by the right side of the brain, and the right half by the left.",
    student:
      "The image on the retina is inverted and reversed: the temporal field falls on nasal retina and the upper field on lower retina. Fibres from the nasal retina cross at the optic chiasm; temporal fibres stay on the same side. Each optic tract therefore carries the opposite half-field from both eyes to the lateral geniculate nucleus, and the optic radiation carries it to the primary visual cortex around the calcarine sulcus. Lower radiation fibres (upper field) loop through the temporal lobe (Meyer's loop); upper fibres (lower field) run through the parietal lobe.",
    advanced: "The macula has a disproportionately large cortical representation at the occipital pole, an area with blood supply from both the posterior and middle cerebral arteries.",
  },
  keyPoints: [
    "One eye only: lesion in front of the chiasm (retina or optic nerve).",
    "Bitemporal hemianopia: the chiasm, classically a pituitary tumour.",
    "Homonymous hemianopia: behind the chiasm, on the opposite side; sudden onset is a stroke.",
    "Superior quadrantanopia: temporal lobe. Inferior quadrantanopia: parietal lobe.",
    "Post-chiasmal lesions leave acuity normal; a field defect has implications for driving.",
  ],
  mechanism: [
    {
      id: "lesion",
      kind: "trigger",
      label: "Lesion on the visual pathway",
      why: {
        beginner: "A stroke, a tumour pressing on the pathway, raised eye pressure, inflammation or disease of the retina damages part of the route from eye to brain.",
        student: "Vascular (stroke, ischaemic optic neuropathy, retinal artery occlusion), compressive (pituitary adenoma, meningioma, glioma), glaucoma, demyelination, retinal disease (detachment, retinitis pigmentosa), trauma and raised intracranial pressure.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "wiring",
      kind: "process",
      label: "Damage follows the wiring: nasal fibres cross at the chiasm",
      from: [{ id: "lesion", verb: "interrupts fibres that are sorted by field, so", type: "causes" }],
      predict: "The fibres from the nasal half of each retina cross in the chiasm. If a tumour presses on the middle of the chiasm, which halves of the field are lost?",
      why: {
        beginner: "The fibres are bundled by which part of the picture they carry, so each site of damage removes a predictable piece.",
        student: "Retinotopic order is kept along the whole pathway. Before the chiasm each nerve carries one eye; after it each side carries the opposite half-field of both eyes.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "pre",
      kind: "sign",
      label: "Before the chiasm: defect in one eye",
      from: [{ id: "wiring", verb: "at the retina or optic nerve gives", type: "causes" }],
      why: {
        beginner: "Damage to one retina or one optic nerve affects that eye alone. The patch can be central, arc-shaped, or the top or bottom half.",
        student: "Central scotoma (optic neuritis, macular disease), arcuate scotoma and nasal step progressing to tunnel vision (glaucoma), altitudinal defect respecting the horizontal midline (anterior ischaemic optic neuropathy, branch retinal artery occlusion). Optic nerve lesions also reduce acuity and colour vision and give a relative afferent pupillary defect.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "chiasm",
      kind: "sign",
      label: "At the chiasm: bitemporal hemianopia",
      from: [{ id: "wiring", verb: "at the crossing fibres gives", type: "causes" }],
      why: {
        beginner: "Pressure on the crossing removes the outer half of the field in both eyes, like blinkers.",
        student: "Midline compression damages crossing nasal fibres. A pituitary adenoma compresses from below and affects the upper temporal fields first; a craniopharyngioma compresses from above and affects the lower temporal fields first.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "post",
      kind: "sign",
      label: "Behind the chiasm: homonymous hemianopia opposite the lesion",
      from: [{ id: "wiring", verb: "at the tract, radiation or cortex gives", type: "causes" }],
      why: {
        beginner: "Damage on the right side of the brain removes the left half of the field in both eyes, and the reverse.",
        student: "Optic tract, radiation or occipital cortex lesions give a contralateral homonymous defect respecting the vertical midline; the further back the lesion, the more alike (congruous) the defects in the two eyes.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "quadrant",
      kind: "sign",
      label: "Radiation or cortex: quadrantanopia, macular sparing",
      from: [{ id: "post", verb: "when only part of the radiation or cortex is hit gives", type: "causes" }],
      why: {
        beginner: "The fibres fan out on the way back, so a lesion can catch only the top or bottom quarter. Central vision can be spared after a stroke at the very back.",
        student: "Temporal lobe (Meyer's loop): contralateral superior homonymous quadrantanopia. Parietal lobe: inferior quadrantanopia. Posterior cerebral artery infarction of the occipital cortex: homonymous hemianopia with macular sparing, attributed to collateral supply to the occipital pole.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "symptom",
      kind: "symptom",
      label: "Bumping into things, missing part of the page, often unnoticed",
      from: [
        { id: "post", verb: "is experienced as", type: "causes" },
        { id: "chiasm", verb: "is experienced as", type: "causes" },
        { id: "pre", verb: "may be noticed as", type: "causes" },
      ],
      why: {
        beginner: "People collide with objects on one side, lose their place when reading or have near misses when driving. Many do not realise part of their vision is missing.",
        student: "Collisions, reading difficulty and driving incidents; slow or peripheral loss (glaucoma, chiasmal compression) is often found only on testing because the other eye and the brain fill in.",
      },
      claims: ["EYE-VFD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Perimetry maps the defect; imaging finds the lesion",
      from: [
        { id: "pre", verb: "is charted by", type: "reveals" },
        { id: "chiasm", verb: "is charted by", type: "reveals" },
        { id: "post", verb: "is charted by", type: "reveals" },
      ],
      why: {
        beginner: "A machine test plots exactly what is missing in each eye, and a scan looks at the place the pattern points to.",
        student: "Automated or Goldmann perimetry documents shape, congruity and progression. Imaging is directed by the pattern: brain imaging for homonymous defects, MRI of the pituitary region for bitemporal defects.",
      },
      claims: ["EYE-VFD-010", "EYE-VFD-020"],
    },
    {
      id: "impact",
      kind: "complication",
      label: "Loss of driving, falls, progression of the cause",
      from: [{ id: "symptom", verb: "leads to", type: "risk" }],
      why: {
        beginner: "Missing part of the field makes driving unsafe and falls more likely, and the cause may get worse if it is not treated.",
        student: "Field loss restricts driving and independence and raises the risk of falls. Untreated compression, glaucoma or giant cell arteritis causes further, sometimes bilateral and permanent, loss.",
      },
      claims: ["EYE-VFD-010"],
    },
  ],
  mindMap: [
    { label: "Monocular (pre-chiasmal)", items: ["Central scotoma: optic neuritis, macular disease", "Arcuate scotoma: glaucoma", "Tunnel vision: late glaucoma, retinitis pigmentosa", "Altitudinal: ischaemic optic neuropathy", "Enlarged blind spot: papilloedema"] },
    { label: "Chiasmal", items: ["Pituitary adenoma (upper fields first)", "Craniopharyngioma (lower fields first)", "Meningioma", "Aneurysm"] },
    { label: "Post-chiasmal", items: ["Stroke", "Tumour", "Abscess", "Trauma", "Demyelination"] },
    { label: "Quadrantanopia", items: ["Superior: temporal lobe", "Inferior: parietal lobe"] },
    { label: "Assessment", items: ["Acuity", "Colour vision", "Pupils", "Confrontation with a red pin", "Fundoscopy", "Formal perimetry", "Imaging"] },
    { label: "Consequences", items: ["Driving restriction", "Falls", "Reading difficulty", "Visual neglect may coexist"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bumping into objects or people on one side", node: "symptom", presents: ["falls"] },
      { text: "Losing the place when reading, or missing the start or end of lines", node: "symptom", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Sudden loss of the top or bottom half of the vision in one eye", node: "pre", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Headache, with menstrual change, galactorrhoea or change in appearance in pituitary disease", node: "chiasm", presents: ["headache"] },
      { text: "Driving near misses, or a defect found at a routine eye test", node: "impact", presents: ["fitness-to-drive"] },
    ],
    signs: [
      { text: "Defect in one eye, with reduced acuity, colour vision or a relative afferent pupillary defect: optic nerve", node: "pre" },
      { text: "Loss of both temporal fields to a red target: chiasm", node: "chiasm", claims: ["EYE-VFD-010"] },
      { text: "Same half-field lost in both eyes with normal acuity and pupils: behind the chiasm", node: "post", claims: ["EYE-VFD-010"] },
      { text: "Homonymous upper or lower quarter lost: temporal or parietal lobe", node: "quadrant" },
      { text: "Cupped disc (glaucoma), pale disc (optic atrophy) or swollen disc on fundoscopy", node: "pre" },
    ],
    labs: [
      { text: "Perimetry chart showing the shape and whether the two eyes match", node: "tests" },
      { text: "Raised inflammatory markers when giant cell arteritis causes ischaemic optic neuropathy", node: "pre" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Acuity, colour vision, pupils, fields to confrontation in each eye separately, and fundoscopy",
        shows: {
          beginner: "Shows whether one eye or both is affected and which part of the picture is missing, which points to where the damage is.",
          student: "Monocular or binocular, respect for the vertical or horizontal midline, and congruity localise the lesion. A red target is more sensitive for central and temporal loss. Test for visual neglect as well as field loss.",
        },
        node: "wiring",
        claims: ["EYE-VFD-020"],
      },
    ],
    confirmatory: [
      { test: "Formal perimetry (automated or Goldmann)", shows: "An accurate, repeatable map for diagnosis, monitoring and driving assessment.", node: "tests", claims: ["EYE-VFD-020"] },
    ],
    definitive: [
      { test: "Brain imaging for a homonymous defect (emergency CT or MRI on the stroke pathway if sudden)", shows: "Infarct, haemorrhage or mass in the tract, radiation or occipital lobe.", node: "post", claims: ["EYE-VFD-020"] },
      { test: "MRI of the pituitary region with pituitary hormone tests, including prolactin, for a bitemporal defect", shows: "A sellar or suprasellar mass and its endocrine effects.", node: "chiasm", claims: ["EYE-VFD-020"] },
      { test: "Intraocular pressure and optic disc assessment; erythrocyte sedimentation rate (ESR) and C-reactive protein (CRP) in an older person with sudden monocular loss", shows: "Glaucoma, or giant cell arteritis behind an ischaemic optic neuropathy.", node: "pre", claims: ["EYE-VFD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden homonymous field loss: treat as a stroke with emergency admission through the stroke pathway", claims: ["EYE-VFD-020"] },
      { action: "Sudden monocular loss in an older person with headache, jaw claudication or scalp tenderness: suspect giant cell arteritis, start high-dose corticosteroids at once and arrange same-day specialist assessment", claims: ["EYE-VFD-020"] },
    ],
    firstLine: [
      { action: "Refer according to the site: ophthalmology for monocular defects, urgent imaging and endocrine or neurosurgical referral for bitemporal defects, stroke or neurology services for homonymous defects", claims: ["EYE-VFD-020"] },
      { action: "Advise the person not to drive until assessed, and that a field defect has to be reported to the Driver and Vehicle Licensing Agency (DVLA)", claims: ["EYE-VFD-001", "EYE-VFD-020"] },
    ],
    definitive: [
      { action: "Treat the cause: stroke secondary prevention, surgery or medical treatment for a pituitary tumour (a dopamine agonist for a prolactinoma), pressure lowering for glaucoma, corticosteroids for giant cell arteritis", claims: ["EYE-VFD-020"] },
    ],
    escalation: [
      { action: "Persistent defect: low-vision and orthoptic rehabilitation with scanning training, occupational therapy and falls prevention; registration as sight impaired where eligible", claims: ["EYE-VFD-020"] },
      { action: "Sudden headache, vomiting and field or eye-movement loss in someone with a pituitary tumour: suspect pituitary apoplexy and refer as an emergency", claims: ["EYE-VFD-020"] },
    ],
  },
  reasoning: [
    { answer: "Each half of the visual field projects to the opposite retina and, after nasal fibres cross at the chiasm, to the opposite occipital cortex, in strict spatial order." },
    { answer: "A lesion interrupts the fibres at one point on this pathway." },
    { answer: "The field loss takes a shape set by the site: monocular before the chiasm, bitemporal at it, homonymous behind it." },
    { answer: "Collisions, reading difficulty, driving incidents or a chance finding; acuity is often normal and the person may blame one eye." },
    { answer: "Stroke, pituitary and other tumours, glaucoma, optic neuritis, ischaemic optic neuropathy, retinal detachment, and visual neglect, which is inattention and not field loss." },
    { answer: "Sudden onset, features of giant cell arteritis, new headache with a bitemporal defect, or any other neurological sign." },
    { answer: "Localise from the pattern, image the indicated site, treat the cause urgently when it is vascular or compressive, and deal with driving and safety." },
    { answer: "Sudden against gradual onset, one eye against both, and whether acuity and pupils are affected each send the patient down a different pathway." },
  ],
  twist: {
    change: "A 38-year-old woman has gradually begun brushing against door frames on both sides. Her periods stopped a year ago. To confrontation with a red pin she misses the target in the outer half of the field of each eye.",
    consequence: "This is a bitemporal hemianopia, which places the lesion at the chiasm and not in a hemisphere. She needs MRI of the pituitary region and pituitary hormone tests, including prolactin, not the stroke pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a lesion of the right optic tract produces loss of the left half of the visual field in both eyes.",
      prompt: "Trace the fibres from each retina to the tract.",
      keyPoints: ["Left field falls on the right half of each retina", "Right temporal retina fibres stay uncrossed", "Left nasal retina fibres cross at the chiasm", "Both join the right optic tract"],
      model: "Light from the left field falls on the right half of each retina: the temporal retina of the right eye and the nasal retina of the left eye. Temporal fibres from the right eye do not cross; nasal fibres from the left eye cross at the chiasm. Both sets run in the right optic tract, so a lesion there removes the left half-field of both eyes.",
      rule: "Behind the chiasm, each side of the brain sees the opposite half of the world.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man with epilepsy from a right temporal lobe tumour cannot see a target in the upper left part of the field with either eye. The rest of the field is full.",
      prompt: "Name the defect and explain it.",
      keyPoints: ["Left superior homonymous quadrantanopia", "Right temporal lobe lesion", "Meyer's loop carries lower radiation fibres", "Lower fibres serve the upper field"],
      model: "A left superior homonymous quadrantanopia. The lower fibres of the right optic radiation loop through the temporal lobe (Meyer's loop) and carry the upper left field of both eyes, so a right temporal lesion removes that quadrant.",
      answerLabel: "Left superior homonymous quadrantanopia",
      rule: "Temporal lobe: top quarter. Parietal lobe: bottom quarter.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old man has headaches, reduced libido and loss of the outer half of the visual field in both eyes.",
      lead: "Where is the lesion?",
      options: [
        { text: "Optic chiasm", why: "Correct. Compression of crossing nasal fibres gives a bitemporal hemianopia; a pituitary adenoma fits the endocrine features." },
        { text: "Right optic nerve", why: "Would affect the right eye only.", errorType: "discrimination" },
        { text: "Left optic tract", why: "Would give a right homonymous hemianopia.", errorType: "mechanism" },
        { text: "Right occipital cortex", why: "Would give a left homonymous hemianopia.", errorType: "mechanism" },
        { text: "Both maculae", why: "Would give bilateral central scotomas with reduced acuity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Loss of both temporal fields means the crossing fibres are affected, and only the chiasm contains them together.",
      rule: "Bitemporal means chiasm.",
    },
    q4: {
      kind: "investigation",
      stem: "A 74-year-old woman with hypertension suddenly cannot see anything to her right with either eye. Acuity is 6/6 bilaterally, pupils are normal and there is no limb weakness.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Emergency assessment and brain imaging on the stroke pathway", why: "Correct. A sudden homonymous hemianopia is a stroke of the posterior circulation until proven otherwise." },
        { text: "Routine referral to an optician for new glasses", why: "Refraction cannot correct a field defect.", errorType: "application" },
        { text: "Intraocular pressure measurement", why: "Glaucoma gives slow, arcuate, non-homonymous loss.", errorType: "discrimination" },
        { text: "MRI of the pituitary as an outpatient", why: "Chiasmal lesions give bitemporal, not homonymous, loss.", errorType: "mechanism" },
        { text: "Reassure because acuity is normal", why: "Post-chiasmal lesions spare acuity; normal acuity does not exclude stroke.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Isolated homonymous hemianopia without weakness is a common presentation of occipital infarction and is easily missed.",
      rule: "Sudden homonymous loss is a stroke.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 76-year-old woman wakes with loss of the lower half of the vision in her right eye. She has had two weeks of scalp tenderness and pain in her jaw on chewing. The right disc is pale and swollen.",
      lead: "Which is the most likely cause of the field defect?",
      options: [
        { text: "Arteritic anterior ischaemic optic neuropathy", why: "Correct. A monocular altitudinal defect with features of giant cell arteritis; needs immediate corticosteroids to protect the other eye." },
        { text: "Pituitary adenoma", why: "Gives gradual bitemporal loss, not a sudden altitudinal defect in one eye.", errorType: "discrimination" },
        { text: "Occipital lobe infarct", why: "Gives a homonymous defect in both eyes with a normal disc.", errorType: "discrimination" },
        { text: "Primary open-angle glaucoma", why: "Slow, painless arcuate loss with a cupped disc.", errorType: "knowledge" },
        { text: "Migraine aura", why: "Transient, positive visual phenomena that resolve fully.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The optic nerve head has an upper and lower blood supply, so ischaemia gives loss that respects the horizontal midline in one eye.",
      rule: "Horizontal midline, one eye: the nerve head or retina.",
      safetyCritical: true,
    },
  },
  levels: {
    "Lesion on the visual pathway": { beginner: "Damage somewhere between the eye and the back of the brain" },
    "Damage follows the wiring: nasal fibres cross at the chiasm": { beginner: "The fibres are sorted, and half of them cross over" },
    "Before the chiasm: defect in one eye": { beginner: "Before the crossing: one eye affected" },
    "At the chiasm: bitemporal hemianopia": { beginner: "At the crossing: outer halves lost in both eyes" },
    "Behind the chiasm: homonymous hemianopia opposite the lesion": { beginner: "After the crossing: same side lost in both eyes" },
    "Radiation or cortex: quadrantanopia, macular sparing": { beginner: "Further back: a quarter lost, centre may be spared" },
    "Bumping into things, missing part of the page, often unnoticed": { beginner: "Bumping into things, often without knowing why" },
    "Perimetry maps the defect; imaging finds the lesion": { beginner: "A field test maps the gap and a scan finds the cause" },
    "Loss of driving, falls, progression of the cause": { beginner: "Driving stops, falls happen, the cause may worsen" },
  },
  enquiry: {
    opening: "After an occipital stroke the very centre of vision is often left intact inside an otherwise blind half-field, and the reason given in most textbooks may not be the whole story.",
    questions: [
      {
        question: "Why is the macula often spared in a homonymous hemianopia from occipital infarction?",
        status: "debated",
        answer: {
          beginner: "The part of the brain that handles the centre of vision is large and sits at the very back tip. It can get blood from two arteries, so when one is blocked, the other may keep it alive. Other explanations have also been put forward.",
          student: "The usual explanation is dual supply: the occipital pole, where the macula is represented, receives blood from the middle cerebral artery as well as the posterior cerebral artery. The large cortical area devoted to the macula also means that an incomplete lesion is more likely to leave some of it working.",
          advanced: "Alternative or additional explanations include a strip of retina along the vertical midline that projects to both hemispheres, and testing artefact from small eye movements during perimetry. These are not mutually exclusive, and the contribution of each in a given patient is rarely established.",
        },
        discriminate: "Comparing the amount of sparing with the extent of occipital pole infarction on imaging, using perimetry that controls fixation, would separate vascular sparing from bilateral representation and artefact.",
        limits: "Arterial territories at the occipital pole vary between people, and fixation is hard to control in someone with a new hemianopia.",
        claims: ["EYE-VFD-010"],
      },
    ],
  },
  sources: [S.dvlaFtd, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-VFD-010", text: "Anatomy of the visual pathway including decussation of nasal fibres at the chiasm, Meyer's loop and the parietal radiation, and cortical representation of the macula; field defects produced by lesions at each site, including congruity, direction of chiasmal compression by pituitary adenoma and craniopharyngioma, and macular sparing; causes of monocular, chiasmal and post-chiasmal defects; sparing of acuity and pupils by post-geniculate lesions; unawareness of field loss; proposed explanations of macular sparing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-VFD-001", text: "Group 1 (car and motorcycle): first unprovoked seizure, stop driving and notify DVLA, for 6 months (12 months if an underlying cause raises the risk); epilepsy, 12 months from the last seizure; stroke, no driving for 1 month and notify only if a deficit (visual field, cognitive or limb) persists at 1 month; TIA, 1 month off driving after each episode without notifying. Group 2 rules are stricter (for example 5 years after a first unprovoked seizure, 1 year after stroke or TIA). Reflex syncope with a reliable prodrome not while driving: may drive without notifying. Eyesight: read a number plate at 20 metres in good daylight with Snellen 6/12 using both eyes, plus a minimum field. The licence holder has the legal duty to notify; doctors explain this, document advice, inform DVLA promptly if the patient cannot understand (for example dementia), and if a patient keeps driving when unfit after every reasonable effort to persuade them, disclose to the DVLA medical adviser.", source: "dvla-assessing-fitness-to-drive", locator: "Neurological disorders; visual disorders; appendix D; general information", review: "unreviewed" },
    { id: "EYE-VFD-020", text: "Bedside assessment of acuity, colour vision, pupils, confrontation fields and fundi; formal perimetry; emergency stroke pathway and brain imaging for sudden homonymous loss; MRI of the pituitary region and pituitary hormone tests for bitemporal loss; intraocular pressure and disc assessment for glaucoma; inflammatory markers and immediate corticosteroids for suspected giant cell arteritis; referral by site; advice not to drive and to notify the DVLA; treatment of the underlying cause; visual rehabilitation; emergency referral for pituitary apoplexy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
