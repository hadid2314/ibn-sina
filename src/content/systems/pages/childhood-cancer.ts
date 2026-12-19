import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Childhood cancer (including retinoblastoma). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked
 * against NICE or other UK guidance. Leukaemia, lymphoma and brain tumours have their own pages.
 */
export const childhoodCancer: TopicPage = {
  slug: "childhood-cancer",
  vignette: {
    text:
      "A 20-month-old boy is brought to his general practitioner because his grandmother noticed that in holiday photographs taken with a flash, his left pupil shines white while the right is red. Over the past month his left eye has also begun to turn inwards. He is otherwise well and developing normally. With an ophthalmoscope held at arm's length, the red reflex is present on the right and absent on the left.",
    question: "What does a white pupil in a flash photograph mean, and why can it not wait?",
    reveal:
      "A white reflex means something pale lies in the path of light at the back of the eye. In a toddler the cause that must not be missed is a tumour of the developing retina. It threatens sight and, if it spreads beyond the eye, life, and it may be the first sign of an inherited tumour-suppressor gene fault. He needs urgent referral to ophthalmology for examination under anaesthesia; treatment at a specialist centre cures the great majority of children.",
  },
  summary: {
    beginner:
      "Cancer in children is rare and differs from cancer in adults. It mostly arises from blood-forming cells, the brain, or leftover embryonic tissue, not from years of exposure to things like tobacco. The first signs often look like ordinary childhood complaints that do not go away: tiredness, bruises, a swollen tummy, lasting headaches, a limp, or a white glow in the pupil. Most children are cured with treatment in specialist centres.",
    student:
      "Childhood cancer is rare; the commonest groups are leukaemia (mainly acute lymphoblastic leukaemia), tumours of the central nervous system and lymphomas, followed by embryonal tumours (neuroblastoma, Wilms tumour or nephroblastoma, retinoblastoma) and bone and soft tissue sarcomas (osteosarcoma, Ewing sarcoma, rhabdomyosarcoma). Presentations follow from marrow failure (pallor, bruising, infection, bone pain), mass effect (abdominal mass, lymphadenopathy, raised intracranial pressure) and tumour-specific signs. Retinoblastoma presents under 5 years with an absent or white red reflex (leukocoria) or squint; it arises from loss of both copies of the RB1 tumour-suppressor gene and may be heritable and bilateral. Suspicion triggers urgent referral; care is delivered by paediatric oncology principal treatment centres with multimodal therapy. Emergencies include febrile neutropenia, tumour lysis syndrome, cord compression and mediastinal mass. Survivors need lifelong follow-up for late effects.",
    advanced:
      "The adult model of cancer as accumulated environmental mutation in epithelium fits children poorly. Childhood tumours carry few mutations and arise in developing tissue, often from a small number of events that block differentiation; some first hits occur before birth. Germline predisposition accounts for a meaningful minority and is probably under-recognised. Symptom-based early detection also works less well than hoped: the interval to diagnosis reflects tumour biology as much as delay, and for several tumours a shorter interval has not been shown to improve survival, although it reduces morbidity such as visual loss.",
  },
  normal: {
    beginner:
      "A child's body grows by cells dividing and then settling into their final jobs. Built-in brakes stop a cell dividing when it should not, and faulty cells are repaired or removed.",
    student:
      "Fetal and early childhood tissues contain rapidly dividing precursor cells (lymphoid progenitors, neuroblasts, nephrogenic and retinal precursors) that normally differentiate and stop dividing. Tumour-suppressor proteins such as the retinoblastoma protein hold the cell cycle at the G1 to S checkpoint, and most cells have two working copies of each such gene.",
    advanced:
      "The window in which a precursor population exists explains the age pattern of each embryonal tumour: once retinal precursors have matured there are no cells left in which retinoblastoma can begin.",
  },
  keyPoints: [
    "Leukaemia, brain tumours and lymphoma are the commonest childhood cancers.",
    "Persistent, unexplained or repeated symptoms and parental concern deserve investigation.",
    "Unexplained petechiae or hepatosplenomegaly: immediate specialist assessment.",
    "Absent or white red reflex, or new squint, in a young child: urgent ophthalmology referral.",
    "A palpable abdominal mass in a child needs very urgent assessment; do not palpate repeatedly.",
    "Fever in a child on chemotherapy is neutropenic sepsis until proven otherwise.",
  ],
  mechanism: [
    {
      id: "hit",
      kind: "trigger",
      label: "Genetic error in a dividing precursor cell",
      why: {
        beginner: "A mistake appears in the instructions of a growing cell. Usually it is chance; sometimes a faulty gene is inherited.",
        student: "Mostly sporadic somatic events, some arising in utero. Predisposition: germline RB1 mutation, Down syndrome (leukaemia), neurofibromatosis, Li-Fraumeni and overgrowth syndromes such as Beckwith-Wiedemann (Wilms tumour); prior radiotherapy or chemotherapy.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "clone",
      kind: "process",
      label: "Cells fail to mature and keep dividing",
      from: [{ id: "hit", verb: "removes a growth brake, so", type: "causes" }],
      predict: "Every cell has two copies of RB1. A child who inherits one faulty copy needs how many further events in a retinal cell, and what does that predict about age and number of tumours?",
      why: {
        beginner: "The cell stays stuck in its young, dividing form and makes more and more copies of itself.",
        student: "Loss of both RB1 alleles (two hits) releases the cell cycle in retinal precursors; in heritable disease the first hit is in every cell, so tumours are earlier, often bilateral and multifocal. Other tumours arise from translocations or amplifications that block differentiation.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "marrow",
      kind: "process",
      label: "Marrow is replaced by malignant cells",
      from: [{ id: "clone", verb: "in leukaemia or by metastasis", type: "causes" }],
      why: {
        beginner: "Cancer cells crowd out the factory that makes normal blood cells.",
        student: "Leukaemic blasts, or marrow metastases from neuroblastoma and other solid tumours, suppress normal haematopoiesis and expand the marrow cavity.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "cytopenia",
      kind: "symptom",
      label: "Pallor, bruising, infections and bone pain",
      from: [{ id: "marrow", verb: "causes", type: "causes" }],
      why: {
        beginner: "Too few red cells cause paleness and tiredness, too few platelets cause bruises and pinpoint spots, too few working white cells let infections in, and the packed marrow aches.",
        student: "Anaemia, thrombocytopenia and neutropenia; bone pain, limp or refusal to walk from marrow expansion or bone tumour.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Abnormal full blood count and film with blasts",
      from: [{ id: "marrow", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A blood test shows low normal cells and sometimes immature cancer cells.",
        student: "Cytopenias with or without a raised white cell count and circulating blasts. A normal count does not exclude a solid tumour.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "mass",
      kind: "sign",
      label: "A mass: abdomen, nodes, bone or soft tissue",
      from: [{ id: "clone", verb: "forms", type: "causes" }],
      why: {
        beginner: "The growing clump of cells can be felt as a lump or swelling.",
        student: "Wilms tumour: smooth flank mass in a well child, sometimes haematuria or hypertension. Neuroblastoma: irregular mass crossing the midline in an unwell child. Lymphoma: firm, non-tender, enlarging nodes. Sarcomas: persistent localised bone pain or swelling.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "leukocoria",
      kind: "sign",
      label: "White pupillary reflex (leukocoria) and squint",
      from: [{ id: "clone", verb: "in the retina produces", type: "causes" }],
      why: {
        beginner: "A pale tumour at the back of the eye reflects light as white instead of red, and an eye that cannot see well drifts.",
        student: "The tumour reflects light in place of the vascular choroid; loss of central vision in that eye disrupts fusion and causes strabismus.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "icp",
      kind: "complication",
      label: "Pressure on vital structures: raised intracranial pressure, cord or airway compression",
      from: [{ id: "mass", verb: "in a confined space causes", type: "risk" }],
      why: {
        beginner: "A lump in the skull, spine or chest squeezes what is next to it.",
        student: "Posterior fossa tumours obstruct cerebrospinal fluid flow: morning headache, vomiting, ataxia, head tilt, and in infants an enlarging head. Paraspinal tumours compress the cord; mediastinal masses compress the airway and superior vena cava.",
      },
      claims: ["PAED-CAN-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Neutropenic sepsis and tumour lysis syndrome",
      from: [
        { id: "marrow", verb: "with chemotherapy leads to risk of", type: "risk" },
        { id: "clone", verb: "when cells die rapidly on treatment risks", type: "risk" },
      ],
      why: {
        beginner: "With almost no infection-fighting cells a fever can be life-threatening. When many cancer cells die at once, their contents can overwhelm the kidneys.",
        student: "Febrile neutropenia needs immediate empirical intravenous antibiotics. Tumour lysis releases potassium, phosphate and urate, causing hyperkalaemia, hyperphosphataemia, hypocalcaemia, hyperuricaemia and acute kidney injury.",
      },
      claims: ["PAED-CAN-010"],
    },
  ],
  mindMap: [
    { label: "Commonest groups", items: ["Acute lymphoblastic leukaemia", "Brain and spinal tumours", "Lymphoma", "Neuroblastoma", "Wilms tumour", "Bone and soft tissue sarcoma", "Retinoblastoma"] },
    { label: "Warning features", items: ["Unexplained bruising or petechiae", "Persistent pallor or fatigue", "Persistent bone pain or limp", "Abdominal mass", "Persistent lymphadenopathy", "Morning headache with vomiting", "Absent red reflex", "Repeated attendance with the same problem"] },
    { label: "Retinoblastoma", items: ["Under 5 years", "Leukocoria", "Squint", "RB1 two-hit loss", "Heritable form bilateral", "Later risk of other cancers", "Screen siblings and offspring"] },
    { label: "Treatment", items: ["Chemotherapy", "Surgery", "Radiotherapy", "Stem cell transplant", "Targeted and immune therapies", "Supportive care"] },
    { label: "Emergencies", items: ["Febrile neutropenia", "Tumour lysis syndrome", "Spinal cord compression", "Mediastinal mass", "Raised intracranial pressure", "Hyperleukocytosis"] },
    { label: "Late effects", items: ["Growth and endocrine problems", "Infertility", "Cardiotoxicity", "Second cancers", "Learning difficulties", "Psychological effects"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and pallor that persist", node: "cytopenia", presents: ["fatigue", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Easy bruising or a pinpoint rash that does not blanch", node: "cytopenia", presents: ["bruising", "purpuric-petechial-rash"], claims: ["PAED-CAN-010"] },
      { text: "Persistent or recurrent fever and infections", node: "cytopenia", presents: ["fever"] },
      { text: "Bone pain, night pain, limp or refusal to walk", node: "cytopenia", presents: ["bone-pain", "limping-child"] },
      { text: "Headache worse in the morning with vomiting; unsteadiness", node: "icp", presents: ["headache", "vomiting", "unsteadiness"] },
      { text: "A parent notices a white pupil in photographs or a new squint", node: "leukocoria", presents: ["loss-of-red-reflex", "squint"], claims: ["PAED-CAN-010"] },
      { text: "Weight loss, night sweats", node: "clone", presents: ["weight-loss", "night-sweats"] },
    ],
    signs: [
      { text: "Abdominal mass or distension", node: "mass", presents: ["abdominal-mass", "abdominal-distension"] },
      { text: "Hepatosplenomegaly", node: "marrow", presents: ["organomegaly"] },
      { text: "Firm, non-tender, enlarging lymph nodes, especially supraclavicular", node: "mass", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Absent or white red reflex", node: "leukocoria", presents: ["loss-of-red-reflex"] },
      { text: "Papilloedema, ataxia, head tilt, new focal neurology", node: "icp" },
    ],
    labs: [
      { text: "Anaemia, thrombocytopenia, neutropenia or blasts on the blood film", node: "film" },
      { text: "Raised urate, potassium and phosphate with low calcium in tumour lysis", node: "sepsis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history, examination including abdomen, nodes, skin, neurology and red reflexes; take parental concern seriously",
        shows: {
          beginner: "Cancer is rare, so the clue is often a pattern: a symptom that persists, keeps returning or does not fit a simple illness.",
          student: "Persistent or unexplained symptoms, and three or more attendances with the same unresolved problem, should prompt investigation or referral.",
        },
        node: "mass",
        claims: ["PAED-CAN-001", "PAED-CAN-020"],
      },
      { test: "Very urgent full blood count and blood film for unexplained pallor, persistent fatigue, fever, infection, bruising, bleeding, bone pain or generalised lymphadenopathy", shows: "Cytopenias or blasts suggest leukaemia and need same-day specialist discussion.", node: "film", claims: ["PAED-CAN-001"] },
      { test: "Red reflex examination", shows: "An absent or white reflex needs ophthalmology assessment on the suspected cancer pathway for retinoblastoma (also cataract and other causes).", node: "leukocoria", claims: ["PAED-CAN-001"] },
    ],
    confirmatory: [
      { test: "Imaging directed by the presentation: abdominal ultrasound for a mass, MRI of the brain for suspected tumour, X-ray for persistent localised bone pain, chest X-ray for suspected lymphoma or leukaemia", shows: "Locates the tumour and reveals a mediastinal mass before any sedation or anaesthetic.", node: "mass", claims: ["PAED-CAN-020"] },
      { test: "Tumour markers where relevant: urinary catecholamine metabolites (neuroblastoma), alpha-fetoprotein and beta-hCG (germ cell and liver tumours)", shows: "Support the diagnosis and track response.", node: "clone", claims: ["PAED-CAN-020"] },
    ],
    definitive: [
      { test: "Tissue diagnosis at a specialist centre: bone marrow aspirate with immunophenotyping and cytogenetics, or tumour biopsy with molecular testing, plus staging", shows: "Defines the tumour type and risk group that set treatment. Retinoblastoma is the exception: it is diagnosed by examination under anaesthesia and imaging, not biopsy, to avoid seeding tumour outside the eye.", node: "clone", claims: ["PAED-CAN-020"] },
      { test: "Genetic testing and counselling in retinoblastoma and other suspected predisposition syndromes", shows: "Identifies heritable disease, guiding surveillance of the other eye, siblings and future children.", node: "hit", claims: ["PAED-CAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unexplained petechiae or hepatosplenomegaly: immediate specialist assessment for leukaemia. Palpable abdominal mass or unexplained enlarged abdominal organ: very urgent referral (seen within 48 hours) for neuroblastoma or Wilms tumour. Absent red reflex: ophthalmology referral on the suspected cancer pathway. Suspected brain tumour: urgent referral", claims: ["PAED-CAN-001", "PAED-CAN-020"] },
      { action: "Fever or an unwell child on chemotherapy: treat as neutropenic sepsis with immediate empirical intravenous broad-spectrum antibiotics after cultures, without waiting for the blood count", claims: ["PAED-CAN-002"] },
    ],
    firstLine: [
      { action: "Treatment in a paediatric oncology principal treatment centre by a multidisciplinary team, usually within a national protocol or clinical trial: chemotherapy, surgery and radiotherapy in combinations set by tumour type and risk group", claims: ["PAED-CAN-020"] },
      { action: "Supportive care: central venous access, antiemetics, nutrition, blood product support, infection prophylaxis, avoidance of live vaccines during treatment, pain control and fertility preservation where possible", claims: ["PAED-CAN-020"] },
      { action: "Support for the child and family: honest age-appropriate explanation, play specialists, psychology, schooling and social support", claims: ["PAED-CAN-020"] },
    ],
    definitive: [
      { action: "Retinoblastoma: specialist treatment aimed first at saving life, then the eye and vision, using chemotherapy (systemic or delivered to the eye), focal laser or cryotherapy, and removal of the eye (enucleation) for advanced disease; long-term surveillance and genetic counselling", claims: ["PAED-CAN-020"] },
      { action: "After treatment: lifelong follow-up for late effects on growth, endocrine function, fertility, heart, learning and the risk of second cancers", claims: ["PAED-CAN-020"] },
    ],
    escalation: [
      { action: "Oncological emergencies: tumour lysis syndrome (hyperhydration, urate-lowering treatment, correction of electrolytes, renal support), spinal cord compression (urgent MRI and specialist treatment), mediastinal mass (avoid sedation and lying flat; senior anaesthetic input), raised intracranial pressure (neurosurgical referral)", claims: ["PAED-CAN-020"] },
      { action: "Relapsed or refractory disease: stem cell transplantation, targeted or immune therapies or trials; palliative care teams are involved early and alongside active treatment when cure is uncertain", claims: ["PAED-CAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Precursor cells in growing tissue divide, then mature and stop, held in check by tumour-suppressor genes present in two copies." },
    { answer: "A small number of genetic events in a precursor cell, sometimes with one inherited, block maturation and release division." },
    { answer: "The clone replaces marrow, forms masses that press on neighbouring structures, and spreads; treatment adds marrow suppression and tumour lysis." },
    { answer: "Persistent pallor, bruising, infection or bone pain; a mass; morning headache and vomiting; or a white pupil or squint in a toddler." },
    { answer: "Viral illness, immune thrombocytopenia, iron deficiency, reactive lymph nodes, constipation, migraine, juvenile idiopathic arthritis, osteomyelitis; for leukocoria, cataract and Coats disease." },
    { answer: "Petechiae or hepatosplenomegaly, abdominal mass, signs of raised intracranial pressure, cord compression, stridor or facial swelling, and fever during chemotherapy." },
    { answer: "Refer on suspicion, confirm by tissue or specialist examination, stage, then treat by risk group in a specialist centre with strong supportive care." },
    { answer: "Tumour type, stage and molecular risk group, a heritable syndrome, response to initial treatment and relapse each alter intensity and follow-up." },
  ],
  twist: {
    change: "The white reflex is found in both eyes of a 7-month-old whose father lost an eye to a tumour in infancy.",
    consequence: "Bilateral disease with a family history indicates a germline RB1 mutation. Every cell carries the first hit, so both eyes need treatment and surveillance, relatives need genetic testing, and the child has a lifelong raised risk of other cancers such as osteosarcoma.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why heritable retinoblastoma tends to present earlier and in both eyes, while the sporadic form is later and in one eye.",
      prompt: "Count the events needed in a single retinal cell in each case.",
      keyPoints: ["RB1 is a tumour-suppressor gene; both copies must be lost", "Heritable: first hit is germline, present in every retinal cell", "Only one further somatic hit needed, so multiple cells affected early", "Sporadic: two hits in the same cell is rare, so single and later"],
      model: "The retinoblastoma protein restrains the cell cycle, and a tumour begins only when both RB1 copies are lost in a retinal precursor. In heritable disease one faulty copy is in every cell, so a single further mutation suffices; this happens in several cells and in both eyes at a young age. In sporadic disease both events must occur by chance in the same cell, which is rare, so there is usually one tumour in one eye, presenting later.",
      rule: "Two hits; inheriting the first makes the second likely.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old has had three weeks of tiredness and leg pain that wakes him at night. He is pale with scattered petechiae and his spleen is palpable.",
      prompt: "What is the likely diagnosis and how quickly should he be seen?",
      keyPoints: ["Pallor, petechiae and bone pain: marrow failure", "Splenomegaly: infiltration", "Acute leukaemia most likely", "Immediate specialist assessment"],
      model: "Marrow failure with organ infiltration suggests acute leukaemia. Unexplained petechiae or hepatosplenomegaly in a child need immediate specialist assessment, with a full blood count and film the same day.",
      answerLabel: "Acute leukaemia; immediate assessment",
      rule: "Petechiae plus a spleen: same day.",
    },
    q3: {
      kind: "discrimination",
      stem: "A well 3-year-old has a large, smooth, firm mass in the left flank found by her mother at bath time. It does not cross the midline. Her blood pressure is raised and urine dipstick shows blood.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Wilms tumour (nephroblastoma)", why: "Correct. A flank mass in a well preschool child, with haematuria or hypertension, is typical." },
        { text: "Neuroblastoma", why: "More often an unwell child with an irregular mass that may cross the midline, bone pain or periorbital bruising.", errorType: "discrimination" },
        { text: "Constipation", why: "A faecal mass is indentable and central or left iliac; it does not explain haematuria and hypertension.", errorType: "reading" },
        { text: "Hepatoblastoma", why: "A liver tumour presents with a right upper quadrant mass.", errorType: "knowledge" },
        { text: "Splenomegaly from leukaemia", why: "The spleen enlarges towards the right iliac fossa with a notch, and the child is usually pale and bruised.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Wilms tumour arises from embryonal kidney tissue. The child needs very urgent paediatric assessment and imaging.",
      rule: "Well child, flank mass, haematuria: Wilms.",
    },
    q4: {
      kind: "management",
      stem: "A 6-year-old receiving chemotherapy for leukaemia has a temperature of 38.6 degrees Celsius at home. She looks well. Her last chemotherapy was 8 days ago.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Immediate hospital assessment and intravenous broad-spectrum antibiotics", why: "Correct. Fever during chemotherapy is treated as neutropenic sepsis without waiting for results." },
        { text: "Paracetamol and review by the general practitioner tomorrow", why: "A neutropenic child can deteriorate within hours; appearance is falsely reassuring.", errorType: "application" },
        { text: "Oral amoxicillin at home", why: "Inadequate cover and no monitoring for sepsis.", errorType: "knowledge" },
        { text: "Arrange a full blood count and treat only if the neutrophils are low", why: "Antibiotics should not wait for the count.", errorType: "sequencing" },
        { text: "Give the next chemotherapy cycle early", why: "Would deepen marrow suppression.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "With few neutrophils the usual signs of infection are blunted and progression to shock is fast.",
      rule: "Fever on chemotherapy: antibiotics now.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "At a 6 to 8 week check a baby's red reflex is clearly present on the right and absent on the left.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to ophthalmology", why: "Correct. An absent reflex may be congenital cataract or retinoblastoma; both need prompt specialist assessment." },
        { text: "Repeat the examination at the 1-year review", why: "Delay risks permanent visual loss and tumour spread.", errorType: "threshold" },
        { text: "Refer to an orthoptist for patching", why: "Treats amblyopia without finding the cause.", errorType: "sequencing" },
        { text: "Arrange a biopsy of the eye", why: "Biopsy is avoided in suspected retinoblastoma because of the risk of seeding.", errorType: "knowledge" },
        { text: "Reassure, as red reflexes are unreliable in infants", why: "A clear asymmetry is a significant finding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The red reflex test exists to detect cataract and retinoblastoma early; an abnormal result is acted on, not watched.",
      rule: "No red reflex: refer urgently.",
    },
  },
  levels: {
    "Genetic error in a dividing precursor cell": { beginner: "A mistake in a growing cell's instructions" },
    "Cells fail to mature and keep dividing": { beginner: "The cell keeps copying itself" },
    "Marrow is replaced by malignant cells": { beginner: "Cancer cells crowd the bone marrow" },
    "Pallor, bruising, infections and bone pain": { beginner: "Pale, bruised, infections, sore bones" },
    "Abnormal full blood count and film with blasts": { beginner: "Blood test shows abnormal cells" },
    "A mass: abdomen, nodes, bone or soft tissue": { beginner: "A lump can be felt" },
    "White pupillary reflex (leukocoria) and squint": { beginner: "White glow in the pupil, turning eye" },
    "Pressure on vital structures: raised intracranial pressure, cord or airway compression": { beginner: "The lump presses on brain, spine or airway" },
    "Neutropenic sepsis and tumour lysis syndrome": { beginner: "Dangerous infections and chemical upsets" },
  },
  enquiry: {
    opening: "Adults mostly get cancers of lining tissues after decades of exposure. Children get different cancers, in different tissues, after almost no time at all.",
    questions: [
      {
        question: "Why do children develop cancer when they have had so little time to accumulate mutations?",
        status: "emerging",
        answer: {
          beginner: "Children's cancers seem to start in cells that are still building the body. These cells are already dividing fast, so only one or two mistakes may be enough to tip them over, and some of those mistakes happen before birth.",
          student: "Childhood tumours generally carry far fewer mutations than adult carcinomas. They arise in precursor cells whose normal programme is rapid division, so a small number of events that block differentiation, such as loss of RB1 or a fusion gene, can be sufficient. For some leukaemias the initiating change has been shown to be present at birth, with a later second event needed. An inherited predisposition is found in a minority.",
          advanced: "What supplies the later events is less clear. For common acute lymphoblastic leukaemia, an abnormal response to infection after limited early immune stimulation has been proposed as the promoter; the idea is supported by epidemiology but is not proven and does not apply to other tumours. For most childhood cancers no environmental cause is established.",
        },
        discriminate: "If first hits are prenatal, the tumour-specific change should be detectable in stored newborn blood spots of children who later develop the disease, and in some healthy children who never do.",
        limits: "Rarity makes large studies difficult, the fraction with germline predisposition is still being defined, and prenatal initiation has been shown for only some tumour types.",
        claims: ["PAED-CAN-010"],
      },
    ],
  },
  sources: [S.cg151, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-CAN-010", text: "Relative frequency of childhood cancers, origin in precursor cells with few genetic events, predisposition syndromes, the two-hit model of RB1 loss in retinoblastoma with heritable and sporadic forms, marrow replacement and cytopenias, mass effects of Wilms tumour, neuroblastoma, lymphoma, sarcoma and brain tumours, leukocoria and squint, tumour lysis and neutropenic sepsis, late effects, and hypotheses on prenatal initiation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-CAN-001", text: "NICE NG12 (updated April 2026): refer children and young people with unexplained petechiae or hepatosplenomegaly for immediate specialist assessment for leukaemia, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever or persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding. Consider very urgent referral (within 48 hours) for a palpable abdominal mass or unexplained enlarged abdominal organ (neuroblastoma, Wilms tumour; also unexplained visible haematuria for Wilms tumour), and for X-ray findings suggesting bone sarcoma. Consider a suspected cancer pathway referral to ophthalmology for an absent red reflex. Take parents' and carers' persistent concern into account when deciding to refer.", source: "nice-ng12", locator: "Recommendations 1.10.2, 1.10.3, 1.11.2, 1.12.1 to 1.12.3 and 1.13.1", review: "unreviewed" },
    { id: "PAED-CAN-002", text: "NICE CG151: suspect neutropenic sepsis in anyone having anticancer treatment who becomes unwell and refer immediately. Treat it as an acute medical emergency and offer empirical antibiotics immediately: piperacillin with tazobactam monotherapy, with no aminoglycoside and no empirical glycopeptide (even with a central line) unless there are specific indications, and do not remove the central line as part of initial management. Initial assessment: history, examination, full blood count, kidney and liver function with albumin, CRP, lactate and blood culture (plus a peripheral culture if there is a central line, and urinalysis in children under 5); no chest X-ray unless clinically indicated. Confirm the diagnosis when neutrophils are 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis. Assess risk within 24 hours with a validated score and consider outpatient antibiotics for low-risk patients. Offer adults expected to become significantly neutropenic on chemotherapy fluoroquinolone prophylaxis (ciprofloxacin is the licensed option; see MHRA fluoroquinolone warnings); do not routinely offer G-CSF for prevention. Give everyone on anticancer treatment written and oral information and 24-hour contact details.", source: "nice-cg151", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "PAED-CAN-020", text: "Urgent referral for suspected brain tumour; weight given to repeat attendance; directed imaging, tumour markers, tissue diagnosis and staging, no biopsy in retinoblastoma, genetic testing; treatment in principal treatment centres; supportive care; immediate antibiotics for febrile neutropenia; management of oncological emergencies; late-effects follow-up and palliative care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
