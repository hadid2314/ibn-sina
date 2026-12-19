import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Age-related macular degeneration. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against UK guidance.
 */
export const macularDegeneration: TopicPage = {
  slug: "macular-degeneration",
  vignette: {
    text:
      "A 78-year-old woman who has smoked for most of her life has found reading harder over the past year, even with new glasses. Over the last week the lines on her crossword grid have begun to look bent in her right eye, and there is a grey smudge in the middle of whatever she looks at. Her side vision is unchanged and the eye is not painful or red.",
    question: "Why have straight lines suddenly begun to bend, and why does that change the urgency?",
    reveal:
      "Age-related macular degeneration (AMD) that has converted from the dry to the wet (neovascular) form. New, fragile vessels growing from the choroid under the macula leak fluid and blood, lifting and distorting the photoreceptor layer. New distortion needs urgent referral to a macular service, because injections that block vascular endothelial growth factor (VEGF) can preserve vision if started promptly.",
  },
  summary: {
    beginner:
      "The macula is the small central patch at the back of the eye used for reading, faces and fine detail. With age it can wear out. In the common dry type, central vision fades slowly over years. In the wet type, leaky new blood vessels grow under the macula and central vision can worsen in days or weeks, often with straight lines looking wavy. Side vision is kept. The wet type is treated with injections into the eye, and it must be caught early.",
    student:
      "Age-related macular degeneration (AMD) is the commonest cause of sight impairment registration in older adults in the UK. Risk factors: age, smoking, family history, cardiovascular risk. Dry (non-neovascular) AMD: drusen and pigment change progressing to geographic atrophy; gradual central loss. Wet (neovascular) AMD: choroidal neovascularisation driven by vascular endothelial growth factor (VEGF); rapid central loss with distortion (metamorphopsia). Features: reduced acuity, central scotoma, distortion on an Amsler grid, difficulty with reading and faces, preserved peripheral field. Diagnose with optical coherence tomography (OCT); fluorescein angiography in selected cases. Suspected wet AMD: urgent referral; intravitreal anti-VEGF injections. Dry AMD: stop smoking, low-vision support, self-monitoring for distortion.",
    advanced:
      "The dry and wet labels describe a spectrum rather than two diseases: neovascular lesions arise in eyes with drusen and atrophy, and atrophy continues in eyes whose neovascular disease is well controlled, which is why long-term acuity may decline despite a dry macula on OCT. Genetic variation in the complement pathway is strongly associated with AMD, implicating chronic local inflammation at the level of Bruch membrane, yet translating this into effective treatment for atrophy has proved difficult.",
  },
  normal: {
    beginner: "Light is focused on the macula, where tightly packed light-sensing cells give sharp, colour vision. A support layer beneath them clears their waste and brings nutrients from the blood vessels below.",
    student:
      "The macula, with the fovea at its centre, has the highest cone density and serves central, high-acuity and colour vision. Photoreceptors rest on the retinal pigment epithelium (RPE), which recycles shed outer segments and visual pigment, and forms the outer blood-retinal barrier. Beneath the RPE lie Bruch membrane and the choriocapillaris, which supplies the outer retina.",
    advanced: "The fovea is avascular and depends entirely on diffusion from the choroid across Bruch membrane, so any thickening or deposit in that path affects the most metabolically active photoreceptors first.",
  },
  keyPoints: [
    "Central vision loss with preserved peripheral vision in an older person: think AMD.",
    "Drusen are the hallmark of dry AMD.",
    "New distortion of straight lines suggests wet AMD: urgent referral to a macular service.",
    "OCT confirms the diagnosis and shows fluid.",
    "Wet AMD: intravitreal anti-VEGF. Dry AMD: stop smoking and low-vision support.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Ageing, smoking, family history and cardiovascular risk",
      why: {
        beginner: "The macula works hard for a lifetime. Age is the main risk, and smoking is the main one that can be changed.",
        student: "Age is the dominant risk factor; smoking is the strongest modifiable one. Family history and variants in complement genes increase risk, with hypertension and diet contributing.",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "drusen",
      kind: "process",
      label: "Waste accumulates as drusen beneath the retinal pigment epithelium",
      from: [{ id: "risk", verb: "over decades leads to", type: "causes" }],
      why: {
        beginner: "The support layer cannot keep up with clearing waste, so yellow deposits build up underneath it.",
        student: "Lipid and protein debris is deposited between the RPE and Bruch membrane, which thickens; complement activation and oxidative stress add chronic low-grade inflammation.",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "fundus",
      kind: "sign",
      label: "Yellow drusen and pigment change at the macula",
      from: [{ id: "drusen", verb: "are seen as", type: "reveals" }],
      why: {
        beginner: "The optician can see yellow spots in the centre of the retina, often before sight is affected.",
        student: "Drusen appear as discrete yellow deposits. Larger, soft, confluent drusen and pigmentary change indicate a higher risk of progression.",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "atrophy",
      kind: "process",
      label: "Pigment epithelium and photoreceptors atrophy (dry AMD)",
      from: [{ id: "drusen", verb: "starves and damages cells, causing", type: "causes" }],
      why: {
        beginner: "Cut off from their supply, the support cells and the light-sensing cells above them slowly die.",
        student: "Impaired diffusion across thickened Bruch membrane and RPE dysfunction lead to patches of RPE, photoreceptor and choriocapillaris loss (geographic atrophy).",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "gradual",
      kind: "symptom",
      label: "Gradual loss of central vision",
      from: [{ id: "atrophy", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "Reading and recognising faces get harder over months to years, while side vision stays.",
        student: "Reduced acuity and contrast, need for brighter light, slow dark adaptation and a central scotoma. The peripheral field is preserved because only the macula is affected.",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "cnv",
      kind: "process",
      label: "New choroidal vessels grow under the macula (wet AMD)",
      from: [{ id: "drusen", verb: "with hypoxia and VEGF release triggers", type: "causes" }],
      predict: "New vessels grow through Bruch membrane beneath the photoreceptors. They lack a normal barrier. What will happen to the retina above, and how fast?",
      why: {
        beginner: "The stressed tissue sends out a chemical signal for new blood vessels. They grow in from below, but they are fragile and leaky.",
        student: "Damaged RPE and outer retina release VEGF; new vessels from the choriocapillaris breach Bruch membrane and spread beneath the RPE or retina (choroidal neovascularisation).",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "distortion",
      kind: "symptom",
      label: "Sudden distortion and central blur",
      from: [{ id: "cnv", verb: "leak fluid and blood, causing", type: "causes" }],
      why: {
        beginner: "Fluid lifts the light-sensing cells out of line, so straight edges look wavy, and a dark patch appears in the centre.",
        student: "Subretinal and intraretinal fluid or haemorrhage displace photoreceptors, producing metamorphopsia and a rapid fall in acuity over days to weeks.",
      },
      claims: ["EYE-AMD-010"],
    },
    {
      id: "oct",
      kind: "lab",
      label: "OCT shows fluid in or under the retina",
      from: [{ id: "cnv", verb: "is demonstrated by", type: "reveals" }],
      why: {
        beginner: "A painless light scan gives a cross-section picture of the macula and shows any fluid.",
        student: "OCT shows drusen, atrophy, subretinal or intraretinal fluid and pigment epithelial detachment; it is used for diagnosis and to guide each retreatment decision.",
      },
      claims: ["EYE-AMD-020"],
    },
    {
      id: "scar",
      kind: "complication",
      label: "Disciform scar and permanent central scotoma",
      from: [
        { id: "distortion", verb: "if untreated heals as", type: "risk" },
        { id: "atrophy", verb: "when it reaches the fovea causes", type: "risk" },
      ],
      why: {
        beginner: "Leaking vessels heal as a scar in the very centre of vision. The person keeps side vision but may lose the ability to read or drive.",
        student: "Fibrovascular scarring destroys foveal photoreceptors. Sight impairment brings falls, depression, loss of driving and sometimes visual hallucinations with insight (Charles Bonnet syndrome).",
      },
      claims: ["EYE-AMD-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Age", "Smoking", "Family history", "Cardiovascular risk"] },
    { label: "Dry AMD", items: ["Drusen", "Pigment change", "Geographic atrophy", "Gradual central loss"] },
    { label: "Wet AMD", items: ["Choroidal neovascularisation", "VEGF", "Fluid and haemorrhage", "Rapid loss with distortion"] },
    { label: "Assessment", items: ["Visual acuity", "Amsler grid", "Dilated fundoscopy", "OCT", "Fluorescein angiography"] },
    { label: "Management", items: ["Urgent macular referral", "Intravitreal anti-VEGF", "Stopping smoking", "Low-vision aids", "Certificate of vision impairment"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual difficulty reading and recognising faces", node: "gradual", presents: ["vision-change-loss-acute-and-gradual"], claims: ["EYE-AMD-010"] },
      { text: "Straight lines appearing wavy or bent", node: "distortion", claims: ["EYE-AMD-010"] },
      { text: "A dark or grey patch in the centre of vision", node: "scar" },
      { text: "Needing brighter light and taking longer to adapt to the dark", node: "gradual" },
      { text: "Formed visual hallucinations with insight in severe sight loss", node: "scar" },
    ],
    signs: [
      { text: "Reduced central acuity with a full peripheral field", node: "gradual" },
      { text: "Distortion or a central scotoma on an Amsler grid", node: "distortion" },
      { text: "Drusen and pigmentary change at the macula", node: "fundus" },
      { text: "Macular haemorrhage, exudate or a raised grey lesion", node: "cnv" },
    ],
    labs: [
      { text: "OCT: drusen, atrophy, or fluid and pigment epithelial detachment", node: "oct" },
      { text: "Fluorescein angiography: leakage from new vessels", node: "cnv" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Visual acuity (distance and near) and Amsler grid in each eye",
        shows: {
          beginner: "How much central sight has been lost, and whether a grid of straight lines looks bent or has a missing patch.",
          student: "Reduced acuity that does not correct with a pinhole, and metamorphopsia or a central scotoma. Each eye is tested separately because the better eye masks early loss.",
        },
        node: "distortion",
        claims: ["EYE-AMD-001", "EYE-AMD-020"],
      },
      { test: "Dilated fundus examination", shows: "Drusen, pigment change, atrophy, or haemorrhage and exudate at the macula; excludes other causes such as diabetic maculopathy or vein occlusion.", node: "fundus", claims: ["EYE-AMD-001", "EYE-AMD-020"] },
    ],
    confirmatory: [
      { test: "Optical coherence tomography (OCT)", shows: "Cross-sectional imaging of the macula: confirms AMD, separates dry from wet by showing fluid, and monitors response to treatment.", node: "oct", claims: ["EYE-AMD-001"] },
    ],
    definitive: [
      { test: "Fluorescein angiography (or OCT angiography) when the diagnosis of neovascular disease is uncertain", shows: "The site and pattern of leakage from choroidal new vessels.", node: "cnv", claims: ["EYE-AMD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected wet AMD (new distortion or rapid central loss): urgent referral to a macular service, normally within 1 working day, whatever the acuity; treatment within 14 days of referral", claims: ["EYE-AMD-001"] },
    ],
    firstLine: [
      { action: "Wet AMD: intravitreal anti-VEGF injections (for example ranibizumab or aflibercept), repeated at intervals guided by acuity and OCT", claims: ["EYE-AMD-001"] },
      { action: "All AMD: support to stop smoking and manage cardiovascular risk; advise a diet rich in leafy green vegetables", claims: ["EYE-AMD-020"] },
    ],
    definitive: [
      { action: "Dry AMD: no treatment restores lost vision; teach self-monitoring of each eye and to report new distortion promptly", claims: ["EYE-AMD-001", "EYE-AMD-020"] },
      { action: "Low-vision assessment: magnifiers, lighting and electronic aids; offer certification of vision impairment and tell the person about driving rules", claims: ["EYE-AMD-001"] },
    ],
    escalation: [
      { action: "Poor response or recurrent fluid: review the diagnosis; switching anti-VEGF agent brings limited benefit; stop if the eye becomes inactive with no prospect of improvement; photodynamic therapy only within trials", claims: ["EYE-AMD-001"] },
      { action: "Ask about low mood, falls and visual hallucinations, and refer for support", claims: ["EYE-AMD-001", "EYE-AMD-020"] },
    ],
  },
  reasoning: [
    { answer: "The macula gives sharp central vision; its cones depend on the retinal pigment epithelium and diffusion from the choroid across Bruch membrane." },
    { answer: "With age and smoking, debris accumulates as drusen and the pigment epithelium fails." },
    { answer: "Either slow atrophy of the macula (dry) or leaking new choroidal vessels driven by VEGF (wet), ending in a central scar." },
    { answer: "Painless central vision loss with spared peripheral vision; gradual in dry AMD, rapid with distortion in wet AMD." },
    { answer: "Cataract, diabetic maculopathy, retinal vein occlusion, macular hole or epiretinal membrane, chronic glaucoma (peripheral loss first)." },
    { answer: "New distortion or a sudden fall in central vision is wet AMD until proven otherwise and needs urgent macular referral." },
    { answer: "Block VEGF to dry the macula in wet disease; in dry disease reduce risk, monitor for conversion and support remaining vision." },
    { answer: "Conversion from dry to wet, involvement of the second eye, or sight too poor to drive each change the plan." },
  ],
  twist: {
    change: "The same woman has no distortion. Instead, vision in both eyes has become gradually misty with glare from headlights, and the red reflex is dull.",
    consequence: "This pattern suggests cataract rather than wet AMD: referral is routine rather than urgent, and surgery can restore vision, though coexisting macular disease limits the result.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why wet AMD causes distortion of straight lines and a rapid fall in central vision.",
      prompt: "Start with the signal for new vessels.",
      keyPoints: ["Damaged outer retina and pigment epithelium release VEGF", "New choroidal vessels breach Bruch membrane", "Fragile vessels leak fluid and blood", "Photoreceptors are displaced then scarred"],
      model: "Ageing, drusen-laden outer retina releases VEGF, which stimulates new vessels from the choriocapillaris to grow through Bruch membrane under the macula. These vessels leak fluid and bleed, lifting and displacing the regular array of cones, so straight lines appear bent and acuity falls within days to weeks. Without treatment the lesion heals as a fibrous scar.",
      rule: "VEGF, new vessels, leak, distortion.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man attends his optometrist for a routine test. Acuity is normal. Fundoscopy shows multiple small yellow deposits clustered at both maculae with no haemorrhage.",
      prompt: "What are the deposits and what do they signify?",
      keyPoints: ["Drusen", "Between pigment epithelium and Bruch membrane", "Early dry AMD", "Risk of progression; advise smoking cessation and self-monitoring"],
      model: "Drusen: deposits of debris beneath the retinal pigment epithelium, the hallmark of early dry AMD. He should be advised to stop smoking if he smokes, to check each eye separately, and to report new distortion at once.",
      answerLabel: "Drusen (early dry AMD)",
      rule: "Yellow macular spots: drusen.",
    },
    q3: {
      kind: "management",
      stem: "An 80-year-old woman with known dry AMD reports that door frames have looked crooked in her left eye for five days. Acuity in that eye has fallen two lines.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Urgent referral to a macular service", why: "Correct. New metamorphopsia suggests conversion to wet AMD, which is treatable if caught early." },
        { text: "Routine referral for cataract assessment", why: "Cataract does not cause sudden distortion.", errorType: "discrimination" },
        { text: "Advise new glasses from the optician", why: "Refraction does not correct macular distortion and delays treatment.", errorType: "application" },
        { text: "Reassure and review in three months", why: "Untreated wet AMD scars within weeks to months.", errorType: "sequencing" },
        { text: "Start vitamin supplements and review", why: "Supplements do not treat neovascular disease.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Delay in starting anti-VEGF treatment costs central vision that cannot be recovered.",
      rule: "New distortion: urgent macular clinic.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A patient is referred with suspected wet AMD.",
      lead: "Which investigation is used both to confirm the diagnosis and to guide each retreatment?",
      options: [
        { text: "Optical coherence tomography", why: "Correct. It shows fluid in and under the retina non-invasively and is repeated at each visit." },
        { text: "Visual field perimetry", why: "Maps field loss, chiefly for glaucoma and neurological disease.", errorType: "application" },
        { text: "Intraocular pressure measurement", why: "Relevant to glaucoma, not macular fluid.", errorType: "knowledge" },
        { text: "B-scan ultrasound", why: "Used when the fundus cannot be seen, for example with vitreous haemorrhage.", errorType: "discrimination" },
        { text: "CT of the orbits", why: "Does not image retinal layers.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "OCT is the key test in a macular service.",
      rule: "Macula: OCT.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 75-year-old has gradual visual loss. Central acuity is 6/6 in each eye, but he bumps into things at the edges of his vision and the optic discs are cupped.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Chronic open-angle glaucoma", why: "Correct. Peripheral field loss with preserved central acuity and disc cupping." },
        { text: "Dry AMD", why: "Affects central vision and spares the periphery.", errorType: "discrimination" },
        { text: "Wet AMD", why: "Causes rapid central loss with distortion.", errorType: "discrimination" },
        { text: "Cataract", why: "Causes generalised blur and glare, not peripheral loss with cupping.", errorType: "reading" },
        { text: "Central retinal vein occlusion", why: "Sudden painless loss with widespread retinal haemorrhages.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "AMD takes the centre and spares the edge; glaucoma does the reverse until late.",
      rule: "Centre lost: macula. Edge lost: glaucoma.",
    },
  },
  levels: {
    "Ageing, smoking, family history and cardiovascular risk": { beginner: "Age, smoking and family history" },
    "Waste accumulates as drusen beneath the retinal pigment epithelium": { beginner: "Waste builds up under the centre of the retina" },
    "Yellow drusen and pigment change at the macula": { beginner: "Yellow spots seen at the back of the eye" },
    "Pigment epithelium and photoreceptors atrophy (dry AMD)": { beginner: "Light-sensing cells slowly die (dry type)" },
    "Gradual loss of central vision": { beginner: "Reading and faces slowly get harder" },
    "New choroidal vessels grow under the macula (wet AMD)": { beginner: "Leaky new blood vessels grow (wet type)" },
    "Sudden distortion and central blur": { beginner: "Straight lines suddenly look wavy" },
    "OCT shows fluid in or under the retina": { beginner: "A scan shows fluid under the retina" },
    "Disciform scar and permanent central scotoma": { beginner: "A scar leaves a permanent central blind patch" },
  },
  enquiry: {
    opening: "Wet AMD, the less common form, has an effective treatment; dry AMD, the more common one, largely does not.",
    questions: [
      {
        question: "Why has it been so much harder to treat dry AMD than wet AMD?",
        status: "emerging",
        answer: {
          beginner: "In the wet type there is one clear culprit, a chemical signal that grows leaky vessels, and it can be blocked. In the dry type cells are slowly dying for several reasons at once, and dead cells cannot be brought back.",
          student: "Neovascular disease has a single dominant, druggable mediator (VEGF) and a reversible component (fluid). Atrophy reflects cumulative loss of RPE, photoreceptors and choriocapillaris through several interacting pathways, including complement activation and oxidative stress, and lost cells do not regenerate. Treatments aimed at complement are being evaluated.",
          advanced: "Complement inhibitors given by intravitreal injection have been reported to slow the enlargement of geographic atrophy on imaging, but a clear benefit for visual function has been harder to show, and regulatory decisions have differed between countries. Whether slowing lesion growth translates into meaningful preservation of sight remains under study.",
        },
        discriminate: "Trials that measure reading speed, low-luminance acuity and patient-reported function, not only lesion area, would show whether slowing atrophy matters to patients.",
        limits: "Lesion growth is slow and variable, so trials need long follow-up, and anatomical end points may not track vision.",
        claims: ["EYE-AMD-010", "EYE-AMD-020"],
      },
    ],
  },
  sources: [S.ng82, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYE-AMD-010", text: "Macular anatomy and the role of the retinal pigment epithelium, Bruch membrane and choriocapillaris; risk factors for AMD; drusen, geographic atrophy and choroidal neovascularisation driven by VEGF; clinical features of dry and wet AMD including metamorphopsia and central scotoma with preserved peripheral field; disciform scarring and Charles Bonnet syndrome; the complement association and the state of treatment for geographic atrophy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYE-AMD-001", text: "NICE NG82: do not call late AMD (wet inactive) dry AMD; do not refer asymptomatic early AMD; refer late dry AMD only for certification, low-vision access or new symptoms. Suspected late wet active AMD: urgent referral to a macula service, normally within 1 working day; OCT for all, fluorescein angiography only if OCT does not exclude neovascularisation; treat within 14 days of referral. Intravitreal anti-VEGF (no clinically significant differences between agents), ranibizumab or aflibercept criteria including acuity 6/12 to 6/96; no photodynamic therapy alone or as first-line adjunct, no intravitreal steroid adjunct; switching has limited benefit; stop if wet inactive with no prospect of improvement. Ongoing OCT monitoring of both eyes; self-monitoring; certification of visual impairment as soon as eligible; low-vision services; be alert to depression.", source: "nice-ng82", locator: "Recommendations 1.1.2, 1.4.3, 1.4.5 to 1.4.10, 1.5.1 to 1.5.6, 1.5.9, 1.5.11 to 1.5.18, 1.6.2, 1.6.4, 1.6.5, 1.7.2 to 1.7.8", review: "unreviewed" },
    { id: "EYE-AMD-020", text: "Acuity and Amsler grid; smoking cessation, cardiovascular risk and diet advice; driving rules; visual hallucinations and falls. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
