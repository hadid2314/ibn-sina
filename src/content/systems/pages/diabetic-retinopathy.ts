import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetic retinopathy and maculopathy. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const diabeticRetinopathy: TopicPage = {
  slug: "diabetic-retinopathy",
  vignette: {
    text:
      "A 44-year-old man has had type 1 diabetes since he was 11. He missed his last two eye screening appointments because his vision seemed fine. This morning he noticed a shower of dark floaters in his left eye, followed by a red haze, and within an hour he could only see hand movements with that eye. There is no pain and the eye is white. The red reflex on the left is dull and the fundus cannot be seen. In the right eye there are fine new vessels on the optic disc and scattered blot haemorrhages. HbA1c is 84 mmol/mol.",
    question: "Why would a retina that is short of blood grow new blood vessels, and why are those vessels the danger?",
    reveal:
      "Proliferative diabetic retinopathy with a vitreous haemorrhage. Years of high glucose close off retinal capillaries; the starved retina releases growth factors that drive new vessels to sprout from the disc and retina. These vessels are fragile, grow forward into the vitreous and bleed, and the scar tissue that accompanies them can pull the retina off. He needs urgent ophthalmology assessment: pan-retinal laser to the right eye, and for the left either observation for clearing or vitrectomy. Nothing was felt beforehand, which is why screening exists.",
  },
  summary: {
    beginner:
      "The retina is the light-sensitive layer at the back of the eye. Many years of high blood sugar damage its tiny blood vessels. At first they bulge and leak, which usually causes no symptoms. Later, parts of the retina are starved of blood and grow fragile new vessels that can bleed and cause sudden loss of sight. Regular eye screening photographs find the damage early, when laser or injections can save vision.",
    student:
      "Diabetic retinopathy is a microvascular complication of diabetes and a leading cause of sight loss in working-age adults. Non-proliferative (background and pre-proliferative) disease shows microaneurysms, dot and blot haemorrhages, hard exudates, cotton wool spots, venous beading and intraretinal microvascular abnormalities (IRMA). Proliferative disease is new vessel formation at the disc or elsewhere, driven by vascular endothelial growth factor (VEGF), with vitreous haemorrhage, tractional retinal detachment and neovascular glaucoma. Maculopathy, leakage or ischaemia at the macula, can occur at any stage and is the commonest cause of visual loss in type 2 diabetes. It is asymptomatic until advanced, hence systematic screening by digital retinal photography from age 12. Treatment: control of glucose, blood pressure and lipids; pan-retinal photocoagulation for proliferative disease; intravitreal anti-VEGF for centre-involving macular oedema; vitrectomy for non-clearing haemorrhage or traction.",
    advanced:
      "Risk rises with duration of diabetes, glycaemic exposure, blood pressure, nephropathy and pregnancy. Rapid improvement in glycaemia, for example on starting insulin, a pump or a potent GLP-1 receptor agonist, or in pregnancy, can transiently worsen existing retinopathy, so eyes are checked beforehand. Optical coherence tomography (OCT) has replaced clinical examination for quantifying macular oedema. Pan-retinal laser works by destroying ischaemic peripheral retina and so lowering VEGF output, at some cost to peripheral and night vision.",
  },
  normal: {
    beginner:
      "The retina turns light into nerve signals. It needs a great deal of oxygen, supplied by a fine web of blood vessels whose walls are normally watertight. The macula, at the centre, gives sharp detailed vision.",
    student:
      "Inner retinal capillaries have tight endothelial junctions and supporting pericytes, forming the inner blood-retinal barrier. The fovea is avascular and relies on the choroid. Retinal blood flow is autoregulated.",
    advanced: "The retina has one of the highest oxygen demands of any tissue and no collateral supply to its inner layers, so capillary closure quickly produces hypoxia and VEGF release.",
  },
  keyPoints: [
    "Retinopathy is silent until late: attend screening even when vision is normal.",
    "Background: microaneurysms, dot and blot haemorrhages, hard exudates.",
    "Pre-proliferative: cotton wool spots, venous beading, IRMA, signs of ischaemia.",
    "Proliferative: new vessels at the disc or elsewhere. Urgent ophthalmology referral.",
    "Maculopathy can threaten central vision at any stage; treated with intravitreal anti-VEGF.",
    "Sudden floaters or visual loss in diabetes: vitreous haemorrhage or retinal detachment until proven otherwise.",
  ],
  mechanism: [
    {
      id: "glucose",
      kind: "trigger",
      label: "Long-standing hyperglycaemia, with hypertension",
      why: {
        beginner: "Many years of high sugar, worsened by high blood pressure.",
        student: "Risk increases with duration and degree of hyperglycaemia, hypertension, dyslipidaemia, nephropathy, smoking and pregnancy.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "capillary",
      kind: "process",
      label: "Pericyte loss and capillary wall damage",
      from: [{ id: "glucose", verb: "damages retinal capillaries, causing", type: "causes" }],
      why: {
        beginner: "The cells that support the tiny vessels die, so the vessel walls weaken and their lining thickens.",
        student: "Pericyte loss, basement membrane thickening and endothelial dysfunction weaken the wall and break down the blood-retinal barrier.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "leak",
      kind: "sign",
      label: "Microaneurysms, dot and blot haemorrhages, hard exudates",
      from: [{ id: "capillary", verb: "bulges and leaks, seen as", type: "causes" }],
      why: {
        beginner: "Weak spots balloon out as tiny red dots, and blood and fatty fluid seep into the retina.",
        student: "Microaneurysms are the earliest visible sign. Blot haemorrhages lie in the deeper retinal layers; hard exudates are lipid left behind when leaked fluid is reabsorbed.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "macula",
      kind: "symptom",
      label: "Macular oedema: blurred central vision",
      from: [{ id: "leak", verb: "at the macula causes", type: "causes" }],
      why: "Fluid thickens the macula and distorts the photoreceptors, causing gradual blurring and difficulty reading. Exudates in rings (circinates) near the fovea are a warning sign.",
      claims: ["EN-DR-010"],
    },
    {
      id: "occlusion",
      kind: "process",
      label: "Capillary closure and retinal ischaemia",
      from: [{ id: "capillary", verb: "progresses to", type: "causes" }],
      why: {
        beginner: "Damaged vessels block off and patches of retina are starved of oxygen.",
        student: "Seen as cotton wool spots (nerve fibre layer infarcts), venous beading and loops, IRMA and multiple deep blot haemorrhages: pre-proliferative retinopathy.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "vegf",
      kind: "process",
      label: "VEGF release and new vessel growth",
      from: [{ id: "occlusion", verb: "makes the hypoxic retina release growth factors, driving", type: "compensates" }],
      predict: "A tissue starved of oxygen signals for new blood vessels. In the eye, where can those vessels grow, and how sturdy will they be?",
      why: {
        beginner: "The starved retina calls for new vessels. They grow, but they are fragile and grow in the wrong place, on the surface of the retina and into the jelly of the eye.",
        student: "New vessels at the disc or elsewhere lack normal wall structure, grow along the posterior vitreous face with fibrous tissue and bleed easily. VEGF also increases permeability, worsening macular oedema.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "photo",
      kind: "lab",
      label: "Retinal photography and OCT findings",
      from: [
        { id: "leak", verb: "is detected by", type: "reveals" },
        { id: "vegf", verb: "is detected by", type: "reveals" },
      ],
      why: "Digital photographs through dilated pupils are graded for retinopathy and maculopathy; OCT gives a cross-section of the macula and measures its thickness.",
      claims: ["EN-DR-010"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Vitreous haemorrhage and tractional retinal detachment",
      from: [{ id: "vegf", verb: "leads to bleeding and scarring, causing", type: "causes" }],
      why: {
        beginner: "The fragile vessels bleed into the eye, causing floaters or sudden loss of sight, and scar tissue can pull the retina off.",
        student: "Sudden painless floaters or visual loss from haemorrhage; contraction of fibrovascular membranes detaches the retina.",
      },
      claims: ["EN-DR-010"],
    },
    {
      id: "rubeosis",
      kind: "complication",
      label: "Iris new vessels and neovascular glaucoma",
      from: [{ id: "vegf", verb: "reaching the front of the eye causes", type: "risk" }],
      why: "New vessels on the iris (rubeosis) block the drainage angle, causing a painful, blind eye with very high pressure.",
      claims: ["EN-DR-010"],
    },
  ],
  mindMap: [
    { label: "Background", items: ["Microaneurysms", "Dot and blot haemorrhages", "Hard exudates"] },
    { label: "Pre-proliferative", items: ["Cotton wool spots", "Venous beading", "IRMA", "Multiple deep haemorrhages"] },
    { label: "Proliferative", items: ["New vessels at the disc", "New vessels elsewhere", "Vitreous haemorrhage", "Tractional detachment", "Rubeosis iridis"] },
    { label: "Maculopathy", items: ["Macular oedema", "Exudates near the fovea", "Ischaemic maculopathy"] },
    { label: "Risk factors", items: ["Duration of diabetes", "Poor glycaemic control", "Hypertension", "Nephropathy", "Pregnancy", "Rapid glucose improvement"] },
    { label: "Treatment", items: ["Risk factor control", "Pan-retinal laser", "Intravitreal anti-VEGF", "Macular laser", "Vitrectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "None: detected at screening", node: "leak", claims: ["EN-DR-010"] },
      { text: "Gradual blurring of central vision, difficulty reading", node: "macula", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Sudden floaters, cobwebs or a red haze", node: "bleed", presents: ["flashes-and-floaters-in-visual-fields"] },
      { text: "Sudden painless loss of vision in one eye", node: "bleed", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Painful red eye with poor vision in advanced disease", node: "rubeosis", presents: ["red-eye", "eye-pain-discomfort"] },
    ],
    signs: [
      { text: "Red dots, blot haemorrhages and yellow waxy exudates on fundoscopy", node: "leak" },
      { text: "Fluffy white cotton wool spots and beaded veins", node: "occlusion" },
      { text: "Fine lacy new vessels on the disc or along the arcades", node: "vegf" },
      { text: "Dull or absent red reflex with a vitreous haemorrhage", node: "bleed", presents: ["loss-of-red-reflex"] },
    ],
    labs: [
      { text: "Raised HbA1c; albuminuria often coexists", node: "glucose" },
      { text: "Macular thickening on OCT", node: "photo" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, and digital retinal photography through dilated pupils in the diabetic eye screening programme",
        shows: {
          beginner: "Photographs of the back of each eye, checked for early damage before sight is affected.",
          student: "Offered to everyone with diabetes aged 12 and over, at intervals set by previous results, and more often in pregnancy. Images are graded for retinopathy and maculopathy and referable disease goes to hospital eye services.",
        },
        node: "photo",
        claims: ["EN-DR-002", "EN-DR-020"],
      },
      { test: "HbA1c, blood pressure, lipids, urine albumin:creatinine ratio", shows: "Modifiable drivers and accompanying microvascular disease.", node: "glucose", claims: ["EN-DR-020"] },
    ],
    confirmatory: [
      { test: "Slit-lamp biomicroscopy by an ophthalmologist", shows: "Confirms the grade, detects new vessels, traction and iris neovascularisation.", node: "vegf", claims: ["EN-DR-020"] },
      { test: "Optical coherence tomography of the macula", shows: "Presence, site and thickness of macular oedema; used to decide on and monitor treatment.", node: "macula", claims: ["EN-DR-020"] },
    ],
    definitive: [
      { test: "Fluorescein angiography in selected cases", shows: "Areas of capillary non-perfusion, leakage and new vessels.", node: "occlusion", claims: ["EN-DR-020"] },
      { test: "Ocular ultrasound when the fundus cannot be seen", shows: "Retinal detachment behind a dense vitreous haemorrhage.", node: "bleed", claims: ["EN-DR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden visual loss, new floaters, or a painful red eye in someone with diabetes: same-day ophthalmology assessment", claims: ["EN-DR-002", "EN-DR-020"] },
      { action: "New vessels or pre-retinal haemorrhage found at screening: urgent referral to hospital eye services", claims: ["EN-DR-002", "EN-DR-020"] },
    ],
    firstLine: [
      { action: "Optimise glucose, blood pressure and lipids, and support stopping smoking, at every stage", detail: "Where HbA1c is to be lowered quickly, arrange a retinal check first if retinopathy is already present.", claims: ["EN-DR-001", "EN-DR-020"] },
      { action: "Background retinopathy without maculopathy: continue screening; no eye treatment is needed", claims: ["EN-DR-020"] },
    ],
    definitive: [
      { action: "Proliferative retinopathy: pan-retinal photocoagulation (laser) offered at diagnosis, started within 4 weeks (at most 6) and completed within 4 weeks; anti-VEGF if it stays active after complete laser, or as a temporary measure (for example vitreous haemorrhage blocking laser)", detail: "Laser reduces the risk of severe visual loss but can reduce peripheral and night vision, which may affect driving.", claims: ["EN-DR-001"] },
      { action: "Macular oedema: macular laser if not centre-involving; centre-involving with good vision, laser or observation; centre-involving with reduced vision and retinal thickness 400 micrometres or more, intravitreal anti-VEGF; under 400, anti-VEGF or laser; steroid as an option to discuss", claims: ["EN-DR-001"] },
    ],
    escalation: [
      { action: "Vitrectomy for vitreous haemorrhage that does not clear or for tractional retinal detachment threatening the macula", claims: ["EN-DR-020"] },
      { action: "Pregnancy: retinal assessment early in pregnancy and again later; closer follow-up if retinopathy is present", claims: ["EN-DR-001", "EN-DR-020"] },
      { action: "Sight impairment: low vision services, certification where eligible, and advice about DVLA visual standards for driving", claims: ["EN-DR-020"] },
    ],
  },
  reasoning: [
    { answer: "Retinal capillaries with tight junctions and pericytes supply the oxygen-hungry inner retina and keep it dry; the macula gives central vision." },
    { answer: "Hyperglycaemia destroys pericytes and damages capillary walls, which first leak and then close." },
    { answer: "Leak causes haemorrhages, exudates and macular oedema; closure causes ischaemia, VEGF release and fragile new vessels that bleed and scar." },
    { answer: "Usually with no symptoms at screening; otherwise gradual central blurring from maculopathy, or sudden floaters and visual loss from haemorrhage." },
    { answer: "Hypertensive retinopathy, retinal vein occlusion, age-related macular degeneration, cataract, and non-diabetic retinal detachment." },
    { answer: "New vessels, vitreous haemorrhage, retinal detachment, rubeosis with a painful eye, and any sudden visual loss need urgent or same-day ophthalmology." },
    { answer: "Slow the disease with glucose and blood pressure control, find it early by screening, and treat sight-threatening disease: laser to reduce the ischaemic drive, anti-VEGF to dry the macula." },
    { answer: "Involvement of the macula or new vessels moves the patient from observation to treatment; pregnancy and rapid glucose lowering call for closer eye review." },
  ],
  twist: {
    change: "A 31-year-old woman with type 1 diabetes and background retinopathy becomes pregnant, and her HbA1c is brought down quickly from 80 to 50 mmol/mol.",
    consequence: "Both pregnancy and a rapid fall in glucose can accelerate retinopathy. Good control remains right for her and the baby, but she needs retinal assessment early in pregnancy and again later, with prompt treatment if sight-threatening disease appears. Routine yearly screening is not enough.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how pan-retinal laser photocoagulation, which deliberately burns the peripheral retina, helps preserve sight in proliferative diabetic retinopathy.",
      prompt: "What is driving the new vessels, and where does it come from?",
      keyPoints: ["Capillary closure makes the peripheral retina ischaemic", "Ischaemic retina releases VEGF", "VEGF drives fragile new vessels", "Laser destroys ischaemic retina and reduces oxygen demand", "Less VEGF, so new vessels regress"],
      model: "New vessels grow because ischaemic retina releases VEGF. Laser burns scattered across the peripheral retina destroy much of that ischaemic tissue and reduce the retina's overall oxygen demand, so VEGF production falls and the new vessels regress. Peripheral retina is sacrificed to protect the macula and prevent haemorrhage and detachment.",
      rule: "Remove the hungry tissue and the signal for new vessels stops.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman with type 2 diabetes has noticed print becoming blurred over several months. Fundoscopy shows a ring of yellow, waxy, well-defined deposits and a few red dots close to the fovea.",
      prompt: "What is the diagnosis, and which investigation and treatment follow?",
      keyPoints: ["Gradual central blurring", "Hard exudates in a ring near the fovea", "Diabetic maculopathy", "OCT to confirm macular oedema", "Intravitreal anti-VEGF if centre-involving"],
      model: "Diabetic maculopathy with macular oedema. Hard exudates in a ring mark a leaking focus at the macula. She needs referral to ophthalmology, OCT to measure the oedema, and intravitreal anti-VEGF treatment if the centre is involved and vision reduced.",
      answerLabel: "Diabetic maculopathy",
      rule: "Type 2 diabetes with gradual central blurring: look at the macula.",
    },
    q3: {
      kind: "discrimination",
      stem: "Retinal photographs from a man with diabetes show fluffy white patches with indistinct edges, beaded veins and many deep blot haemorrhages in all four quadrants. There are no new vessels.",
      lead: "Which stage of retinopathy is this?",
      options: [
        { text: "Pre-proliferative retinopathy", why: "Correct. Cotton wool spots, venous beading and multiple blot haemorrhages indicate ischaemia without new vessels." },
        { text: "Background retinopathy", why: "Background disease has microaneurysms, a few haemorrhages and hard exudates without signs of ischaemia.", errorType: "discrimination" },
        { text: "Proliferative retinopathy", why: "Requires new vessels at the disc or elsewhere.", errorType: "threshold" },
        { text: "Maculopathy", why: "Defined by exudates or oedema at the macula, not by these peripheral ischaemic signs.", errorType: "reading" },
        { text: "Hypertensive retinopathy", why: "Would show arteriolar narrowing, arteriovenous nipping and flame haemorrhages.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The ischaemic signs warn that new vessels are likely to follow. The patient is referred to hospital eye services for close monitoring.",
      rule: "Cotton wool spots and beaded veins: ischaemia, and new vessels next.",
    },
    q4: {
      kind: "management",
      stem: "A 39-year-old man with type 1 diabetes is found at screening to have new vessels on the optic disc of the right eye. Vision is 6/6 and he has no symptoms. The macula is dry on OCT.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Pan-retinal photocoagulation", why: "Correct. Standard treatment for proliferative retinopathy, reducing the risk of haemorrhage and severe visual loss." },
        { text: "Rescreen in 12 months", why: "New vessels at the disc carry a high risk of bleeding; waiting risks sudden loss of sight.", errorType: "application" },
        { text: "Focal macular laser", why: "Targets leaking points at the macula, which is dry here.", errorType: "discrimination" },
        { text: "Vitrectomy", why: "For non-clearing haemorrhage or traction, neither of which is present.", errorType: "sequencing" },
        { text: "Tighten glucose control alone", why: "Important, but will not make established new vessels regress in time.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Normal vision does not mean a safe eye. Proliferative disease is treated promptly because the first symptom may be a vitreous haemorrhage.",
      rule: "New vessels: laser, whatever the acuity.",
    },
    q5: {
      kind: "investigation",
      stem: "A 13-year-old girl has had type 1 diabetes for four years. Her vision is normal and she has no eye symptoms. Her mother asks when her eyes need checking.",
      lead: "What is the best advice?",
      options: [
        { text: "Regular screening by retinal photography, which she is already eligible for", why: "Correct. Screening is offered to everyone with diabetes from the age of 12." },
        { text: "No checks are needed until she is 18", why: "Screening starts at 12; retinopathy can develop in adolescence.", errorType: "threshold" },
        { text: "An eye test only if her vision becomes blurred", why: "Sight-threatening disease is often symptomless until late.", errorType: "mechanism" },
        { text: "A routine optician's sight test is sufficient", why: "A refraction test is not the graded photographic screening programme.", errorType: "knowledge" },
        { text: "Fluorescein angiography every year", why: "An invasive hospital test for selected cases, not a screening tool.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Screening exists because early disease has no symptoms and treatment works best before vision falls.",
      rule: "Diabetes, aged 12 or over: retinal screening.",
    },
  },
  levels: {
    "Long-standing hyperglycaemia, with hypertension": { beginner: "Years of high sugar and blood pressure" },
    "Pericyte loss and capillary wall damage": { beginner: "Tiny eye vessels weaken" },
    "Microaneurysms, dot and blot haemorrhages, hard exudates": { beginner: "Vessels bulge and leak" },
    "Macular oedema: blurred central vision": { beginner: "Swelling at the centre blurs sight" },
    "Capillary closure and retinal ischaemia": { beginner: "Vessels block and the retina is starved" },
    "VEGF release and new vessel growth": { beginner: "Fragile new vessels grow" },
    "Retinal photography and OCT findings": { beginner: "Eye photographs show the damage" },
    "Vitreous haemorrhage and tractional retinal detachment": { beginner: "Bleeding into the eye; the retina can pull off" },
    "Iris new vessels and neovascular glaucoma": { beginner: "A painful, high-pressure eye" },
  },
  enquiry: {
    opening: "Improving blood sugar protects the eyes over years, yet in the first months it can make existing retinopathy worse.",
    questions: [
      {
        question: "Why can a rapid improvement in glucose control temporarily worsen diabetic retinopathy?",
        status: "debated",
        answer: {
          beginner: "It is a recognised effect but the reason is not certain. One idea is that the retina has adapted to high sugar and a sudden drop reduces its fuel or blood flow before it can readjust. Over the longer term, better control still protects the eyes.",
          student: "Early worsening has been observed after intensive insulin therapy, in pregnancy, after bariatric surgery and with potent glucose-lowering drugs, mainly in people with long-standing poor control and established retinopathy. Proposed explanations include reduced retinal blood flow and substrate delivery, osmotic shifts and changes in growth factor signalling.",
          advanced: "The long-term benefit of intensive control outweighed the early deterioration in the landmark type 1 trial that described it. Whether particular drug classes carry a specific retinal risk beyond the speed and size of the HbA1c fall is disputed. Practice is to assess the retina before a planned rapid reduction and treat sight-threatening disease first, not to withhold good control.",
        },
        discriminate: "Does the risk track the rate and size of the HbA1c fall regardless of the agent, or does it differ between agents that produce the same fall?",
        limits: "Most data are from secondary analyses and observational studies, with few people who had advanced retinopathy at baseline.",
        claims: ["EN-DR-010", "EN-DR-020"],
      },
    ],
  },
  sources: [S.ng17, S.ng242, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-DR-010", text: "Retinal capillary structure and the blood-retinal barrier; pericyte loss, leakage and capillary closure in diabetes; features of background, pre-proliferative and proliferative retinopathy and maculopathy; VEGF-driven neovascularisation; vitreous haemorrhage, tractional detachment and neovascular glaucoma; risk factors including pregnancy; early worsening after rapid glycaemic improvement; mechanism of pan-retinal laser. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-DR-001", text: "NICE NG242: discuss how long-term diabetes control protects vision; tell the ophthalmologist before treatment likely to cause a rapid, large fall in HbA1c; manage blood pressure in people with hypertension (but not to prevent retinopathy in those without), and ophthalmologists should consider fenofibrate in type 2 diabetes with non-proliferative retinopathy. Hospital eye services consider review every 6 to 12 months for moderate and every 3 to 6 months for severe non-proliferative retinopathy. Proliferative retinopathy: offer panretinal photocoagulation at diagnosis, starting within 4 weeks (at most 6) and completing within 4 weeks, same day for high-risk features; offer anti-VEGF if disease stays active after complete laser; consider anti-VEGF temporarily for vitreous haemorrhage preventing laser or before cataract surgery. Macular oedema: offer treatment when clinically significant; macular laser for non-centre-involving oedema; laser or observation for centre-involving oedema with good vision; anti-VEGF for centre-involving oedema with visual impairment and central retinal thickness 400 micrometres or more, and anti-VEGF or laser below 400. Retinal assessment in pregnancy follows the diabetes in pregnancy guideline.", source: "nice-ng242", locator: "Recommendations 1.1 to 1.6", review: "unreviewed" },
    { id: "EN-DR-002", text: "NICE NG17 (type 1 diabetes in adults): refer to the local eye screening service at diagnosis and encourage attendance. Arrange emergency ophthalmology review for sudden loss of vision, rubeosis iridis, pre-retinal or vitreous haemorrhage, or retinal detachment, and refer a large sudden unexplained drop in visual acuity in line with UK National Screening Committee criteria.", source: "nice-ng17", locator: "Recommendations 1.14.4 to 1.14.7", review: "unreviewed" },
    { id: "EN-DR-020", text: "Screening from age 12 by digital retinal photography; slit-lamp examination, optical coherence tomography, fluorescein angiography and ultrasound; vitrectomy; low vision support and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
