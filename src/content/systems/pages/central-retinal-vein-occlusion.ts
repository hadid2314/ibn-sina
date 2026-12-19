import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Central retinal vein occlusion. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management not yet checked against NICE or other UK guidance.
 */
export const centralRetinalVeinOcclusion: TopicPage = {
  slug: "central-retinal-vein-occlusion",
  vignette: {
    text:
      "A 68-year-old woman with long-standing high blood pressure and type 2 diabetes woke this morning to find the vision in her left eye blurred, as if looking through frosted glass. There is no pain and the eye is white. She can read only the top letters of the chart with that eye. Through the ophthalmoscope the retina is covered in streaky red haemorrhages in every direction, the veins are swollen and twisted, and the edge of the optic disc is blurred. The other eye is normal.",
    question: "Why is the whole retina covered in haemorrhages, and why did she notice it on waking?",
    reveal:
      "Central retinal vein occlusion. A clot has blocked the single vein that drains the retina, so blood backs up, pressure in the veins and capillaries rises, and blood and fluid leak into all four quadrants. It is often noticed on waking. She needs urgent ophthalmology assessment, a search for vascular risk factors, treatment of macular oedema with injections into the eye, and watching for new vessel growth that can cause a painful glaucoma.",
  },
  summary: {
    beginner:
      "The retina is the light-sensing layer at the back of the eye. One vein carries all its blood away. If a clot blocks that vein, blood backs up and leaks into the retina, and sight in that eye becomes blurred without any pain. Eye specialists treat the swelling with injections and check for other health problems such as high blood pressure.",
    student:
      "Central retinal vein occlusion (CRVO) is thrombosis of the central retinal vein, usually at the lamina cribrosa. It causes sudden painless unilateral blurring or loss of vision with flame haemorrhages in all four quadrants, dilated tortuous veins, cotton wool spots and disc swelling. Risk factors: age, hypertension, diabetes, hyperlipidaemia, smoking, glaucoma and hyperviscosity. Vision is lost through macular oedema and, in the ischaemic type, capillary non-perfusion, which also drives neovascular glaucoma. Refer urgently to ophthalmology; treat macular oedema with intravitreal anti-vascular endothelial growth factor (anti-VEGF) or a steroid implant, new vessels with panretinal laser, and the vascular risk factors.",
    advanced:
      "The ischaemic and non-ischaemic labels describe a spectrum of capillary non-perfusion rather than two diseases, and a non-ischaemic occlusion can convert in the following months. A relative afferent pupillary defect and very poor acuity predict ischaemia better than the look of the fundus. Treatments address the consequences (VEGF-driven oedema and neovascularisation); nothing reliably reopens the vein.",
  },
  normal: {
    beginner: "Blood enters the retina through one artery and leaves through one vein. Both pass through the optic nerve at the back of the eye.",
    student:
      "The central retinal artery and vein share a sheath within the optic nerve and pass through the rigid lamina cribrosa. Four branch veins drain the inner retina into the central vein. The blood-retinal barrier keeps the retina dry.",
    advanced: "At the lamina cribrosa the vein is narrow and shares an adventitial sheath with the artery, so arterial stiffening can compress it and disturb flow.",
  },
  keyPoints: [
    "Sudden painless blurring or loss of vision in one eye, often noticed on waking.",
    "Flame haemorrhages in all four quadrants with dilated tortuous veins: the 'stormy sunset' fundus.",
    "Hypertension, diabetes and glaucoma are the main associations: measure blood pressure, glucose and eye pressure.",
    "Macular oedema is the usual cause of visual loss and is treated with intravitreal injections.",
    "Ischaemic occlusion risks new iris vessels and neovascular glaucoma, classically within about three months.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, hypertension, diabetes, glaucoma, thick blood",
      why: {
        beginner: "Stiff arteries, raised eye pressure and thick or sticky blood all make a clot in the vein more likely.",
        student: "Virchow's triad applied to the eye: arteriosclerosis compressing the vein, raised intraocular pressure slowing flow, and hyperviscosity or thrombophilia (myeloma, polycythaemia), which matter most in younger patients.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "thrombus",
      kind: "process",
      label: "Thrombus blocks the central retinal vein",
      from: [{ id: "risk", verb: "promote", type: "causes" }],
      why: {
        beginner: "A clot forms in the one vein that drains the retina, where it squeezes through a tight gap in the optic nerve.",
        student: "Thrombosis occurs at or just behind the lamina cribrosa, where the vein is narrow and bound to the artery.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Venous and capillary pressure rises",
      from: [{ id: "thrombus", verb: "dams back blood, so", type: "causes" }],
      predict: "The only drain of the retina is blocked but the artery keeps pumping. What will you see in the veins and around them?",
      why: {
        beginner: "Blood keeps arriving but cannot leave, so the veins swell and the small vessels are put under strain.",
        student: "Raised hydrostatic pressure distends the veins and breaks down the inner blood-retinal barrier; flow through the capillary bed slows.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "fundus",
      kind: "sign",
      label: "Haemorrhages in all four quadrants, tortuous veins, swollen disc",
      from: [{ id: "pressure", verb: "bursts capillaries, giving", type: "causes" }],
      why: {
        beginner: "Blood leaks out all over the retina and the veins look fat and twisted.",
        student: "Flame haemorrhages follow the nerve fibre layer; dot and blot haemorrhages lie deeper. All four quadrants are involved because the block is central; a branch occlusion affects one sector.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Macular oedema",
      from: [{ id: "pressure", verb: "leaks fluid, causing", type: "causes" }],
      why: {
        beginner: "Fluid collects in the centre of the retina, the part used for reading and faces.",
        student: "Barrier breakdown and VEGF released by hypoxic retina cause fluid to accumulate at the macula. It is the commonest cause of visual loss and the main treatable target.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "loss",
      kind: "symptom",
      label: "Sudden painless blurred vision in one eye",
      from: [{ id: "oedema", verb: "blurs central vision, felt as", type: "causes" }],
      why: {
        beginner: "The swollen centre of the retina cannot give a sharp picture. Nothing hurts because the retina has no pain nerves.",
        student: "Onset is over hours, often noticed on waking. Severity ranges from mild blur to counting fingers, depending on oedema and ischaemia.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Capillary non-perfusion (ischaemic type)",
      from: [{ id: "pressure", verb: "when severe stops capillary flow, causing", type: "causes" }],
      why: {
        beginner: "In a severe blockage parts of the retina get no fresh blood and are starved of oxygen.",
        student: "Marked by very poor acuity, a relative afferent pupillary defect and many cotton wool spots. Hypoxic retina releases large amounts of VEGF.",
      },
      claims: ["EYE-CRVO-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "OCT shows macular fluid; angiography shows non-perfusion",
      from: [
        { id: "oedema", verb: "is measured by", type: "reveals" },
        { id: "ischaemia", verb: "is mapped by", type: "reveals" },
      ],
      why: {
        beginner: "A scan of the retina shows the swelling, and a dye test shows which areas have lost their blood flow.",
        student: "Optical coherence tomography (OCT) quantifies macular thickness and guides injections. Fluorescein angiography shows delayed venous filling and the extent of capillary drop-out.",
      },
      claims: ["EYE-CRVO-020"],
    },
    {
      id: "nvg",
      kind: "complication",
      label: "Iris new vessels and neovascular glaucoma",
      from: [{ id: "ischaemia", verb: "releases VEGF, which drives", type: "risk" }],
      why: {
        beginner: "The starved retina sends out a signal to grow new vessels. They grow on the iris, block the eye's drain and cause a painful rise in pressure.",
        student: "VEGF diffuses forward; new vessels on the iris (rubeosis) and in the drainage angle obstruct aqueous outflow. Classically appears within about three months of an ischaemic occlusion, giving a painful, red, blind eye.",
      },
      claims: ["EYE-CRVO-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Older age", "Hypertension", "Diabetes", "Hyperlipidaemia", "Smoking", "Glaucoma or raised eye pressure", "Hyperviscosity and thrombophilia"] },
    { label: "Fundus", items: ["Flame haemorrhages in four quadrants", "Dilated tortuous veins", "Cotton wool spots", "Disc swelling", "Macular oedema"] },
    { label: "Types", items: ["Non-ischaemic (commoner, milder)", "Ischaemic (poor acuity, afferent pupillary defect)", "Branch vein occlusion (one sector)"] },
    { label: "Complications", items: ["Persistent macular oedema", "Iris and retinal new vessels", "Neovascular glaucoma", "Vitreous haemorrhage"] },
    { label: "Treatment", items: ["Intravitreal anti-VEGF", "Intravitreal steroid implant", "Panretinal laser", "Vascular risk control"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden painless blurring or loss of vision in one eye, often noticed on waking", node: "loss", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Distortion or a central blur when reading", node: "oedema" },
      { text: "Weeks later: a painful red eye with worse vision, suggesting neovascular glaucoma", node: "nvg", presents: ["eye-pain-discomfort", "red-eye"] },
    ],
    signs: [
      { text: "Reduced visual acuity; white, comfortable eye at presentation", node: "loss" },
      { text: "Widespread flame and blot haemorrhages, dilated tortuous veins, cotton wool spots and disc swelling", node: "fundus" },
      { text: "Relative afferent pupillary defect in an ischaemic occlusion", node: "ischaemia" },
      { text: "Raised blood pressure", node: "risk", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Raised glucose or HbA1c, raised lipids", node: "risk" },
      { text: "Abnormal full blood count, raised ESR or plasma viscosity when the blood is thick", node: "risk" },
      { text: "OCT: thickened, fluid-filled macula", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity, pupil reactions (swinging torch test) and dilated fundoscopy of both eyes",
        shows: {
          beginner: "How much sight is affected, and the typical picture of a retina covered in haemorrhages.",
          student: "The diagnosis is clinical. Poor acuity with a relative afferent pupillary defect suggests an ischaemic occlusion. Check the other eye for glaucomatous cupping.",
        },
        node: "fundus",
        claims: ["EYE-CRVO-020"],
      },
      {
        test: "Blood pressure, glucose or HbA1c, lipids, full blood count, ESR or plasma viscosity, and intraocular pressure",
        shows: "The treatable associations: hypertension, diabetes, hyperlipidaemia, hyperviscosity and glaucoma.",
        node: "risk",
        claims: ["EYE-CRVO-020"],
      },
    ],
    confirmatory: [
      { test: "Optical coherence tomography of the macula", shows: "Presence and amount of macular oedema; used to decide on and monitor injections.", node: "imaging", claims: ["EYE-CRVO-020"] },
    ],
    definitive: [
      { test: "Fluorescein angiography", shows: "Extent of capillary non-perfusion, which separates ischaemic from non-ischaemic occlusion when the clinical picture is unclear.", node: "imaging", claims: ["EYE-CRVO-020"] },
      { test: "In younger patients or those without vascular risk factors: thrombophilia, myeloma and inflammatory screens as guided by a specialist", shows: "Less common causes of venous thrombosis.", node: "risk", claims: ["EYE-CRVO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent referral to ophthalmology for any sudden loss of vision; no emergency treatment reopens the vein", claims: ["EYE-CRVO-020"] },
      { action: "If there is headache, jaw pain or scalp tenderness in an older patient, consider giant cell arteritis and check inflammatory markers urgently", claims: ["EYE-CRVO-020"] },
    ],
    firstLine: [
      { action: "Macular oedema with reduced vision: intravitreal anti-VEGF injections, or an intravitreal dexamethasone implant, repeated according to response", claims: ["EYE-CRVO-020"] },
      { action: "Identify and treat hypertension, diabetes, hyperlipidaemia and smoking; treat raised intraocular pressure in either eye", claims: ["EYE-CRVO-020"] },
    ],
    definitive: [
      { action: "Regular review in the first months, with examination of the iris and drainage angle, to detect new vessels early", claims: ["EYE-CRVO-020"] },
      { action: "Panretinal photocoagulation when iris or retinal new vessels appear", claims: ["EYE-CRVO-020"] },
    ],
    escalation: [
      { action: "Neovascular glaucoma: pressure-lowering drops, anti-VEGF, laser, and surgery or cyclodiode laser for an uncontrolled painful eye", claims: ["EYE-CRVO-020"] },
      { action: "Low vision support and advice about driving when sight does not recover", claims: ["EYE-CRVO-020"] },
    ],
  },
  reasoning: [
    { answer: "One artery supplies and one vein drains the inner retina, both passing through a tight opening in the optic nerve." },
    { answer: "A thrombus blocks the central retinal vein where it is narrowest." },
    { answer: "Back pressure causes haemorrhage and macular oedema; severe cases lose capillary flow and release VEGF." },
    { answer: "Sudden painless blurring in one eye with haemorrhages in all four quadrants and swollen, twisted veins." },
    { answer: "Central retinal artery occlusion (pale retina, cherry-red spot), branch vein occlusion, diabetic retinopathy, vitreous haemorrhage, retinal detachment, ischaemic optic neuropathy." },
    { answer: "Very poor acuity with an afferent pupillary defect means ischaemia; a painful red eye weeks later means neovascular glaucoma." },
    { answer: "Treat the consequences (oedema with injections, new vessels with laser) and the causes (blood pressure, diabetes, lipids, eye pressure)." },
    { answer: "A young patient or no vascular risk factors prompts a search for thick blood, thrombophilia or inflammation." },
  ],
  twist: {
    change: "The same woman has the same sudden painless loss of vision, but the retina is pale and milky with thread-like arteries and a red spot at the centre of the macula.",
    consequence: "This is central retinal artery occlusion, not vein occlusion: an eye stroke that needs emergency assessment, exclusion of giant cell arteritis and stroke-type secondary prevention.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an ischaemic central retinal vein occlusion can lead to a painful blind eye a few months later.",
      prompt: "Follow the signal from the hypoxic retina to the front of the eye.",
      keyPoints: ["Venous block stops capillary flow", "Hypoxic retina releases VEGF", "New vessels grow on the iris and in the angle", "Aqueous outflow is blocked and pressure rises"],
      model: "Severe venous obstruction halts capillary perfusion. The hypoxic retina releases VEGF, which diffuses to the front of the eye and drives new vessels on the iris and in the drainage angle. These obstruct aqueous outflow, intraocular pressure rises and the eye becomes painful and red: neovascular glaucoma.",
      rule: "Ischaemic retina makes VEGF; VEGF makes new vessels.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man with hypertension wakes with painless blurring of the right eye. Fundoscopy shows haemorrhages in every quadrant, dilated tortuous veins and a swollen disc.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Sudden and painless", "One eye", "Haemorrhages in all four quadrants", "Dilated tortuous veins"],
      model: "Central retinal vein occlusion. Haemorrhages throughout the retina with engorged veins mean the central vein is blocked.",
      answerLabel: "Central retinal vein occlusion",
      rule: "Blood everywhere, veins engorged: vein occlusion.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 66-year-old has sudden painless loss of vision in one eye.",
      lead: "Which fundus finding points to vein occlusion rather than artery occlusion?",
      options: [
        { text: "Widespread flame haemorrhages with dilated tortuous veins", why: "Correct. Back pressure from a blocked vein causes haemorrhage and venous engorgement." },
        { text: "Pale retina with a cherry-red spot", why: "This is infarcted inner retina in artery occlusion.", errorType: "discrimination" },
        { text: "Thread-like arteries with segmented blood columns", why: "A sign of arrested arterial flow.", errorType: "discrimination" },
        { text: "A grey, billowing sheet of retina", why: "This describes retinal detachment.", errorType: "reading" },
        { text: "A deeply cupped pale disc", why: "This is chronic glaucoma, a risk factor but not the acute picture.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Artery occlusion gives a pale retina with little blood; vein occlusion gives a retina full of blood.",
      rule: "Pale and empty: artery. Red and full: vein.",
    },
    q4: {
      kind: "management",
      stem: "Six weeks after a central retinal vein occlusion, a woman's acuity is still reduced. OCT shows marked macular oedema. There are no new vessels.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Intravitreal anti-VEGF injections", why: "Correct. This is the standard treatment for macular oedema reducing vision after vein occlusion." },
        { text: "Panretinal photocoagulation", why: "Used for new vessels, not for macular oedema alone.", errorType: "application" },
        { text: "Intravenous thrombolysis", why: "Not a treatment for retinal vein occlusion.", errorType: "knowledge" },
        { text: "Oral anticoagulation", why: "Does not treat the oedema and may worsen haemorrhage; not standard treatment.", errorType: "mechanism" },
        { text: "Observation for a year before any treatment", why: "Prolonged oedema damages the macula; treatment should not be delayed that long.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Macular oedema is VEGF-driven and responds to intravitreal anti-VEGF or a steroid implant; laser is reserved for neovascularisation.",
      rule: "Oedema: inject. New vessels: laser.",
    },
    q5: {
      kind: "investigation",
      stem: "A 72-year-old is diagnosed with central retinal vein occlusion in the eye clinic and returns to the GP.",
      lead: "Which set of checks best addresses the common underlying causes?",
      options: [
        { text: "Blood pressure, glucose or HbA1c, lipids and full blood count", why: "Correct. Hypertension, diabetes, hyperlipidaemia and thick blood are the common associations." },
        { text: "Carotid duplex and echocardiogram", why: "These look for emboli in artery occlusion, not venous thrombosis.", errorType: "discrimination" },
        { text: "CT pulmonary angiogram", why: "Retinal vein occlusion does not embolise to the lungs.", errorType: "mechanism" },
        { text: "Lumbar puncture", why: "Not relevant to a unilateral vein occlusion.", errorType: "application" },
        { text: "No tests: it is an isolated eye problem", why: "It is a marker of vascular disease and the other eye is at risk.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Retinal vein occlusion signals vascular risk. Treating the risk factors protects the other eye and the patient.",
      rule: "Vein occlusion: check pressure, sugar, lipids and blood count.",
    },
  },
  levels: {
    "Age, hypertension, diabetes, glaucoma, thick blood": { beginner: "Age, blood pressure, diabetes, eye pressure, thick blood" },
    "Thrombus blocks the central retinal vein": { beginner: "A clot blocks the retina's only vein" },
    "Venous and capillary pressure rises": { beginner: "Blood backs up and pressure builds" },
    "Haemorrhages in all four quadrants, tortuous veins, swollen disc": { beginner: "Bleeding all over the retina, fat twisted veins" },
    "Macular oedema": { beginner: "Fluid swells the centre of the retina" },
    "Sudden painless blurred vision in one eye": { beginner: "Sudden blur in one eye, no pain" },
    "Capillary non-perfusion (ischaemic type)": { beginner: "Parts of the retina lose their blood flow" },
    "OCT shows macular fluid; angiography shows non-perfusion": { beginner: "Scans show the swelling and the starved areas" },
    "Iris new vessels and neovascular glaucoma": { beginner: "New vessels block the eye's drain: painful pressure" },
  },
  enquiry: {
    opening: "The vein is blocked, yet no treatment in routine use unblocks it. Every effective treatment works downstream of the clot.",
    questions: [
      {
        question: "Why do we treat the leak and the new vessels rather than the clot itself?",
        status: "established",
        answer: {
          beginner: "Nobody has found a safe way to clear the clot. What can be done is to dry out the swelling and stop harmful new vessels, and that protects sight.",
          student: "Attempts to reopen the vein or bypass it have not become standard practice. Blocking VEGF or using an intravitreal steroid reduces macular oedema and improves acuity, and laser to the ischaemic retina removes the stimulus for new vessels.",
          advanced: "Why anticoagulation and thrombolysis have not proved useful is less settled: the thrombus sits in a confined space within the nerve, haemorrhage is a real risk, and collateral channels at the disc often restore drainage over time while the oedema persists. How far early VEGF blockade changes conversion to ischaemia remains uncertain.",
        },
        discriminate: "If visual loss were due mainly to continued obstruction, vision should track venous flow; in practice it tracks macular thickness on OCT and the area of non-perfusion.",
        limits: "Injections often need repeating for years, and vision in a severely ischaemic macula may not recover whatever is done.",
        claims: ["EYE-CRVO-010", "EYE-CRVO-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-CRVO-010", text: "Retinal venous anatomy at the lamina cribrosa; risk factors for retinal vein occlusion; raised venous pressure, haemorrhage and blood-retinal barrier breakdown; macular oedema as the main cause of visual loss; ischaemic and non-ischaemic types and the relative afferent pupillary defect; VEGF-driven iris neovascularisation and neovascular glaucoma within about three months; distinction from artery occlusion and branch vein occlusion. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-CRVO-020", text: "Clinical diagnosis with acuity, pupil testing and dilated fundoscopy; blood pressure, glucose, lipids, full blood count, ESR or viscosity and intraocular pressure; OCT and fluorescein angiography; further screening in younger patients; urgent ophthalmology referral; consideration of giant cell arteritis; intravitreal anti-VEGF or dexamethasone implant for macular oedema; surveillance for and panretinal photocoagulation of new vessels; management of neovascular glaucoma; vascular risk factor treatment; low vision and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
