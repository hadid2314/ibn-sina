import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Papilloedema: optic disc swelling from raised intracranial pressure. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const papilloedema: TopicPage = {
  slug: "papilloedema",
  vignette: {
    text:
      "A 27-year-old woman who has gained weight over the past year has had a daily headache for six weeks. It is worse on waking and when she bends forward. For a few seconds at a time her vision greys out when she stands up, and she hears a whooshing in her ears in time with her pulse. Her optician saw that the edges of both optic discs were blurred.",
    question: "What links the headache, the brief greying of vision and the appearance of the discs, and what must be excluded first?",
    reveal:
      "Bilateral optic disc swelling from raised intracranial pressure. The pressure is transmitted along the sheath of each optic nerve and stalls transport inside the nerve fibres at the disc. She needs same-day assessment with blood pressure measurement and urgent brain imaging, including the venous sinuses, to exclude a mass or venous sinus thrombosis before a lumbar puncture measures the opening pressure. If imaging is normal and the pressure is high, idiopathic intracranial hypertension is the likely cause.",
  },
  summary: {
    beginner:
      "The optic nerve carries sight from the eye to the brain and is wrapped in the same fluid that surrounds the brain. If the pressure inside the skull rises, the pressure squeezes the nerve where it enters the back of the eye and the nerve head swells. This swelling is called papilloedema. It is a warning sign that needs urgent tests to find out why the pressure is high.",
    student:
      "Papilloedema is optic disc swelling caused by raised intracranial pressure (ICP); it is almost always bilateral. Causes: space-occupying lesion, idiopathic intracranial hypertension (IIH), cerebral venous sinus thrombosis, hydrocephalus, meningitis and intracranial haemorrhage. Features: headache worse on lying, waking, coughing or straining; transient visual obscurations; pulsatile tinnitus; sixth nerve palsy. Fundoscopy: blurred disc margins, loss of spontaneous venous pulsation, venous engorgement, haemorrhages and an obliterated cup. Acuity is preserved until late; the blind spot enlarges. Manage as an emergency: blood pressure, urgent neuroimaging with venography, then lumbar puncture (LP) for opening pressure if imaging shows it is safe. Treat the cause.",
    advanced:
      "Disc swelling is a mechanical axoplasmic stasis at the lamina cribrosa, not simple oedema; it takes days to develop, so a normal disc does not exclude acutely raised ICP, and an atrophic disc cannot swell. Other causes of a swollen disc (malignant hypertension, optic neuritis, anterior ischaemic optic neuropathy, central retinal vein occlusion) and pseudopapilloedema from optic disc drusen must be told apart; the term papilloedema is reserved for raised ICP.",
  },
  normal: {
    beginner: "Each optic nerve is a cable of about a million fibres. The fibres move nutrients along their length, and the nerve sits in a sleeve of brain fluid.",
    student:
      "Retinal ganglion cell axons converge at the optic disc and pass through the lamina cribrosa. The optic nerve is surrounded by meninges, and its subarachnoid space is continuous with the intracranial subarachnoid space. Axoplasmic transport moves material along the axons in both directions.",
    advanced: "Transport depends on a pressure gradient across the lamina cribrosa between intraocular pressure in front and cerebrospinal fluid pressure behind; the central retinal vein crosses the same space, which is why venous pulsation is lost early.",
  },
  keyPoints: [
    "Papilloedema means disc swelling from raised intracranial pressure; treat it as an emergency until a cause is found.",
    "Almost always bilateral; vision is good until late, so normal acuity is not reassuring.",
    "Measure the blood pressure: malignant hypertension also swells the discs.",
    "Image the brain and venous sinuses before lumbar puncture.",
    "Transient visual obscurations and an enlarging blind spot warn of threatened vision.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Mass, IIH, venous sinus thrombosis, hydrocephalus",
      why: {
        beginner: "Something adds volume inside the skull or blocks the drainage of brain fluid or blood.",
        student: "Space-occupying lesion, idiopathic intracranial hypertension (typically a young woman with obesity), cerebral venous sinus thrombosis, obstructive hydrocephalus, meningitis or haemorrhage.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Raised intracranial pressure",
      from: [{ id: "cause", verb: "within a rigid skull causes", type: "causes" }],
      why: {
        beginner: "The skull cannot stretch, so extra volume raises the pressure.",
        student: "Monro-Kellie doctrine: brain, blood and cerebrospinal fluid (CSF) share a fixed volume; once compensation is used up, pressure rises steeply.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "sheath",
      kind: "process",
      label: "Pressure transmitted along the optic nerve sheath",
      from: [{ id: "icp", verb: "is passed through CSF to", type: "causes" }],
      why: {
        beginner: "The fluid sleeve around the optic nerve is joined to the fluid around the brain, so the pressure reaches the back of the eye.",
        student: "The subarachnoid space of the optic nerve is continuous with the intracranial space, so CSF pressure rises behind the lamina cribrosa on both sides.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "stasis",
      kind: "process",
      label: "Axoplasmic flow stalls at the disc",
      from: [{ id: "sheath", verb: "compresses the axons, so", type: "causes" }],
      predict: "The nerve fibres carry material along their length. What happens to a fibre just in front of a point where it is squeezed?",
      why: {
        beginner: "Material moving along the nerve fibres piles up where they are squeezed, and the fibres swell.",
        student: "Axoplasmic transport is held up at the lamina cribrosa; axons swell in the prelaminar disc and secondarily compress the venous outflow.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "disc",
      kind: "sign",
      label: "Bilateral swollen optic discs",
      from: [{ id: "stasis", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "Through the ophthalmoscope the nerve head looks raised with fuzzy edges and swollen veins.",
        student: "Blurred margins, hyperaemia, loss of spontaneous venous pulsation, venous engorgement, obliteration of the cup, peripapillary flame haemorrhages and cotton wool spots; retinal folds (Paton's lines) in established swelling.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Headache worse lying, waking and straining",
      from: [{ id: "icp", verb: "stretches pain-sensitive structures, causing", type: "causes" }],
      why: {
        beginner: "Lying flat, coughing and bending raise the pressure further, so the headache is worst then. There may be sickness and a whooshing noise.",
        student: "Worse on waking, lying, coughing and bending; nausea and vomiting; pulsatile tinnitus; sixth nerve palsy as a false localising sign from stretch of the nerve's long intracranial course.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "obscure",
      kind: "symptom",
      label: "Transient visual obscurations",
      from: [{ id: "stasis", verb: "leaves the disc on the edge of ischaemia, causing", type: "causes" }],
      why: {
        beginner: "Vision greys or blacks out for a few seconds, often on standing or bending, because the swollen nerve head briefly loses its blood supply.",
        student: "Seconds-long loss of vision in one or both eyes with postural change or Valsalva; a marker of significant disc swelling.",
      },
      claims: ["EYE-PAP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Enlarged blind spot; high opening pressure",
      from: [
        { id: "disc", verb: "displaces the surrounding retina, shown as", type: "reveals" },
        { id: "icp", verb: "is measured as", type: "reveals" },
      ],
      why: {
        beginner: "A field test shows that the natural blind spot has grown. A needle test in the lower back shows that the fluid pressure is high.",
        student: "Perimetry: enlarged blind spot, later arcuate and inferonasal loss with constriction. LP opening pressure is raised (above 25 cmH2O in an adult lying on their side supports IIH when imaging and CSF contents are normal).",
      },
      claims: ["EYE-PAP-010", "EYE-PAP-020"],
    },
    {
      id: "atrophy",
      kind: "complication",
      label: "Optic atrophy and permanent visual loss",
      from: [{ id: "stasis", verb: "if prolonged kills axons, leading to", type: "risk" }],
      why: {
        beginner: "If the pressure stays high, nerve fibres die. The field of vision closes in from the edges and sight can be lost for good.",
        student: "Chronic swelling causes axonal loss with progressive field constriction and, late, loss of central acuity; the disc becomes pale. Fulminant IIH can blind within weeks.",
      },
      claims: ["EYE-PAP-010"],
    },
  ],
  mindMap: [
    { label: "Causes of raised ICP", items: ["Tumour or abscess", "Idiopathic intracranial hypertension", "Venous sinus thrombosis", "Hydrocephalus", "Meningitis", "Intracranial haemorrhage"] },
    { label: "Disc signs", items: ["Blurred margins", "Lost venous pulsation", "Engorged veins", "Haemorrhages", "Obliterated cup", "Paton's lines"] },
    { label: "Other swollen discs", items: ["Malignant hypertension", "Optic neuritis", "Ischaemic optic neuropathy", "Central retinal vein occlusion", "Disc drusen (pseudo)"] },
    { label: "IIH associations", items: ["Female sex", "Obesity and weight gain", "Tetracyclines", "Vitamin A derivatives", "Stopping steroids"] },
    { label: "Treatment", items: ["Treat the cause", "Weight loss", "Acetazolamide", "CSF shunt", "Optic nerve sheath fenestration"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache worse on waking, lying, coughing or bending", node: "headache", presents: ["headache"] },
      { text: "Seconds-long greying or loss of vision on standing or straining", node: "obscure", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Nausea and vomiting", node: "headache", presents: ["vomiting"] },
      { text: "Pulsatile tinnitus", node: "headache", presents: ["tinnitus"] },
      { text: "Horizontal double vision", node: "headache", presents: ["diplopia"] },
      { text: "May be symptom-free and found at an eye test", node: "disc" },
    ],
    signs: [
      { text: "Bilateral disc swelling with blurred margins and loss of venous pulsation", node: "disc", claims: ["EYE-PAP-010"] },
      { text: "Normal acuity and colour vision early; enlarged blind spot on confrontation", node: "tests" },
      { text: "Sixth nerve palsy (failure of abduction) as a false localising sign", node: "headache" },
      { text: "Pale discs with constricted fields in late disease", node: "atrophy" },
      { text: "Focal neurological signs, reduced consciousness or fever point to the cause", node: "cause" },
    ],
    labs: [
      { text: "Raised LP opening pressure with normal CSF contents in IIH", node: "tests" },
      { text: "Perimetry: enlarged blind spot, later constriction", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood pressure, acuity, colour vision, pupils, fields and dilated fundoscopy",
        shows: {
          beginner: "Confirms the swelling, checks how well the nerve is working and rules out very high blood pressure as the cause.",
          student: "Severe hypertension causes disc swelling with retinal haemorrhages and exudates. Reduced acuity, a relative afferent pupillary defect or unilateral swelling suggest another optic neuropathy.",
        },
        node: "disc",
        claims: ["EYE-PAP-020"],
      },
      { test: "Urgent MRI of the brain with venography (CT with CT venography if MRI is not available quickly)", shows: "A mass, hydrocephalus or venous sinus thrombosis. Imaging comes before lumbar puncture.", node: "cause", claims: ["EYE-PAP-020"] },
    ],
    confirmatory: [
      { test: "Lumbar puncture with opening pressure, lying on the side, once imaging shows it is safe", shows: "Confirms raised pressure; CSF contents are examined for infection, inflammation and malignancy.", node: "tests", claims: ["EYE-PAP-020"] },
      { test: "Formal perimetry and optical coherence tomography (OCT) of the disc", shows: "A baseline for the fields and the degree of swelling, used to follow the response to treatment.", node: "tests", claims: ["EYE-PAP-020"] },
    ],
    definitive: [
      { test: "Diagnosis of the cause: IIH is a diagnosis of exclusion (normal imaging including venography, normal CSF contents, raised opening pressure)", shows: "The cause decides the treatment. Ultrasound or OCT can show buried disc drusen when pseudopapilloedema is suspected.", node: "cause", claims: ["EYE-PAP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day referral to hospital (ophthalmology, neurology or the emergency department by local pathway) for anyone with suspected papilloedema", claims: ["EYE-PAP-001", "EYE-PAP-020"] },
      { action: "Measure blood pressure and treat a hypertensive emergency; assess for reduced consciousness, focal signs and fever", claims: ["EYE-PAP-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: neurosurgical referral for a mass or hydrocephalus, anticoagulation for venous sinus thrombosis, antimicrobials for infection", claims: ["EYE-PAP-020"] },
      { action: "IIH: supported weight loss is the disease-modifying treatment; stop any causative medicine", claims: ["EYE-PAP-020"] },
    ],
    definitive: [
      { action: "IIH: acetazolamide to lower CSF production, with monitoring of fields and discs; headache treated separately, avoiding medication overuse", claims: ["EYE-PAP-020"] },
    ],
    escalation: [
      { action: "Rapidly falling vision: urgent CSF diversion (shunt) or optic nerve sheath fenestration; serial lumbar punctures are only a temporary bridge", claims: ["EYE-PAP-020"] },
    ],
  },
  reasoning: [
    { answer: "Optic nerve axons transport material through the lamina cribrosa, and the nerve lies in a sheath of CSF continuous with that around the brain." },
    { answer: "Raised intracranial pressure reaches the back of the disc through the sheath and stalls axoplasmic flow, so the axons swell." },
    { answer: "Swollen discs, an enlarged blind spot and brief visual obscurations; if prolonged, axons die, the field constricts and the disc becomes pale." },
    { answer: "Postural headache, nausea, pulsatile tinnitus, transient obscurations and bilateral disc swelling with good acuity; sometimes a sixth nerve palsy." },
    { answer: "Malignant hypertension, optic neuritis, anterior ischaemic optic neuropathy, central retinal vein occlusion and optic disc drusen." },
    { answer: "Any papilloedema is urgent. Reduced consciousness, focal signs, fever, seizures or falling vision need immediate action." },
    { answer: "Check blood pressure, image the brain and veins, then measure CSF pressure, and treat whatever is raising it while protecting vision." },
    { answer: "A mass or thrombosis on imaging changes the pathway entirely; in IIH, deteriorating fields move treatment from weight loss and acetazolamide to surgery." },
  ],
  twist: {
    change: "The same disc appearance is found in a 58-year-old man with a blood pressure of 230/130 mmHg, flame haemorrhages, cotton wool spots and exudates across both retinas.",
    consequence: "This is hypertensive retinopathy with disc swelling from a hypertensive emergency. He needs admission and controlled blood pressure lowering; lumbar puncture is not the next step.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a rise in intracranial pressure produces swelling of the optic disc.",
      prompt: "Follow the pressure from the skull to the nerve fibres.",
      keyPoints: ["Optic nerve sheath subarachnoid space is continuous with the intracranial space", "Pressure rises behind the lamina cribrosa", "Axoplasmic transport stalls", "Axons swell and veins are compressed"],
      model: "CSF pressure is transmitted along the optic nerve sheath to the back of the disc. The raised pressure behind the lamina cribrosa holds up axoplasmic transport, so the axons swell in front of it. The swollen fibres raise the disc, blur its margins and compress the central retinal vein, which engorges the veins and abolishes venous pulsation.",
      rule: "Papilloedema is stalled axonal transport, not fluid leaking in.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman has morning headaches, whooshing tinnitus and vision that blacks out for seconds when she bends. Both discs have blurred margins. Acuity is 6/6 in each eye.",
      prompt: "What is the finding called, and what is the first investigation after measuring blood pressure?",
      keyPoints: ["Bilateral disc swelling with symptoms of raised pressure", "Normal acuity does not reassure", "Urgent brain imaging with venography", "Lumbar puncture only after imaging"],
      model: "Papilloedema. After checking blood pressure she needs urgent neuroimaging with venography to exclude a mass and venous sinus thrombosis; lumbar puncture with opening pressure follows if imaging is safe.",
      answerLabel: "Papilloedema: image first",
      rule: "Swollen discs: scan before needle.",
    },
    q3: {
      kind: "investigation",
      stem: "A 34-year-old man has two weeks of worsening headache and vomiting. Fundoscopy shows bilateral disc swelling. Blood pressure is 128/78 mmHg.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "Urgent brain imaging with venography", why: "Correct. A mass or venous sinus thrombosis must be excluded before anything else." },
        { text: "Immediate lumbar puncture", why: "Removing CSF below a mass risks herniation; imaging comes first.", errorType: "sequencing" },
        { text: "Routine optician review in a month", why: "Papilloedema needs same-day assessment.", errorType: "application" },
        { text: "Erythrocyte sedimentation rate alone", why: "Tests for giant cell arteritis, which is not the picture in a 34-year-old with bilateral swelling.", errorType: "discrimination" },
        { text: "Intraocular pressure measurement", why: "Tests for glaucoma, which cups the disc and does not swell it.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Papilloedema is raised intracranial pressure until proven otherwise; imaging defines the cause and whether lumbar puncture is safe.",
      rule: "Image, then puncture.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 26-year-old woman with obesity has papilloedema. MRI with venography is normal, CSF contents are normal and the opening pressure is raised. Her visual fields show enlarged blind spots only.",
      lead: "Which treatment modifies the course of her condition?",
      options: [
        { text: "Supported weight loss", why: "Correct. Weight loss lowers intracranial pressure and can put the condition into remission; acetazolamide is commonly added." },
        { text: "Regular codeine for headache", why: "Does not lower pressure and risks medication overuse headache.", errorType: "application" },
        { text: "Immediate CSF shunt", why: "Reserved for rapidly threatened vision, which she does not have.", errorType: "sequencing" },
        { text: "Long-term oral corticosteroids", why: "Cause weight gain, and withdrawal can raise pressure.", errorType: "knowledge" },
        { text: "Repeated lumbar punctures every week", why: "CSF re-forms within hours; this is only a short bridge.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In idiopathic intracranial hypertension without threatened vision, weight loss is the central treatment, with acetazolamide and close monitoring of fields.",
      rule: "IIH: lose weight, watch the fields.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 24-year-old woman has two days of pain behind the left eye on eye movement and blurred vision in that eye. Left acuity is 6/36 with reduced colour vision and a left relative afferent pupillary defect. The left disc is mildly swollen; the right is normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Optic neuritis", why: "Correct. Unilateral, painful on movement, with early loss of acuity and colour vision and an afferent defect." },
        { text: "Papilloedema from raised intracranial pressure", why: "Is bilateral and spares acuity and colour vision until late.", errorType: "discrimination" },
        { text: "Acute angle-closure glaucoma", why: "Causes a red, painful eye with a fixed mid-dilated pupil and hazy cornea.", errorType: "discrimination" },
        { text: "Central retinal artery occlusion", why: "Is painless and sudden with a pale retina and cherry-red spot.", errorType: "knowledge" },
        { text: "Optic disc drusen", why: "An incidental lumpy disc without acute pain or an afferent defect.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Early loss of central and colour vision with a unilateral swollen disc is an optic neuropathy, not papilloedema.",
      rule: "Bilateral with good vision: pressure. Unilateral with poor vision: the nerve itself.",
    },
  },
  levels: {
    "Mass, IIH, venous sinus thrombosis, hydrocephalus": { beginner: "Something raises the pressure in the skull" },
    "Raised intracranial pressure": { beginner: "High pressure inside the skull" },
    "Pressure transmitted along the optic nerve sheath": { beginner: "The pressure travels down the sleeve of the eye nerve" },
    "Axoplasmic flow stalls at the disc": { beginner: "Transport inside the nerve fibres gets stuck" },
    "Bilateral swollen optic discs": { beginner: "Both nerve heads look swollen" },
    "Headache worse lying, waking and straining": { beginner: "Headache worse lying down or coughing" },
    "Transient visual obscurations": { beginner: "Vision greys out for a few seconds" },
    "Enlarged blind spot; high opening pressure": { beginner: "Tests show a bigger blind spot and high fluid pressure" },
    "Optic atrophy and permanent visual loss": { beginner: "Nerve fibres die and sight is lost" },
  },
  enquiry: {
    opening: "In idiopathic intracranial hypertension the pressure is high, the scan is normal and nobody can point to where the extra pressure comes from.",
    questions: [
      {
        question: "Why does intracranial pressure rise in idiopathic intracranial hypertension when there is no mass and no blocked ventricle?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. The condition is strongly linked to weight gain in young women, and losing weight lowers the pressure, but how weight raises the pressure is still being worked out.",
          student: "Proposed mechanisms include reduced CSF absorption, raised cerebral venous pressure and hormonal effects of adipose tissue. Narrowing of the transverse venous sinuses is common on venography, but it may be a result of the pressure as well as a contributor.",
          advanced: "Sinus narrowing can reverse after CSF removal, which suggests a feedback loop: pressure collapses the sinuses, venous pressure rises, absorption falls and pressure rises further. Whether the loop starts with CSF dynamics, venous anatomy or a metabolic signal is not settled, and the answer may differ between patients.",
        },
        discriminate: "Measuring whether venous sinus narrowing and the pressure gradient across it persist after CSF pressure has been lowered would separate a fixed venous cause from a secondary collapse.",
        limits: "Most mechanistic studies are small and observational, and intracranial pressure is rarely measured continuously.",
        claims: ["EYE-PAP-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-PAP-010", text: "Anatomy of the optic nerve sheath and lamina cribrosa; Monro-Kellie doctrine; axoplasmic stasis as the mechanism of disc swelling; fundal signs of papilloedema; symptoms of raised intracranial pressure including transient visual obscurations, pulsatile tinnitus and sixth nerve palsy; field changes and progression to optic atrophy; causes of raised intracranial pressure and associations of idiopathic intracranial hypertension; differential diagnosis of a swollen disc; proposed mechanisms of idiopathic intracranial hypertension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-PAP-001", text: "NICE CG150: evaluate, and consider investigation or referral for, headache with any red flag: worsening headache with fever; sudden onset reaching maximum within 5 minutes; new neurological deficit, cognitive dysfunction or personality change; impaired consciousness; head trauma within about 3 months; headache triggered by cough, Valsalva, sneeze or exercise; orthostatic headache; features of giant cell arteritis or acute angle-closure glaucoma; or a substantial change in headache character. Also consider investigation or referral for new headache with compromised immunity, malignancy (under 20, or a cancer that spreads to the brain) or unexplained vomiting.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.2", review: "unreviewed" },
    { id: "EYE-PAP-020", text: "Same-day referral for suspected papilloedema; blood pressure measurement; urgent neuroimaging with venography before lumbar puncture; opening pressure above 25 cmH2O in adults supporting idiopathic intracranial hypertension when imaging and CSF are normal; perimetry and OCT for monitoring; treatment of the underlying cause; weight loss and acetazolamide for idiopathic intracranial hypertension; CSF diversion or optic nerve sheath fenestration for threatened vision. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
