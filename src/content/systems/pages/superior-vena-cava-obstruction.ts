import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Superior vena cava obstruction. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const superiorVenaCavaObstruction: TopicPage = {
  slug: "superior-vena-cava-obstruction",
  vignette: {
    text:
      "A 64-year-old man who has smoked for 40 years has noticed over three weeks that his face is puffy in the mornings and his shirt collars have become tight. He is breathless when he lies flat and has a headache that is worse when he bends to tie his shoes. His face and neck are swollen and dusky, the veins of his neck are full and do not pulsate, and there are dilated veins across the front of his chest. When he raises both arms above his head his face becomes congested within a minute.",
    question: "What single structure, if blocked, would explain swelling of the face, neck and arms but not the legs?",
    reveal:
      "Superior vena cava obstruction, most likely from a lung cancer in the right upper chest or mediastinal lymph nodes compressing the vein. Blood from the head, neck and arms cannot drain into the heart, so venous pressure rises above the blockage and collateral veins open across the chest wall. He needs a contrast CT of the chest, a tissue diagnosis and urgent oncology input; stenting relieves symptoms quickly.",
  },
  summary: {
    beginner:
      "The superior vena cava is the large vein that returns blood from the head, neck and arms to the heart. If a tumour presses on it or a clot blocks it, blood dams up behind the blockage. The face, neck and arms swell, veins stand out on the neck and chest, and bending forward or lying flat makes things worse. The usual cause is cancer in the chest, so finding and treating the cause is as important as relieving the blockage.",
    student:
      "Superior vena cava obstruction (SVCO) is impaired venous return from the head, neck and upper limbs due to external compression, invasion or thrombosis of the SVC. Most cases are malignant: lung cancer (especially small cell and right-sided tumours) and lymphoma. Benign causes are increasing, mainly thrombosis around central venous catheters and pacemaker leads. Features: facial, neck and arm swelling, plethora, non-pulsatile distended neck veins, dilated chest wall collaterals, breathlessness, headache worse on bending or lying, and Pemberton's sign. Stridor, laryngeal oedema or reduced consciousness indicate an emergency. Diagnose with contrast-enhanced CT of the chest and obtain histology. Management: sit upright, oxygen, dexamethasone in practice, endovascular stenting for rapid relief, and chemotherapy or radiotherapy directed at the tumour; anticoagulation and line removal for thrombosis.",
    advanced:
      "Severity depends on the speed of obstruction and on whether the block is above or below the azygos vein: a block below the azygos entry removes the main collateral route and gives worse symptoms. Slow obstruction allows collaterals to develop over weeks, so most patients are not in immediate danger and there is usually time to obtain histology before treatment. This matters because radiotherapy or steroids given first can make the biopsy uninterpretable, particularly in lymphoma.",
  },
  normal: {
    beginner: "Blood from the head and arms drains through large veins into one short, wide vein in the chest that empties into the heart.",
    student:
      "The two brachiocephalic veins join to form the SVC, which runs down the right side of the upper mediastinum to the right atrium. The azygos vein joins it posteriorly. It is thin-walled, low-pressure and surrounded by rigid structures: the trachea, right main bronchus, aorta, sternum and paratracheal lymph nodes.",
    advanced: "Collateral routes include the azygos and hemiazygos system, the internal thoracic veins, the lateral thoracic and superficial chest wall veins, and the vertebral plexus, draining to the inferior vena cava.",
  },
  keyPoints: [
    "Swelling of the face, neck and arms with distended, non-pulsatile neck veins: think SVCO.",
    "Most cases are caused by lung cancer or lymphoma; devices and lines cause thrombosis.",
    "Stridor, a hoarse voice or confusion mean airway or cerebral oedema: emergency.",
    "Contrast CT of the chest shows the level and the cause.",
    "Get a tissue diagnosis where it is safe to do so: treatment depends on the tumour type.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Mediastinal tumour, enlarged nodes or thrombus",
      why: {
        beginner: "A growth in the chest squeezes the vein from outside, or a clot forms inside it around a line or pacemaker wire.",
        student: "Lung cancer and lymphoma account for most malignant cases; germ cell tumours, thymoma and metastatic nodes are less common. Indwelling central lines and device leads cause thrombosis or fibrosis.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Superior vena cava is narrowed or blocked",
      from: [{ id: "cause", verb: "compresses, invades or fills, so", type: "causes" }],
      why: {
        beginner: "The vein has a thin wall and little room, so it is easily squashed flat.",
        student: "A low-pressure, thin-walled vessel in a confined space is easily compressed; slow flow then encourages thrombosis, which completes the obstruction.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Venous pressure rises in the head, neck and arms",
      from: [{ id: "block", verb: "dams back blood, so", type: "causes" }],
      predict: "Pressure is high in every vein above the block. What will happen when the patient lies flat or bends forward?",
      why: {
        beginner: "Blood keeps arriving from the arteries but cannot get out, so the veins fill and stretch.",
        student: "Raised capillary hydrostatic pressure drives fluid into the tissues. Gravity normally helps drainage, so symptoms worsen on lying flat or bending and improve on sitting up.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "swelling",
      kind: "symptom",
      label: "Swollen face, neck and arms; tight collar",
      from: [{ id: "pressure", verb: "pushes fluid into tissue, causing", type: "causes" }],
      why: {
        beginner: "Fluid leaks from the congested veins. Puffiness is worst first thing in the morning after a night lying flat.",
        student: "Facial and periorbital oedema, conjunctival suffusion, plethora or cyanosis, and arm swelling. Headache, fullness and dizziness are worse on bending.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "veins",
      kind: "sign",
      label: "Distended non-pulsatile neck veins, chest wall collaterals",
      from: [{ id: "pressure", verb: "opens bypass channels, seen as", type: "compensates" }],
      why: {
        beginner: "Blood finds other ways round through small veins on the chest wall, which enlarge and become visible.",
        student: "The neck veins are fixed and full because they are cut off from right atrial pressure changes. Collaterals carry blood to the azygos system and inferior vena cava. Pemberton's sign: facial congestion and distress on raising both arms.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "ct",
      kind: "lab",
      label: "Mass and narrowed vein on contrast CT",
      from: [{ id: "block", verb: "is shown by", type: "reveals" }],
      why: "Contrast-enhanced CT shows the level and extent of obstruction, thrombus, collateral veins and the underlying mass or nodes. A chest X-ray may show a widened mediastinum or a right upper zone mass.",
      claims: ["CV-SVC-020"],
    },
    {
      id: "airway",
      kind: "complication",
      label: "Laryngeal oedema and airway compromise",
      from: [{ id: "pressure", verb: "when severe causes", type: "risk" }],
      why: {
        beginner: "Swelling of the throat and voice box can narrow the airway and cause noisy breathing.",
        student: "Oedema of the larynx and pharynx causes hoarseness, dysphagia and stridor. The tumour itself may also compress the trachea.",
      },
      claims: ["CV-SVC-010"],
    },
    {
      id: "brain",
      kind: "complication",
      label: "Cerebral oedema",
      from: [{ id: "pressure", verb: "when severe causes", type: "risk" }],
      why: "Raised cerebral venous pressure causes headache, confusion, visual disturbance and, rarely, coma. Reduced venous return may also cause syncope and hypotension.",
      claims: ["CV-SVC-010"],
    },
  ],
  mindMap: [
    { label: "Malignant causes", items: ["Small cell lung cancer", "Non-small cell lung cancer", "Lymphoma", "Germ cell tumour", "Thymoma", "Metastatic nodes"] },
    { label: "Benign causes", items: ["Central line thrombosis", "Pacemaker lead thrombosis", "Retrosternal goitre", "Mediastinal fibrosis", "Aortic aneurysm"] },
    { label: "Features", items: ["Facial swelling", "Arm swelling", "Plethora", "Fixed distended neck veins", "Chest wall veins", "Breathlessness", "Headache on bending"] },
    { label: "Emergency signs", items: ["Stridor", "Hoarse voice", "Confusion", "Syncope"] },
    { label: "Treatment", items: ["Sit upright", "Oxygen", "Dexamethasone", "Stent", "Chemotherapy", "Radiotherapy", "Anticoagulation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Swelling of the face, eyelids and neck, worse in the morning", node: "swelling", presents: ["facial-periorbital-swelling"] },
      { text: "Swollen arms and tight rings or collars", node: "swelling", presents: ["swollen-limb-s"] },
      { text: "Breathlessness, worse lying flat; cough", node: "pressure", presents: ["breathlessness", "cough"] },
      { text: "Headache and fullness in the head on bending forward", node: "swelling", presents: ["headache"] },
      { text: "Hoarse voice or difficulty swallowing", node: "airway", presents: ["hoarseness-and-voice-change"] },
      { text: "Weight loss, haemoptysis or night sweats from the underlying cancer", node: "cause", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Facial plethora or cyanosis, conjunctival suffusion, periorbital oedema", node: "swelling", presents: ["cyanosis"] },
      { text: "Distended neck veins that do not pulsate", node: "veins" },
      { text: "Dilated veins over the upper chest and arms", node: "veins" },
      { text: "Pemberton's sign", node: "veins" },
      { text: "Stridor", node: "airway", presents: ["stridor"] },
      { text: "Drowsiness or confusion", node: "brain" },
    ],
    labs: [
      { text: "Chest X-ray: widened mediastinum or right-sided mass", node: "ct" },
      { text: "Contrast CT chest: compressed or occluded SVC with collaterals", node: "ct", claims: ["CV-SVC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment including airway, conscious level and oxygen saturation",
        shows: {
          beginner: "Whether the swelling is threatening the airway or the brain.",
          student: "Stridor, laryngeal oedema, confusion or haemodynamic compromise identify the minority who need emergency treatment before a full work-up.",
        },
        node: "airway",
        claims: ["CV-SVC-020"],
      },
      { test: "Chest X-ray, FBC, renal function, clotting", shows: "A mediastinal or lung mass, and safety for contrast and procedures.", node: "ct", claims: ["CV-SVC-020"] },
    ],
    confirmatory: [
      { test: "Contrast-enhanced CT of the chest", shows: "Confirms the obstruction, shows its level, any thrombus and the cause, and stages the tumour.", node: "ct", claims: ["CV-SVC-020"] },
    ],
    definitive: [
      { test: "Tissue diagnosis: biopsy of the most accessible site (node, bronchoscopic or CT-guided biopsy)", shows: "Tumour type, which decides between chemotherapy, radiotherapy and other treatment. Tumour markers are added when a germ cell tumour is possible.", node: "cause", claims: ["CV-SVC-020"] },
      { test: "Venography at the time of stenting", shows: "The exact anatomy for endovascular treatment.", node: "block", claims: ["CV-SVC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sit the patient upright, give oxygen if hypoxic, and seek urgent oncology or acute oncology service advice", claims: ["CV-SVC-020"] },
      { action: "Stridor, laryngeal oedema or reduced consciousness: emergency airway assessment with anaesthetic and ENT support, and urgent stenting or radiotherapy", claims: ["CV-SVC-020"] },
    ],
    firstLine: [
      { action: "Dexamethasone is commonly given, with gastric protection, although the evidence for benefit is limited; discuss timing with oncology if lymphoma is possible and no biopsy has been taken", claims: ["CV-SVC-020"] },
      { action: "Endovascular stenting of the SVC for rapid symptom relief in malignant obstruction", claims: ["CV-SVC-001", "CV-SVC-020"] },
    ],
    definitive: [
      { action: "Treat the cancer according to histology: chemotherapy for small cell lung cancer, lymphoma and germ cell tumours; radiotherapy, often with systemic treatment, for non-small cell lung cancer", claims: ["CV-SVC-001", "CV-SVC-020"] },
      { action: "Thrombosis related to a line or device: anticoagulation, removal of the line where possible, and consideration of thrombolysis or stenting", claims: ["CV-SVC-020"] },
    ],
    escalation: [
      { action: "Recurrent obstruction: repeat imaging for stent thrombosis or tumour progression; involve palliative care early for symptom control", claims: ["CV-SVC-020"] },
    ],
  },
  reasoning: [
    { answer: "The SVC returns blood from the head, neck and arms to the right atrium at low pressure." },
    { answer: "A mediastinal mass compresses or invades the vein, or thrombus forms inside it." },
    { answer: "Venous pressure rises above the block, tissues swell, collaterals open, and in severe cases the larynx and brain become oedematous." },
    { answer: "Facial, neck and arm swelling with fixed distended neck veins and chest wall collaterals, worse on lying or bending." },
    { answer: "Angioedema, nephrotic syndrome, heart failure, cardiac tamponade or constrictive pericarditis, hypothyroidism, and upper limb deep vein thrombosis for unilateral swelling." },
    { answer: "Stridor, hoarseness, confusion, syncope or hypotension." },
    { answer: "Relieve the obstruction and treat its cause: stenting gives quick relief, and chemotherapy or radiotherapy is chosen by tumour type." },
    { answer: "A central line or pacemaker suggests thrombosis and anticoagulation; suspected lymphoma makes biopsy before steroids important; airway compromise overrides the wait for histology." },
  ],
  twist: {
    change: "The same swelling develops over a few days in a woman receiving chemotherapy through a long-term central venous catheter, with no mass on CT but thrombus filling the SVC around the catheter tip.",
    consequence: "The cause is catheter-related thrombosis, not tumour compression. She needs anticoagulation and a decision about removing the line, not radiotherapy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the neck veins in superior vena cava obstruction are distended but do not pulsate, and why symptoms are worse on bending forward.",
      prompt: "What normally produces the jugular venous waveform, and what does gravity do?",
      keyPoints: ["Jugular pulsation reflects right atrial pressure changes", "Obstruction disconnects the veins from the atrium", "Pressure is fixed and high above the block", "Bending or lying removes gravitational drainage"],
      model: "The normal jugular waveform is the right atrial pressure transmitted up an open column of blood. An obstructed SVC separates the neck veins from the atrium, so they are full at a constant high pressure with no waveform. Upright posture lets gravity help what drainage remains through collaterals; bending or lying flat removes that help, so venous pressure in the head rises further.",
      rule: "Full but fixed neck veins: blockage, not heart failure.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with known lymphoma has two weeks of facial puffiness, breathlessness on lying flat and distended veins over her chest. Raising her arms above her head makes her face flush and swell.",
      prompt: "What is the diagnosis and what is the sign called?",
      keyPoints: ["Mediastinal malignancy", "Facial swelling worse lying flat", "Chest wall collateral veins", "Pemberton's sign"],
      model: "Superior vena cava obstruction from mediastinal lymphadenopathy. Facial congestion on raising the arms is Pemberton's sign: lifting the arms narrows the thoracic inlet further.",
      answerLabel: "Superior vena cava obstruction",
      rule: "Arms up, face congests: thoracic inlet or SVC obstruction.",
    },
    q3: {
      kind: "investigation",
      stem: "A 62-year-old smoker has facial and arm swelling with fixed distended neck veins. He is comfortable sitting up, speaking normally and has no stridor. A chest X-ray shows a widened mediastinum.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "Contrast-enhanced CT of the chest", why: "Correct. Confirms the obstruction, shows the cause and guides biopsy and stenting." },
        { text: "Echocardiography", why: "Assesses the heart; the neck veins here are fixed, which points to obstruction, not heart failure.", errorType: "discrimination" },
        { text: "Doppler ultrasound of the leg veins", why: "The legs are unaffected and this does not image the SVC.", errorType: "reading" },
        { text: "Sputum cytology and wait for the result", why: "Low yield and delays definitive imaging.", errorType: "sequencing" },
        { text: "Serum C1 esterase inhibitor", why: "A test for hereditary angioedema, which does not cause distended veins.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A stable patient has time for CT and then biopsy before tumour-directed treatment.",
      rule: "Suspected SVCO: contrast CT chest.",
    },
    q4: {
      kind: "management",
      stem: "A man with SVCO from an undiagnosed mediastinal mass develops stridor and becomes drowsy.",
      lead: "Which is the most appropriate approach?",
      options: [
        { text: "Sit him upright, give oxygen, call for airway support and arrange emergency stenting or radiotherapy", why: "Correct. Airway and cerebral oedema make this an emergency in which treatment cannot wait for histology." },
        { text: "Arrange an outpatient CT-guided biopsy next week", why: "Appropriate only for a stable patient.", errorType: "threshold" },
        { text: "Lie him flat with legs raised", why: "Increases venous pressure in the head and worsens oedema.", errorType: "mechanism" },
        { text: "Give a large intravenous fluid bolus through an arm cannula", why: "Adds volume into the obstructed territory without treating the cause.", errorType: "mechanism" },
        { text: "Start a loop diuretic and review in 48 hours", why: "Diuretics have little effect and the airway is at risk now.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Most SVCO is not immediately life-threatening, but stridor and reduced consciousness are the exceptions.",
      rule: "Stridor in SVCO: treat first.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old woman taking an ACE inhibitor has sudden swelling of her lips, tongue and face over one hour. Her neck veins are not distended, her arms are normal and there are no dilated chest wall veins.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Angioedema", why: "Correct. Rapid onset, lip and tongue involvement and no venous signs; ACE inhibitors are a recognised cause." },
        { text: "Superior vena cava obstruction", why: "Develops over days to weeks with venous distension, arm swelling and collaterals.", errorType: "discrimination" },
        { text: "Nephrotic syndrome", why: "Gradual periorbital and dependent oedema with proteinuria.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Slow facial puffiness over months with other features.", errorType: "reading" },
        { text: "Cellulitis of the face", why: "Unilateral, red, hot and tender with fever.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Venous distension and collateral veins separate SVCO from other causes of facial swelling.",
      rule: "Facial swelling: look at the veins.",
    },
  },
  levels: {
    "Mediastinal tumour, enlarged nodes or thrombus": { beginner: "A growth in the chest or a clot" },
    "Superior vena cava is narrowed or blocked": { beginner: "The big vein from the head and arms is blocked" },
    "Venous pressure rises in the head, neck and arms": { beginner: "Blood dams back in the head and arms" },
    "Swollen face, neck and arms; tight collar": { beginner: "Puffy face, neck and arms" },
    "Distended non-pulsatile neck veins, chest wall collaterals": { beginner: "Bulging veins on the neck and chest" },
    "Mass and narrowed vein on contrast CT": { beginner: "A scan shows the blockage and its cause" },
    "Laryngeal oedema and airway compromise": { beginner: "Swelling narrows the airway" },
    "Cerebral oedema": { beginner: "Swelling affects the brain" },
  },
  enquiry: {
    opening: "SVCO was long taught as an emergency needing radiotherapy the same day. Most patients turn out to have more time than that.",
    questions: [
      {
        question: "Is it safe to delay treatment of malignant SVCO until a tissue diagnosis has been obtained?",
        status: "established",
        answer: {
          beginner: "Usually yes. The blockage builds up slowly and the body opens bypass veins, so most people are uncomfortable but not in immediate danger. Knowing the exact type of cancer leads to much better treatment.",
          student: "In the absence of airway compromise, cerebral oedema or haemodynamic instability, obtaining histology first is safe and changes management, because small cell lung cancer, lymphoma and germ cell tumours respond to chemotherapy and may be curable. Treatment given blind can make later biopsy non-diagnostic.",
          advanced: "Symptom duration before presentation is typically weeks, which reflects collateral development. Stenting can relieve symptoms without affecting histology, which is one reason it is used early. How much steroids add is uncertain, as they have not been tested in adequate trials.",
        },
        discriminate: "Stridor, laryngeal oedema, confusion or hypotension identify the patients in whom waiting is not safe.",
        limits: "Evidence comes mainly from case series; there are few randomised comparisons of stenting, radiotherapy and steroids.",
        claims: ["CV-SVC-010", "CV-SVC-020"],
      },
    ],
  },
  sources: [S.ng122, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-SVC-010", text: "Anatomy of the superior vena cava and its collateral routes, malignant and benign causes, the effect of raised venous pressure on the head, neck and arms, posture dependence, fixed distended neck veins and Pemberton's sign, laryngeal and cerebral oedema, and the usual subacute time course. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-SVC-001", text: "NICE NG122: contrast-enhanced CT of the chest, liver, adrenals and lower neck before any biopsy; PET-CT for everyone who could have treatment with curative intent; EBUS-TBNA for paratracheal and peribronchial lesions, sampling enlarged nodes (10 mm or more short axis) in preference to the primary when nodal stage affects treatment; samples adequate for subtyping and molecular markers; spirometry and transfer factor before curative treatment; all cases discussed at the lung cancer MDT, with a lung cancer nurse specialist. Advise stopping smoking as soon as cancer is suspected, without delaying surgery. Lobectomy (open or thoracoscopic) with hilar and mediastinal node sampling for fit people with NSCLC; SABR or sublobar resection for stage 1 to 2a when lobectomy is declined or contraindicated; consider chemoradiotherapy for stage 2 or 3 not suitable for surgery. Limited-stage SCLC: 4 to 6 cycles of cisplatin-based chemotherapy with concurrent twice-daily thoracic radiotherapy if fit, and prophylactic cranial irradiation; extensive-stage: platinum-based chemotherapy up to 6 cycles. Palliation: radiotherapy, pleural drainage and talc pleurodesis, opioids for cough, chemotherapy and radiotherapy or stenting for superior vena cava obstruction, dexamethasone for symptomatic brain metastases, single-fraction radiotherapy for painful bone metastases.", source: "nice-ng122", locator: "Recommendations 1.2.2, 1.2.4, 1.2.8, 1.2.11, 1.2.14, 1.2.17, 1.2.31, 1.2.32, 1.2.34, 1.3.2, 1.3.3, 1.4.9, 1.5.1, 1.5.3, 1.5.5, 1.6.16, 1.10.1, 1.10.2, 1.10.5, 1.11.1, 1.11.2, 1.13.1, 1.15.1, 1.15.2, 1.15.5, 1.15.7, 1.15.8, 1.16.1, 1.17.1", review: "unreviewed" },
    { id: "CV-SVC-020", text: "Assessment of airway and conscious level; chest X-ray and contrast-enhanced CT; tissue diagnosis before tumour-directed treatment in stable patients; upright posture and oxygen; dexamethasone in common use with limited evidence; endovascular stenting; chemotherapy or radiotherapy according to histology; anticoagulation and line removal for thrombosis; emergency treatment for stridor or reduced consciousness. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
