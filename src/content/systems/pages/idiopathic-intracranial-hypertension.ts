import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Idiopathic intracranial hypertension. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const idiopathicIntracranialHypertension: TopicPage = {
  slug: "idiopathic-intracranial-hypertension",
  vignette: {
    text:
      "A 26-year-old woman has had a daily headache for six weeks. It is worse when she lies down or bends forward, and she hears a whooshing in her ears in time with her pulse. Several times a day her vision greys out for a few seconds when she stands up. She has gained 12 kg over the past year. Both optic discs are swollen, and the rest of the neurological examination is normal.",
    question: "What must be excluded before this can be called a benign cause, and what is at risk if it is left?",
    reveal:
      "Idiopathic intracranial hypertension. Pressure inside the skull is raised without a mass, hydrocephalus or venous sinus thrombosis, and the swollen optic nerves are at risk of permanent damage. She needs urgent brain and venous imaging, then a lumbar puncture to measure the opening pressure, formal visual field testing, and treatment built around weight loss, with acetazolamide and surgery held for threatened sight.",
  },
  summary: {
    beginner:
      "The brain floats in fluid. In this condition the fluid pressure is too high even though scans show no tumour or blockage. It mostly affects young women who have recently gained weight. It causes headaches and can squeeze the nerves of sight, so the main aim of treatment is to protect vision. Losing weight is the treatment that works best.",
    student:
      "Idiopathic intracranial hypertension (IIH) is raised intracranial pressure (ICP) with normal brain imaging and normal cerebrospinal fluid (CSF) composition. It typically affects women of childbearing age with obesity or recent weight gain. Features: headache worse lying down or on straining, transient visual obscurations, pulsatile tinnitus, horizontal diplopia from a sixth nerve palsy, and papilloedema. Diagnosis needs imaging with venography to exclude a mass and venous sinus thrombosis, then lumbar puncture showing a raised opening pressure (above 25 cmH2O in adults). Management: weight loss, acetazolamide (topiramate is an alternative), monitoring of visual fields, and CSF diversion or optic nerve sheath fenestration if vision is threatened.",
    advanced:
      "The cause is unknown. Proposed contributors include reduced CSF absorption, raised cerebral venous pressure and hormonal effects of adipose tissue. Narrowing of the transverse venous sinuses is common on venography but may be a consequence of raised pressure as well as a cause, since it can reverse after CSF is removed. Headache often persists after pressure and papilloedema settle and frequently has migrainous features, so headache severity is a poor guide to visual risk. A raised opening pressure alone, without papilloedema, should be interpreted with caution.",
  },
  normal: {
    beginner: "Fluid is made deep inside the brain, flows around it and drains back into the veins. Making and draining are balanced, so the pressure stays steady.",
    student:
      "CSF is produced by the choroid plexus, circulates through the ventricles and subarachnoid space, and is absorbed mainly through arachnoid granulations into the dural venous sinuses. Absorption depends on the pressure difference between CSF and venous blood.",
    advanced: "The subarachnoid space extends along the optic nerve sheath, so CSF pressure is transmitted directly to the optic nerve head.",
  },
  keyPoints: [
    "Young woman, recent weight gain, headache and papilloedema: think IIH.",
    "Papilloedema needs urgent imaging: IIH is a diagnosis of exclusion.",
    "Always image the venous sinuses: venous sinus thrombosis mimics IIH.",
    "The danger is permanent visual loss, so monitor formal visual fields.",
    "Weight loss is the only disease-modifying treatment.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Female sex, obesity, recent weight gain",
      why: {
        beginner: "Nearly everyone affected is a young woman who has put on weight. Some medicines can also set it off.",
        student: "Strong association with obesity in women of reproductive age. Medicines linked to raised ICP include tetracyclines, retinoids and vitamin A excess, and withdrawal of long-term corticosteroids.",
      },
      claims: ["NEU-IIH-010"],
    },
    {
      id: "csf",
      kind: "process",
      label: "CSF pressure rises without a structural cause",
      from: [{ id: "risk", verb: "by an uncertain route leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Fluid seems to drain less well, so pressure builds. Exactly why is not known.",
        student: "Impaired CSF absorption and raised venous sinus pressure are the leading explanations; the ventricles are not enlarged and there is no mass.",
      },
      claims: ["NEU-IIH-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Headache worse lying down, straining or coughing",
      from: [{ id: "csf", verb: "stretches meninges and vessels, causing", type: "causes" }],
      why: {
        beginner: "Lying flat or straining pushes the pressure higher, so the headache worsens.",
        student: "Recumbency and Valsalva manoeuvres raise venous and therefore CSF pressure. Many patients also have a migraine-like headache.",
      },
      claims: ["NEU-IIH-010"],
    },
    {
      id: "tinnitus",
      kind: "symptom",
      label: "Pulsatile tinnitus",
      from: [{ id: "csf", verb: "with turbulent venous sinus flow gives", type: "causes" }],
      why: "Thought to arise from turbulent flow through narrowed transverse sinuses, heard as a whooshing in time with the pulse.",
      claims: ["NEU-IIH-010"],
    },
    {
      id: "disc",
      kind: "sign",
      label: "Papilloedema",
      from: [{ id: "csf", verb: "is transmitted along the optic nerve sheath, causing", type: "causes" }],
      predict: "The space around the brain continues along the optic nerve. What will raised pressure there do to the nerve head?",
      why: {
        beginner: "The pressure squeezes the nerve of sight where it enters the eye, and it swells.",
        student: "Raised sheath pressure blocks axoplasmic flow at the optic nerve head; axons swell, giving bilateral disc swelling with blurred margins and loss of venous pulsation.",
      },
      claims: ["NEU-IIH-010"],
    },
    {
      id: "sixth",
      kind: "sign",
      label: "Sixth nerve palsy with horizontal diplopia",
      from: [{ id: "csf", verb: "stretches the abducens nerve, causing", type: "causes" }],
      why: "The abducens nerve has a long intracranial course and is stretched by raised pressure: a false localising sign.",
      claims: ["NEU-IIH-010"],
    },
    {
      id: "lp",
      kind: "lab",
      label: "Normal imaging, raised opening pressure, normal CSF",
      from: [{ id: "csf", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Scans are normal, but a needle test in the lower back shows the fluid is under high pressure.",
        student: "No mass, hydrocephalus or venous thrombosis on imaging; lumbar puncture in the lateral position shows an opening pressure above 25 cmH2O with normal cells, protein and glucose.",
      },
      claims: ["NEU-IIH-010", "NEU-IIH-020"],
    },
    {
      id: "vision",
      kind: "complication",
      label: "Progressive visual field loss and optic atrophy",
      from: [{ id: "disc", verb: "if sustained leads to", type: "risk" }],
      why: {
        beginner: "A nerve that stays swollen slowly dies. Side vision goes first, so the person may not notice.",
        student: "Chronic papilloedema causes axonal loss: enlarged blind spot, then peripheral constriction, with central acuity spared until late. Loss is irreversible.",
      },
      claims: ["NEU-IIH-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Women of childbearing age", "Obesity", "Recent weight gain"] },
    { label: "Associated medicines", items: ["Tetracyclines", "Retinoids and vitamin A", "Steroid withdrawal", "Growth hormone"] },
    { label: "Features", items: ["Postural headache", "Transient visual obscurations", "Pulsatile tinnitus", "Horizontal diplopia", "Papilloedema"] },
    { label: "Must exclude", items: ["Space-occupying lesion", "Hydrocephalus", "Cerebral venous sinus thrombosis", "Meningitis", "Malignant hypertension"] },
    { label: "Treatment", items: ["Weight loss", "Acetazolamide", "Topiramate", "CSF shunt", "Optic nerve sheath fenestration"] },
  ],
  presentation: {
    symptoms: [
      { text: "Daily headache, worse lying down, on waking or on straining", node: "headache", presents: ["headache"] },
      { text: "Transient visual obscurations: seconds of greying or blackout, often on standing or bending", node: "disc", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Pulsatile tinnitus", node: "tinnitus", presents: ["tinnitus"] },
      { text: "Horizontal double vision", node: "sixth", presents: ["diplopia"] },
      { text: "Nausea", node: "headache", presents: ["nausea"] },
    ],
    signs: [
      { text: "Bilateral papilloedema", node: "disc" },
      { text: "Enlarged blind spot and constricted peripheral fields", node: "vision", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Failure of abduction of one or both eyes", node: "sixth", presents: ["diplopia"] },
      { text: "Otherwise normal neurological examination and normal conscious level", node: "csf" },
    ],
    labs: [
      { text: "MRI brain and venography: no mass, no hydrocephalus, no venous sinus thrombosis", node: "lp" },
      { text: "Lumbar puncture: raised opening pressure with normal CSF constituents", node: "lp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood pressure, fundoscopy, visual acuity, colour vision and pupil responses",
        shows: {
          beginner: "Looks for swollen nerves at the back of the eye and checks how well the person sees. Very high blood pressure can cause the same swelling.",
          student: "Confirms papilloedema and screens for optic nerve dysfunction. Malignant hypertension must be excluded as a cause of disc swelling.",
        },
        node: "disc",
        claims: ["NEU-IIH-020"],
      },
      { test: "Formal visual field testing (perimetry)", shows: "Detects the enlarged blind spot and peripheral loss that patients do not notice; the baseline for follow-up.", node: "vision", claims: ["NEU-IIH-020"] },
    ],
    confirmatory: [
      {
        test: "Urgent MRI brain with MR venography (or CT with CT venography)",
        shows: "Excludes a space-occupying lesion, hydrocephalus and cerebral venous sinus thrombosis. Imaging comes before lumbar puncture when there is papilloedema.",
        node: "lp",
        claims: ["NEU-IIH-001", "NEU-IIH-020"],
      },
    ],
    definitive: [
      {
        test: "Lumbar puncture with opening pressure, lying on the side",
        shows: {
          beginner: "Measures the fluid pressure directly and checks the fluid is otherwise normal.",
          student: "Opening pressure above 25 cmH2O in an adult with normal cell count, protein and glucose completes the diagnosis. Removing CSF gives only short-lived relief.",
        },
        node: "lp",
        claims: ["NEU-IIH-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Papilloedema: same-day discussion and urgent imaging; rapidly falling vision is an emergency needing neurology, ophthalmology and neurosurgical input", claims: ["NEU-IIH-020"] },
      { action: "Stop any causative medicine where possible", claims: ["NEU-IIH-020"] },
    ],
    firstLine: [
      { action: "Supported weight loss, which can bring the condition into remission", claims: ["NEU-IIH-020"] },
      { action: "Acetazolamide (a carbonic anhydrase inhibitor that reduces CSF production) when vision is affected; topiramate is an alternative", detail: "Acetazolamide commonly causes tingling of the fingers and altered taste. Topiramate is teratogenic and reduces the effectiveness of hormonal contraception, so pregnancy prevention must be discussed.", claims: ["NEU-IIH-020"] },
      { action: "Treat the headache in its own right, often as migraine, and avoid frequent analgesic use that leads to medication overuse headache", claims: ["NEU-IIH-020"] },
    ],
    definitive: [
      { action: "Regular joint neurology and ophthalmology review with visual fields and disc appearance until papilloedema has resolved", claims: ["NEU-IIH-020"] },
    ],
    escalation: [
      { action: "Vision threatened or deteriorating despite treatment: CSF diversion (ventriculoperitoneal shunt is usual) or optic nerve sheath fenestration; a lumbar drain or repeat lumbar puncture may be used as a bridge", claims: ["NEU-IIH-020"] },
      { action: "Bariatric surgery may be considered for sustained weight loss; venous sinus stenting is used in selected cases in specialist centres", claims: ["NEU-IIH-020"] },
    ],
  },
  reasoning: [
    { answer: "CSF is made continuously and drains into the venous sinuses, keeping pressure steady." },
    { answer: "Pressure rises with no mass, no hydrocephalus and no venous clot; the cause is not fully understood." },
    { answer: "Pressure is transmitted to the optic nerve heads and stretches the sixth nerves and pain-sensitive structures." },
    { answer: "Postural headache, brief visual blackouts, pulsatile tinnitus and papilloedema in a young woman with recent weight gain." },
    { answer: "Space-occupying lesion, cerebral venous sinus thrombosis, hydrocephalus, chronic meningitis, malignant hypertension, and pseudopapilloedema such as optic disc drusen." },
    { answer: "Falling acuity or shrinking fields, severe papilloedema, or any focal deficit or drowsiness (which suggests another diagnosis)." },
    { answer: "Exclude dangerous causes, protect vision, lose weight, and treat the headache separately." },
    { answer: "Threatened vision moves management from medical treatment to urgent surgery; pregnancy changes medicine choice." },
  ],
  twist: {
    change: "The same woman is two weeks postpartum, the headache came on over three days, and she has had a seizure.",
    consequence: "Cerebral venous sinus thrombosis is now the leading diagnosis. Venography is the key test and treatment is anticoagulation, not weight loss and acetazolamide.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why raised CSF pressure causes swelling of the optic discs.",
      prompt: "Where does the subarachnoid space go?",
      keyPoints: ["Subarachnoid space continues along the optic nerve sheath", "Pressure transmitted to the nerve head", "Axoplasmic flow is blocked", "Axons swell; chronic swelling leads to axon loss"],
      model: "The optic nerve is surrounded by a sleeve of meninges containing CSF. Raised pressure in this sleeve compresses the nerve where it leaves the eye and blocks axoplasmic transport, so the axons swell and the disc margins blur. If this persists the axons die, giving optic atrophy and field loss.",
      rule: "The optic nerve is a pressure gauge for the CSF.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman with a body mass index of 38 has headaches, momentary blackouts of vision on bending and bilateral disc swelling. MRI and MR venography are normal. Lumbar puncture opening pressure is 34 cmH2O with normal CSF.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Papilloedema", "Normal imaging including venography", "Raised opening pressure", "Normal CSF constituents"],
      model: "Idiopathic intracranial hypertension: raised pressure with papilloedema, normal imaging and normal CSF composition.",
      answerLabel: "Idiopathic intracranial hypertension",
      rule: "High pressure, normal scan, normal fluid.",
    },
    q3: {
      kind: "investigation",
      stem: "A 24-year-old woman with a month of headache is found by her optician to have bilateral swollen optic discs. She is alert with no focal signs.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "Urgent brain imaging with venography", why: "Correct. A mass and venous sinus thrombosis must be excluded before anything else." },
        { text: "Immediate lumbar puncture", why: "Should follow imaging when there is papilloedema, in case of a mass.", errorType: "sequencing" },
        { text: "Routine outpatient neurology referral", why: "Papilloedema needs same-day assessment.", errorType: "threshold" },
        { text: "Erythrocyte sedimentation rate", why: "Used for giant cell arteritis in older adults, not this presentation.", errorType: "discrimination" },
        { text: "Trial of a triptan", why: "Treating as migraine ignores the papilloedema.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "IIH is a diagnosis of exclusion; imaging first, then lumbar puncture.",
      rule: "Papilloedema: scan before needle.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman with confirmed IIH has mild field loss that is stable. She asks which treatment is most likely to put the condition into remission.",
      lead: "Which is the best answer?",
      options: [
        { text: "Weight loss", why: "Correct. It is the only treatment shown to modify the disease." },
        { text: "Repeated lumbar punctures", why: "Relief lasts hours to days because CSF is quickly replaced.", errorType: "mechanism" },
        { text: "Long-term oral prednisolone", why: "Causes weight gain, and withdrawal can raise pressure.", errorType: "knowledge" },
        { text: "Regular codeine", why: "Does not lower pressure and risks medication overuse headache.", errorType: "application" },
        { text: "Immediate ventriculoperitoneal shunt", why: "Reserved for threatened vision.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Acetazolamide lowers CSF production and helps while weight is lost, but weight loss addresses the driver.",
      rule: "Weight loss first; surgery to save sight.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 17-year-old started an oral antibiotic for acne two months ago and now has headaches and papilloedema with normal imaging.",
      lead: "Which medicine is most likely to be responsible?",
      options: [
        { text: "Doxycycline", why: "Correct. Tetracyclines are a recognised cause of raised intracranial pressure." },
        { text: "Erythromycin", why: "Not a recognised association.", errorType: "knowledge" },
        { text: "Trimethoprim", why: "Not a recognised association.", errorType: "knowledge" },
        { text: "Topical benzoyl peroxide", why: "A topical agent, not an oral antibiotic.", errorType: "reading" },
        { text: "Flucloxacillin", why: "Not used for acne and not associated.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Tetracyclines and retinoids are both used for acne and both linked to raised pressure, so they should not be combined.",
      rule: "Acne treatment plus papilloedema: check the drug chart.",
    },
  },
  levels: {
    "Female sex, obesity, recent weight gain": { beginner: "Young woman who has gained weight" },
    "CSF pressure rises without a structural cause": { beginner: "Fluid pressure rises with a normal scan" },
    "Headache worse lying down, straining or coughing": { beginner: "Headache worse lying flat or straining" },
    "Pulsatile tinnitus": { beginner: "Whooshing in the ears with the pulse" },
    "Papilloedema": { beginner: "Swollen nerves at the back of the eyes" },
    "Sixth nerve palsy with horizontal diplopia": { beginner: "Double vision side by side" },
    "Normal imaging, raised opening pressure, normal CSF": { beginner: "Needle test shows high pressure" },
    "Progressive visual field loss and optic atrophy": { beginner: "Side vision is slowly lost" },
  },
  enquiry: {
    opening: "The name admits that the cause is unknown, and the commonest scan finding may be an effect rather than a cause.",
    questions: [
      {
        question: "Does narrowing of the venous sinuses cause the raised pressure, or does the raised pressure cause the narrowing?",
        status: "debated",
        answer: {
          beginner: "The veins that drain fluid from the head often look squeezed. They may be squeezed by the high pressure, and once squeezed they drain even less well, so the two may feed each other.",
          student: "Transverse sinus narrowing is frequent in IIH. It can lessen after CSF is removed, which suggests external compression by raised pressure; but a narrowed sinus raises venous pressure and reduces CSF absorption, so a self-reinforcing loop is plausible.",
          advanced: "The loop model explains why a transient trigger might produce sustained hypertension and why both CSF diversion and stenting can work. It does not explain the sex and weight associations, for which hormonal and metabolic hypotheses are being studied.",
        },
        discriminate: "Venography and pressure measurement before and after CSF drainage shows whether a narrowing is fixed or collapsible.",
        limits: "Evidence for venous sinus stenting comes largely from case series rather than randomised comparison.",
        claims: ["NEU-IIH-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-IIH-010", text: "CSF production and absorption, the continuity of the subarachnoid space with the optic nerve sheath, the mechanism of papilloedema and of sixth nerve palsy as a false localising sign, associations with obesity and medicines, the pattern of visual field loss and the debate over venous sinus stenosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-IIH-001", text: "NICE CG150: evaluate, and consider investigation or referral for, headache with any red flag: worsening headache with fever; sudden onset reaching maximum within 5 minutes; new neurological deficit, cognitive dysfunction or personality change; impaired consciousness; head trauma within about 3 months; headache triggered by cough, Valsalva, sneeze or exercise; orthostatic headache; features of giant cell arteritis or acute angle-closure glaucoma; or a substantial change in headache character. Also consider investigation or referral for new headache with compromised immunity, malignancy (under 20, or a cancer that spreads to the brain) or unexplained vomiting.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.2", review: "unreviewed" },
    { id: "NEU-IIH-020", text: "Urgent assessment of papilloedema with blood pressure and visual function; imaging with venography before lumbar puncture; opening pressure above 25 cmH2O with normal CSF; weight loss as the main treatment; acetazolamide or topiramate with pregnancy precautions for topiramate; separate headache management; CSF diversion or optic nerve sheath fenestration for threatened vision; joint neurology and ophthalmology follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
