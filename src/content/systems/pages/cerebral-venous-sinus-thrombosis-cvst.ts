import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cerebral venous sinus thrombosis. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const cerebralVenousSinusThrombosisCvst: TopicPage = {
  slug: "cerebral-venous-sinus-thrombosis-cvst",
  vignette: {
    text:
      "A 29-year-old woman, two weeks after giving birth, has had a headache for five days that has steadily worsened and is not relieved by paracetamol. It is worse lying down. This morning she had a generalised seizure. She is drowsy, with blurred optic disc margins and mild weakness of the left leg. A plain CT of the head is reported as showing a small area of haemorrhage near the vertex that does not fit an arterial territory.",
    question: "What links the weeks after childbirth, a progressive headache, a seizure and a bleed in an unusual place?",
    reveal:
      "Cerebral venous sinus thrombosis. The puerperium is a prothrombotic state. Clot in a venous sinus blocks drainage of blood and cerebrospinal fluid, raising intracranial pressure and congesting the brain until it swells, infarcts and bleeds. The diagnosis is made by CT or MR venography, and treatment is anticoagulation with heparin, even though there is haemorrhage.",
  },
  summary: {
    beginner:
      "Blood leaves the brain through large channels called venous sinuses. If a clot blocks one, blood backs up, pressure in the head rises and the brain behind the blockage can swell and bleed. It causes a headache that builds over days, sometimes with fits, blurred vision or weakness. It is treated with blood-thinning medicine.",
    student:
      "Cerebral venous sinus thrombosis (CVST) is thrombosis of the dural venous sinuses or cerebral veins. It is an uncommon cause of stroke that mainly affects young adults, especially women. Risk factors: combined hormonal contraception, pregnancy and the puerperium, inherited or acquired thrombophilia, malignancy, local infection (otitis, mastoiditis, sinusitis, meningitis), dehydration and inflammatory disease. It presents with headache (usually subacute, occasionally thunderclap), features of raised intracranial pressure (ICP), seizures, focal deficits or encephalopathy. Plain CT may be normal; diagnosis needs CT or MR venography. Treatment is anticoagulation, initially with low molecular weight heparin, including when there is haemorrhagic venous infarction, followed by an oral anticoagulant for months.",
    advanced:
      "Venous infarcts do not respect arterial territories, are often bilateral or parasagittal, and bleed early because the lesion is driven by raised venous and capillary pressure. Anticoagulation treats the cause of the haemorrhage, which is why bleeding is not a contraindication. Deep venous system thrombosis causes bilateral thalamic oedema with coma and carries the worst outlook. Isolated intracranial hypertension from CVST mimics idiopathic intracranial hypertension, so venography is part of that work-up.",
  },
  normal: {
    beginner: "Used blood drains from the brain into wide channels between the layers of its covering, then down the jugular veins. The fluid that bathes the brain drains away through the same channels.",
    student:
      "Superficial and deep cerebral veins drain into the dural sinuses (superior sagittal, transverse, sigmoid, straight), then the internal jugular veins. Cerebrospinal fluid (CSF) is absorbed through arachnoid granulations into the superior sagittal sinus, driven by the pressure difference between CSF and venous blood.",
    advanced: "Venous anatomy is variable and richly collateralised, which explains why occlusion can be silent, why presentations are so varied, and why a hypoplastic transverse sinus can be mistaken for thrombosis.",
  },
  keyPoints: [
    "New headache in pregnancy, the puerperium or on combined hormonal contraception: consider CVST.",
    "Headache with seizures, papilloedema or focal signs in a young adult needs venous imaging.",
    "A normal plain CT does not exclude CVST.",
    "Haemorrhage that crosses arterial territories suggests a venous cause.",
    "Anticoagulate with heparin even when there is haemorrhagic infarction.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Prothrombotic state or local infection",
      why: {
        beginner: "Something makes the blood more likely to clot, such as pregnancy, the combined pill, an inherited tendency, or an infection next to a sinus.",
        student: "Virchow's triad applied to the sinuses: hypercoagulability (oestrogen, puerperium, thrombophilia, malignancy), stasis (dehydration) and vessel wall injury (adjacent infection, trauma, neurosurgery). More than one factor is often present.",
      },
      claims: ["NEU-CVST-010"],
    },
    {
      id: "clot",
      kind: "process",
      label: "Thrombus forms in a dural sinus or cortical vein",
      from: [{ id: "risk", verb: "leads to", type: "causes" }],
      why: {
        beginner: "A clot forms in one of the drainage channels and slowly grows.",
        student: "Most often the superior sagittal and transverse sinuses. Thrombus propagates over days, which explains the subacute, fluctuating course.",
      },
      claims: ["NEU-CVST-010"],
    },
    {
      id: "venogram",
      kind: "lab",
      label: "Filling defect on CT or MR venography",
      from: [{ id: "clot", verb: "is shown as", type: "reveals" }],
      why: "Venography shows absent flow or a filling defect in the sinus. Clues on ordinary CT are a dense sinus or cortical vein on the plain scan and the empty delta sign after contrast, but plain CT is often normal.",
      claims: ["NEU-CVST-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Venous pressure rises; CSF absorption falls",
      from: [{ id: "clot", verb: "obstructs outflow, so", type: "causes" }],
      predict: "CSF drains into the superior sagittal sinus down a pressure gradient. What happens to that drainage if sinus pressure rises?",
      why: {
        beginner: "Blood and brain fluid cannot drain away, so both build up inside the skull.",
        student: "Raised sinus pressure reduces the gradient for CSF absorption and increases cerebral blood volume. Both raise ICP.",
      },
      claims: ["NEU-CVST-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Progressive headache, visual blurring",
      from: [{ id: "pressure", verb: "raises intracranial pressure, felt as", type: "causes" }],
      why: "The commonest symptom and sometimes the only one. Usually builds over days and is worse lying flat or straining; a minority are thunderclap. Papilloedema and sixth nerve palsy reflect raised ICP.",
      claims: ["NEU-CVST-010"],
    },
    {
      id: "congestion",
      kind: "process",
      label: "Venous congestion and oedema of brain",
      from: [{ id: "pressure", verb: "backs up into capillaries, causing", type: "causes" }],
      why: {
        beginner: "The brain behind the blockage becomes waterlogged and short of fresh blood.",
        student: "Raised capillary pressure causes vasogenic oedema; falling perfusion pressure then adds cytotoxic oedema and venous infarction.",
      },
      claims: ["NEU-CVST-010"],
    },
    {
      id: "focal",
      kind: "sign",
      label: "Seizures and focal deficits",
      from: [{ id: "congestion", verb: "irritates and injures cortex, causing", type: "causes" }],
      why: "Seizures are much commoner than in arterial stroke. Deficits may be bilateral or alternate sides (parasagittal lesions affect the legs first).",
      claims: ["NEU-CVST-010"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Haemorrhagic venous infarction, coma, herniation",
      from: [{ id: "congestion", verb: "ruptures small vessels, leading to", type: "risk" }],
      why: "Congested venules and capillaries bleed into infarcted tissue. Large lesions or deep venous thrombosis cause coma and herniation. Long term, chronic raised pressure can damage the optic nerves.",
      claims: ["NEU-CVST-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Combined hormonal contraception", "Pregnancy and puerperium", "Thrombophilia", "Malignancy", "Ear, mastoid or sinus infection", "Dehydration", "Inflammatory bowel disease"] },
    { label: "Presentations", items: ["Isolated headache", "Raised intracranial pressure", "Seizures", "Focal deficit", "Encephalopathy or coma"] },
    { label: "Imaging", items: ["CT venography", "MR venography", "Dense sinus on plain CT", "Empty delta sign", "Haemorrhagic venous infarct"] },
    { label: "Treatment", items: ["Low molecular weight heparin", "Oral anticoagulant for months", "Treat the cause", "Seizure control", "Protect vision"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache building over days, worse lying down; occasionally sudden", node: "headache", presents: ["headache"] },
      { text: "Blurred or double vision, transient visual loss", node: "headache", presents: ["vision-change-loss-acute-and-gradual", "diplopia"] },
      { text: "Seizures", node: "focal", presents: ["fits-seizures"] },
      { text: "Weakness, numbness or speech disturbance", node: "focal", presents: ["limb-weakness"] },
      { text: "Nausea and vomiting", node: "headache", presents: ["vomiting"] },
    ],
    signs: [
      { text: "Papilloedema", node: "pressure" },
      { text: "Sixth nerve palsy", node: "pressure" },
      { text: "Focal deficit, sometimes bilateral", node: "focal" },
      { text: "Drowsiness, confusion or coma", node: "bleed", presents: ["decreased-loss-of-consciousness", "confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "D-dimer usually raised, but a normal result does not exclude CVST", node: "clot" },
      { text: "Plain CT normal, or haemorrhage or oedema not matching an arterial territory", node: "bleed" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent CT head, with CT venography when CVST is suspected",
        shows: {
          beginner: "A scan with dye in the veins shows the clot as a gap where blood should be flowing.",
          student: "Plain CT excludes other causes and may show a dense sinus, oedema or atypical haemorrhage. CT venography shows the filling defect and is quick and widely available.",
        },
        node: "venogram",
        claims: ["NEU-CVST-001", "NEU-CVST-020"],
      },
      { test: "Full blood count, clotting screen, renal function, inflammatory markers, pregnancy test", shows: "Baseline before anticoagulation and clues to cause (infection, polycythaemia, thrombocytosis, thrombocytopenia).", node: "risk", claims: ["NEU-CVST-020"] },
    ],
    confirmatory: [
      { test: "MRI brain with MR venography", shows: "Shows thrombus within the sinus, cortical vein thrombosis and parenchymal injury; avoids radiation in pregnancy.", node: "venogram", claims: ["NEU-CVST-020"] },
    ],
    definitive: [
      { test: "Search for the cause: medicines history, examination of ears and sinuses, thrombophilia testing including antiphospholipid antibodies, and assessment for malignancy where unexplained", shows: "The cause determines how long anticoagulation continues and what else needs treating. Timing of thrombophilia tests is agreed with haematology, as acute thrombosis and anticoagulants affect results.", node: "risk", claims: ["NEU-CVST-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit under stroke or neurology; anticoagulate with treatment-dose low molecular weight heparin once the diagnosis is confirmed, including when there is haemorrhagic venous infarction", claims: ["NEU-CVST-020"] },
      { action: "Treat seizures with an anti-seizure medicine; give analgesia, antiemetics and fluids", claims: ["NEU-CVST-020"] },
    ],
    firstLine: [
      { action: "Change to an oral anticoagulant (warfarin or a direct oral anticoagulant), usually for 3 to 12 months depending on whether the cause was transient; long term for recurrent thrombosis or a persistent high-risk thrombophilia", detail: "In pregnancy and breastfeeding the choice differs: low molecular weight heparin is used through pregnancy, as warfarin is teratogenic and direct oral anticoagulants are avoided.", claims: ["NEU-CVST-020"] },
      { action: "Treat the cause: stop combined hormonal contraception, antibiotics and surgical drainage for ear or sinus infection, rehydrate", claims: ["NEU-CVST-020"] },
    ],
    definitive: [
      { action: "Monitor vision with fundoscopy and visual fields; treat persistent raised ICP (acetazolamide, therapeutic lumbar puncture, or shunting) to protect the optic nerves", claims: ["NEU-CVST-020"] },
      { action: "Future contraception without oestrogen; plan thromboprophylaxis for future pregnancies with obstetric and haematology teams", claims: ["NEU-CVST-020"] },
    ],
    escalation: [
      { action: "Deterioration despite anticoagulation: critical care, repeat imaging, and specialist consideration of endovascular treatment; decompressive craniectomy for impending herniation", claims: ["NEU-CVST-020"] },
    ],
  },
  reasoning: [
    { answer: "Cerebral veins drain into dural sinuses and then the jugular veins; CSF is absorbed into the sinuses down a pressure gradient." },
    { answer: "A prothrombotic state or adjacent infection causes thrombus to form and extend in a sinus or cortical vein." },
    { answer: "Outflow obstruction raises venous pressure and ICP; congested brain becomes oedematous, infarcts and bleeds." },
    { answer: "Subacute headache in a young adult with risk factors, often with seizures, papilloedema, or focal signs that do not fit one arterial territory." },
    { answer: "Idiopathic intracranial hypertension, subarachnoid haemorrhage, arterial stroke, meningitis or encephalitis, pre-eclampsia and eclampsia, migraine, tumour." },
    { answer: "Reduced conscious level, repeated seizures, or visual loss from papilloedema need urgent specialist action." },
    { answer: "Anticoagulate to stop clot extension and allow recanalisation, treat the cause, control seizures and protect vision." },
    { answer: "Pregnancy changes the anticoagulant; an unprovoked event or major thrombophilia lengthens treatment; deterioration prompts endovascular or surgical options." },
  ],
  twist: {
    change: "The same woman is 36 weeks pregnant instead of postnatal, and has a blood pressure of 168/112 mmHg with proteinuria.",
    consequence: "Headache, visual disturbance and seizures in late pregnancy with hypertension and proteinuria are eclampsia until proven otherwise: magnesium sulfate, blood pressure control and planning delivery come first, with imaging if the picture is atypical or does not resolve.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why anticoagulation is given in CVST even when the scan shows intracerebral haemorrhage.",
      prompt: "What is causing the bleed?",
      keyPoints: ["Clot obstructs venous outflow", "Raised venous and capillary pressure", "Congested vessels rupture into infarcted tissue", "Anticoagulation stops propagation and allows recanalisation, lowering the pressure"],
      model: "The haemorrhage is caused by back-pressure: thrombus blocks venous outflow, capillary pressure rises and congested vessels rupture. Heparin prevents the clot extending and lets the body's fibrinolysis reopen the sinus, which relieves the venous hypertension that is driving the bleeding.",
      rule: "Treat the blockage, not the bleed.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old woman taking a combined oral contraceptive pill has a week of worsening headache and now has bilateral papilloedema. Plain CT head is normal.",
      prompt: "What is the next investigation and why?",
      keyPoints: ["Normal plain CT does not exclude CVST", "Risk factor: combined pill", "CT or MR venography", "Idiopathic intracranial hypertension is a diagnosis of exclusion"],
      model: "CT or MR venography. Raised ICP with a normal CT in a woman on oestrogen may be CVST, which must be excluded before diagnosing idiopathic intracranial hypertension.",
      answerLabel: "Venography",
      rule: "Papilloedema with a normal CT: image the veins.",
    },
    q3: {
      kind: "management",
      stem: "A 32-year-old woman, 10 days postpartum, has CT venography showing thrombosis of the superior sagittal sinus with a small parasagittal haemorrhagic infarct. She has had one seizure and is now alert.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Treatment-dose low molecular weight heparin", why: "Correct. Anticoagulation is the mainstay, including with haemorrhagic venous infarction." },
        { text: "Withhold anticoagulation and repeat the scan in a week", why: "The haemorrhage is caused by the thrombosis; withholding treatment lets the clot extend.", errorType: "mechanism" },
        { text: "Intravenous alteplase", why: "Systemic thrombolysis is not standard treatment for CVST.", errorType: "application" },
        { text: "Aspirin 300 mg", why: "Antiplatelet treatment is for arterial ischaemic stroke.", errorType: "discrimination" },
        { text: "Prothrombin complex concentrate", why: "Used to reverse anticoagulants; it would promote clotting.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Heparin first, then an oral anticoagulant for months. Low molecular weight heparin and warfarin are compatible with breastfeeding.",
      rule: "CVST with a bleed: still heparin.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A CT head shows haemorrhage in both parasagittal frontal lobes in a 35-year-old with five days of headache and a seizure.",
      lead: "Which feature most suggests a venous cause?",
      options: [
        { text: "Bilateral lesions that do not match an arterial territory", why: "Correct. Superior sagittal sinus thrombosis gives bilateral parasagittal lesions." },
        { text: "The presence of blood on the scan", why: "Haemorrhage occurs with arterial and venous causes.", errorType: "discrimination" },
        { text: "A history of hypertension", why: "Points to arterial small-vessel haemorrhage, typically deep.", errorType: "knowledge" },
        { text: "Sudden onset at a known time", why: "Abrupt onset is typical of arterial stroke; venous thrombosis usually evolves over days.", errorType: "reading" },
        { text: "Age over 30", why: "Not discriminating.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Subacute onset, seizures, and lesions crossing arterial boundaries point to the venous side.",
      rule: "Wrong territory, think veins.",
    },
    q5: {
      kind: "investigation",
      stem: "A 40-year-old man with a week of right ear pain and discharge develops a severe headache and vomiting. He has a right sixth nerve palsy and papilloedema. Plain CT shows an opacified right mastoid.",
      lead: "Which investigation is most likely to give the diagnosis?",
      options: [
        { text: "CT venography", why: "Correct. Mastoiditis can cause thrombosis of the adjacent sigmoid and transverse sinuses." },
        { text: "Lumbar puncture as the first test", why: "Not before venous and structural imaging with papilloedema.", errorType: "sequencing" },
        { text: "D-dimer", why: "A normal result does not exclude CVST and a raised one is non-specific.", errorType: "threshold" },
        { text: "Carotid Doppler ultrasound", why: "Examines extracranial arteries, not venous sinuses.", errorType: "application" },
        { text: "Electroencephalogram", why: "Does not show the cause of raised ICP.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Otogenic lateral sinus thrombosis needs anticoagulation decisions alongside antibiotics and surgical treatment of the mastoid.",
      rule: "Ear infection plus raised pressure: check the lateral sinus.",
    },
  },
  levels: {
    "Prothrombotic state or local infection": { beginner: "Blood that clots too easily, or an infection nearby" },
    "Thrombus forms in a dural sinus or cortical vein": { beginner: "A clot blocks a drainage channel" },
    "Filling defect on CT or MR venography": { beginner: "A scan of the veins shows the clot" },
    "Venous pressure rises; CSF absorption falls": { beginner: "Blood and brain fluid cannot drain" },
    "Progressive headache, visual blurring": { beginner: "A headache that builds over days" },
    "Venous congestion and oedema of brain": { beginner: "The brain becomes waterlogged" },
    "Seizures and focal deficits": { beginner: "Fits and weakness" },
    "Haemorrhagic venous infarction, coma, herniation": { beginner: "The brain bleeds and swells dangerously" },
  },
  enquiry: {
    opening: "The same blocked sinus can cause a mild headache in one person and coma in another.",
    questions: [
      {
        question: "Why do some people with an occluded venous sinus have only a headache while others have large haemorrhagic infarcts?",
        status: "emerging",
        answer: {
          beginner: "Brain veins have many side routes. If blood can find another way out, pressure stays manageable; if it cannot, the brain swells and bleeds.",
          student: "Outcome depends on collateral venous drainage, how fast the clot forms, and whether it extends into cortical or deep veins that have no alternative route. Sinus occlusion alone mainly raises ICP; cortical vein involvement produces focal oedema, infarction and haemorrhage.",
          advanced: "Individual venous anatomy, rate of propagation and the balance of local fibrinolysis are thought to matter, but they are hard to measure prospectively, so predicting who will deteriorate remains imprecise. Coma, deep venous thrombosis and large haemorrhage at presentation are the recognised markers of poor outcome.",
        },
        discriminate: "If collaterals are the explanation, venography should show better collateral filling in those with isolated headache than in those with infarction for the same site of occlusion.",
        limits: "CVST is uncommon, so most evidence is from registries and case series, and grading of venous collaterals is not standardised.",
        claims: ["NEU-CVST-010"],
      },
    ],
  },
  sources: [S.cg150, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-CVST-010", text: "Cerebral venous anatomy and CSF absorption; risk factors; propagation of sinus and cortical vein thrombosis; raised venous pressure and intracranial pressure; vasogenic and cytotoxic oedema; haemorrhagic venous infarction outside arterial territories; clinical syndromes including isolated intracranial hypertension, seizures and deep venous thrombosis; imaging signs; determinants of outcome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-CVST-001", text: "NICE CG150: evaluate, and consider investigation or referral for, headache with any red flag: worsening headache with fever; sudden onset reaching maximum within 5 minutes; new neurological deficit, cognitive dysfunction or personality change; impaired consciousness; head trauma within about 3 months; headache triggered by cough, Valsalva, sneeze or exercise; orthostatic headache; features of giant cell arteritis or acute angle-closure glaucoma; or a substantial change in headache character. Also consider investigation or referral for new headache with compromised immunity, malignancy (under 20, or a cancer that spreads to the brain) or unexplained vomiting.", source: "nice-cg150", locator: "Recommendations 1.1.1, 1.1.2", review: "unreviewed" },
    { id: "NEU-CVST-020", text: "CT or MR venography for diagnosis; limited value of D-dimer; baseline bloods and search for cause; treatment-dose low molecular weight heparin including with haemorrhagic infarction; oral anticoagulation for 3 to 12 months or longer by cause; anticoagulant choice in pregnancy and breastfeeding; treatment of seizures, raised intracranial pressure and the underlying cause; endovascular treatment or decompressive surgery for deterioration; avoidance of oestrogen afterwards. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
