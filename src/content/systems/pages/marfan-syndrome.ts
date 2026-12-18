import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Marfan syndrome. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const marfanSyndrome: TopicPage = {
  slug: "marfan-syndrome",
  vignette: {
    text:
      "A 19-year-old university basketball player attends for a sports medical. He is 198 cm tall with long, thin fingers; his thumb sticks out beyond the edge of his hand when he makes a fist around it, and his thumb and little finger overlap around his wrist. His chest is sunken in the middle, he wears thick glasses for short sight, and his father died suddenly at 41 of 'a burst blood vessel in the chest'. There is a soft early diastolic murmur at the left sternal edge.",
    question: "What links his height, his eyes, his father's death and the murmur?",
    reveal:
      "Marfan syndrome, an autosomal dominant disorder of fibrillin-1, the protein scaffold of elastic fibres. Weak elastic tissue lets the aortic root stretch (causing aortic regurgitation and risk of dissection), loosens the lens ligaments and allows long bones to overgrow. He needs an echocardiogram to measure the aortic root, an eye examination with dilated pupils, genetics referral, and advice to stop competitive and contact sport until assessed. Blood pressure-lowering treatment slows aortic growth and planned root surgery prevents dissection.",
  },
  summary: {
    beginner:
      "Marfan syndrome is an inherited condition in which the body's stretchy connective tissue is weaker than normal. People are often tall and slim with long arms, legs and fingers. The main danger is that the body's largest artery, the aorta, slowly widens and can tear. The lens of the eye can slip out of place. Regular heart scans, blood pressure medicine and a planned operation when the aorta reaches a certain size keep people safe.",
    student:
      "Marfan syndrome is an autosomal dominant connective tissue disorder caused by pathogenic variants in FBN1 (fibrillin-1) on chromosome 15; about a quarter are new mutations. Cardinal features are aortic root dilatation (with aortic regurgitation, dissection and rupture) and ectopia lentis (typically upward lens dislocation). Other features: mitral valve prolapse, tall stature with long limbs (arm span greater than height), arachnodactyly (positive thumb and wrist signs), pectus excavatum or carinatum, scoliosis, joint hypermobility, high-arched palate, flat feet, myopia, retinal detachment, spontaneous pneumothorax, skin striae and dural ectasia. Diagnosis uses the revised Ghent criteria: aortic root size, ectopia lentis, family history, FBN1 variant and a systemic score. Manage with regular echocardiography, a beta-blocker or angiotensin receptor blocker, activity advice, prophylactic aortic root replacement at a threshold diameter, ophthalmology review, pre-pregnancy counselling and family screening.",
    advanced:
      "Fibrillin-1 microfibrils are not only structural: they sequester latent transforming growth factor beta (TGF-beta). Deficient microfibrils are proposed to release excess active TGF-beta, driving matrix degradation and medial degeneration, which motivated trials of angiotensin receptor blockers. Those trials showed benefit comparable to beta-blockers rather than the dramatic effect seen in mouse models, and later work questions whether TGF-beta excess is cause or compensation. The purely mechanical 'weak elastic' model also fails to explain bone overgrowth. Related conditions (Loeys-Dietz syndrome, vascular Ehlers-Danlos syndrome, homocystinuria) overlap clinically but differ in risk and management.",
  },
  normal: {
    beginner: "Connective tissue is the body's scaffolding. Elastic fibres let the aorta stretch with each heartbeat and spring back, and tiny ligaments hold the lens of the eye in place.",
    student:
      "Fibrillin-1 forms extracellular microfibrils that template elastin deposition in the aortic media, form the ciliary zonules suspending the lens, and are present in periosteum, lung and dura. The proximal aorta bears the greatest pulsatile stress and has the highest elastin content.",
    advanced: "Microfibrils bind the large latent TGF-beta complex and regulate its bioavailability, linking matrix structure to growth factor signalling.",
  },
  keyPoints: [
    "Autosomal dominant FBN1 variant: each child of an affected parent has a 1 in 2 chance.",
    "The aorta kills: root dilatation, regurgitation, type A dissection.",
    "Lens dislocation is upward in Marfan syndrome (downward in homocystinuria).",
    "Tall with arm span greater than height, arachnodactyly, pectus deformity, scoliosis.",
    "Echocardiography at diagnosis and regularly; beta-blocker or angiotensin receptor blocker.",
    "Sudden tearing chest or back pain in a person with Marfan syndrome is dissection until proven otherwise.",
  ],
  mechanism: [
    {
      id: "fbn1",
      kind: "trigger",
      label: "Pathogenic FBN1 variant (autosomal dominant)",
      why: {
        beginner: "A fault in one gene, inherited from a parent or arising new, changes a key scaffolding protein.",
        student: "Heterozygous FBN1 variants on chromosome 15; high penetrance with variable expression even within a family; about a quarter are de novo.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "fibrillin",
      kind: "process",
      label: "Defective fibrillin-1 microfibrils",
      from: [{ id: "fbn1", verb: "produces", type: "causes" }],
      why: {
        beginner: "The scaffolding threads that organise elastic tissue are faulty or too few.",
        student: "Abnormal protein interferes with microfibril assembly (dominant negative) or reduces its amount (haploinsufficiency), weakening elastic fibres throughout the body.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "tgf",
      kind: "process",
      label: "Dysregulated TGF-beta signalling and matrix breakdown",
      from: [{ id: "fibrillin", verb: "may release", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The faulty scaffolding may also let loose a growth signal that makes tissue remodel badly.",
        student: "Microfibrils normally hold latent TGF-beta; deficiency is proposed to increase active signalling, with matrix metalloproteinase activity and elastic fibre fragmentation. Whether this is primary or reactive is debated.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "media",
      kind: "process",
      label: "Aortic medial degeneration and progressive root dilatation",
      from: [
        { id: "fibrillin", verb: "weakens the aortic wall, causing", type: "causes" },
        { id: "tgf", verb: "adds to", type: "worsens" },
      ],
      predict: "Which part of the aorta takes the hardest pounding with every heartbeat, and so will stretch first?",
      why: {
        beginner: "The wall of the aorta just above the heart slowly stretches like an over-used balloon.",
        student: "Fragmented elastin and smooth muscle loss ('cystic medial degeneration') at the sinuses of Valsalva. By Laplace's law wall tension rises as diameter increases, so dilatation accelerates.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Echocardiogram: dilated aortic root, mitral valve prolapse",
      from: [{ id: "media", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "A heart ultrasound measures how wide the aorta is and how the valves are working.",
        student: "Aortic root diameter at the sinuses is indexed to body size and age (Z-score). Mitral valve prolapse and regurgitation are common; aortic regurgitation appears as the root stretches.",
      },
      claims: ["GEN-MFS-010", "GEN-MFS-020"],
    },
    {
      id: "skeletal",
      kind: "sign",
      label: "Tall stature, arachnodactyly, pectus deformity, scoliosis",
      from: [{ id: "fibrillin", verb: "allows long-bone overgrowth, seen as", type: "causes" }],
      why: {
        beginner: "Bones grow long and thin: long arms, legs and fingers, a sunken or pigeon chest and a curved spine.",
        student: "Disproportionate long-bone growth (reduced upper to lower segment ratio, arm span greater than height), positive wrist and thumb signs, rib overgrowth, joint laxity, high-arched palate.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "lens",
      kind: "symptom",
      label: "Blurred vision from lens dislocation and myopia",
      from: [{ id: "fibrillin", verb: "weakens the lens zonules, causing", type: "causes" }],
      why: {
        beginner: "The tiny ligaments holding the lens are loose, so the lens slips and vision blurs.",
        student: "Ectopia lentis, typically superotemporal; axial myopia; increased risk of retinal detachment, glaucoma and early cataract.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "dissection",
      kind: "complication",
      label: "Aortic dissection, rupture and aortic regurgitation",
      from: [{ id: "media", verb: "can tear, causing", type: "risk" }],
      why: {
        beginner: "The stretched wall can split, which is life-threatening, or the valve can leak.",
        student: "Intimal tear with type A dissection, tamponade or rupture; risk rises with diameter, rapid growth, family history of dissection, pregnancy and hypertension.",
      },
      claims: ["GEN-MFS-010"],
    },
    {
      id: "other",
      kind: "complication",
      label: "Pneumothorax, dural ectasia and retinal detachment",
      from: [{ id: "fibrillin", verb: "in lung, dura and eye predisposes to", type: "risk" }],
      why: "Apical blebs rupture to cause spontaneous pneumothorax; the lumbosacral dural sac widens and can cause back pain; the long myopic eye is prone to retinal detachment.",
      claims: ["GEN-MFS-010"],
    },
  ],
  mindMap: [
    { label: "Cardiovascular", items: ["Aortic root dilatation", "Aortic dissection", "Aortic regurgitation", "Mitral valve prolapse"] },
    { label: "Eyes", items: ["Upward lens dislocation", "Myopia", "Retinal detachment", "Glaucoma"] },
    { label: "Skeleton", items: ["Tall stature", "Arachnodactyly", "Pectus excavatum or carinatum", "Scoliosis", "High-arched palate", "Hypermobility", "Flat feet"] },
    { label: "Other", items: ["Spontaneous pneumothorax", "Skin striae", "Dural ectasia", "Hernias"] },
    { label: "Look-alikes", items: ["Homocystinuria", "Loeys-Dietz syndrome", "Ehlers-Danlos syndrome", "Klinefelter syndrome", "Familial thoracic aortic aneurysm"] },
    { label: "Management", items: ["Echocardiographic surveillance", "Beta-blocker", "Angiotensin receptor blocker", "Aortic root replacement", "Activity advice", "Pre-pregnancy counselling", "Family screening"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found through family screening or body build", node: "skeletal", presents: ["family-history-of-possible-genetic-disorder"] },
      { text: "Blurred vision or short sight", node: "lens", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Sudden tearing chest or interscapular pain", node: "dissection", presents: ["chest-pain"] },
      { text: "Sudden pleuritic pain and breathlessness", node: "other", presents: ["breathlessness", "pain-on-inspiration"] },
      { text: "Joint pain and back pain", node: "skeletal", presents: ["back-pain"] },
    ],
    signs: [
      { text: "Tall, arm span greater than height, long fingers with positive thumb and wrist signs", node: "skeletal" },
      { text: "Pectus excavatum or carinatum, scoliosis, high-arched palate", node: "skeletal", presents: ["musculoskeletal-deformities"] },
      { text: "Early diastolic murmur of aortic regurgitation; mid-systolic click and late systolic murmur of mitral valve prolapse", node: "echo", presents: ["heart-murmurs"] },
      { text: "Trembling iris (iridodonesis) and displaced lens on slit-lamp examination", node: "lens" },
    ],
    labs: [
      { text: "Echocardiography: aortic root Z-score raised", node: "echo" },
      { text: "FBN1 pathogenic variant on genetic testing", node: "fbn1" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with family history and systemic features",
        shows: {
          beginner: "Body measurements, hand signs, the chest and spine, and the family story raise the suspicion.",
          student: "Systemic score features and a three-generation family history, asking about sudden death, aortic surgery and lens problems.",
        },
        node: "skeletal",
        claims: ["GEN-MFS-010"],
      },
      { test: "Transthoracic echocardiography", shows: "Aortic root diameter at the sinuses of Valsalva, aortic and mitral valve function.", node: "echo", claims: ["GEN-MFS-020"] },
    ],
    confirmatory: [
      { test: "Slit-lamp examination with dilated pupils", shows: "Ectopia lentis, one of the two cardinal features.", node: "lens", claims: ["GEN-MFS-020"] },
      { test: "FBN1 genetic testing through clinical genetics", shows: "Confirms the diagnosis by the revised Ghent criteria, separates look-alike conditions and allows testing of relatives.", node: "fbn1", claims: ["GEN-MFS-020"] },
    ],
    definitive: [
      { test: "CT or MRI angiography of the whole aorta", shows: "Images segments not seen on echocardiography; emergency CT angiography if dissection is suspected.", node: "dissection", claims: ["GEN-MFS-020"] },
      { test: "Plasma homocysteine when features are atypical", shows: "Excludes homocystinuria, which adds learning disability, thrombosis and downward lens dislocation.", node: "lens", claims: ["GEN-MFS-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected aortic dissection: resuscitate, control pain, heart rate and blood pressure, emergency CT angiography and immediate cardiothoracic referral", claims: ["GEN-MFS-020"] },
    ],
    firstLine: [
      { action: "A beta-blocker or an angiotensin receptor blocker to slow aortic root growth, with good blood pressure control", claims: ["GEN-MFS-020"] },
      { action: "Regular echocardiographic surveillance, at least yearly and more often as the root enlarges or grows quickly", claims: ["GEN-MFS-020"] },
      { action: "Advise against contact sports, competitive endurance sport and heavy isometric exercise such as weightlifting; encourage moderate aerobic activity", claims: ["GEN-MFS-020"] },
    ],
    definitive: [
      { action: "Prophylactic aortic root replacement (valve-sparing where possible) once the root reaches the threshold diameter, earlier with rapid growth, family history of dissection or planned pregnancy", claims: ["GEN-MFS-020"] },
      { action: "Ophthalmology and orthopaedic follow-up; correct refractive error; treat lens dislocation and scoliosis when needed", claims: ["GEN-MFS-020"] },
    ],
    escalation: [
      { action: "Pre-pregnancy counselling and joint obstetric-cardiology care: pregnancy raises dissection risk, especially with a dilated root", claims: ["GEN-MFS-020"] },
      { action: "Genetic counselling and cascade screening of first-degree relatives; lifelong aortic imaging after surgery", claims: ["GEN-MFS-020"] },
    ],
  },
  reasoning: [
    { answer: "Fibrillin-1 microfibrils organise elastic fibres in the aorta, suspend the lens and regulate growth factor signalling." },
    { answer: "A dominant FBN1 variant produces defective microfibrils, weakening elastic tissue everywhere." },
    { answer: "The aortic root dilates and may dissect, the lens dislocates, long bones overgrow, and the lungs and dura are fragile." },
    { answer: "A tall, long-limbed person with chest wall deformity, myopia, a murmur or a family history of sudden death; sometimes first as dissection or pneumothorax." },
    { answer: "Homocystinuria, Loeys-Dietz syndrome, Ehlers-Danlos syndromes, Klinefelter syndrome, familial thoracic aortic aneurysm, and constitutional tall stature." },
    { answer: "Sudden severe chest or back pain, syncope, new neurological deficit, sudden breathlessness, or sudden visual loss." },
    { answer: "Reduce stress on the aortic wall, watch its size, and replace the root before it tears; look after eyes and skeleton; screen the family." },
    { answer: "Root size and growth rate, family history of dissection, pregnancy plans and the result of genetic testing change the timing of surgery and surveillance." },
  ],
  twist: {
    change: "The same tall young man with a dislocated lens also has learning disability, a previous deep vein thrombosis, and the lens has slipped downward.",
    consequence: "This suggests homocystinuria, an autosomal recessive metabolic disorder, not Marfan syndrome. Measure plasma homocysteine; treatment is dietary and vitamin-based, and the main risk is thrombosis rather than aortic dissection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the aortic root dilates progressively in Marfan syndrome and why the risk of dissection rises as it does.",
      prompt: "Link fibrillin-1, the aortic media and wall tension.",
      keyPoints: ["Defective fibrillin-1 microfibrils disorganise elastic fibres", "Medial degeneration in the proximal aorta, where pulsatile stress is greatest", "Wall tension rises with diameter (Laplace)", "Dilatation accelerates and the intima can tear"],
      model: "Fibrillin-1 microfibrils scaffold elastic fibres. With defective fibrillin the elastic lamellae of the aortic media fragment, most where pulsatile stress is highest, at the root. As the root widens, wall tension rises for the same pressure, which stretches it further. Eventually the weakened wall tears, allowing blood to dissect through the media.",
      rule: "Weak wall, wider root, more tension, tear.",
    },
    q2: {
      kind: "recognition",
      stem: "A tall 24-year-old woman with long fingers, scoliosis and a previous spontaneous pneumothorax has a mid-systolic click. Her mother had an aortic operation at 38.",
      prompt: "What is the likely diagnosis and the two key examinations to arrange?",
      keyPoints: ["Tall with arachnodactyly and scoliosis", "Pneumothorax and mitral valve prolapse", "Family history of aortic disease", "Echocardiogram and slit-lamp examination"],
      model: "Marfan syndrome. Arrange echocardiography for aortic root size and a dilated slit-lamp examination for ectopia lentis, with genetics referral.",
      answerLabel: "Marfan syndrome",
      rule: "Tall and long-fingered: image the aorta, examine the lens.",
    },
    q3: {
      kind: "investigation",
      stem: "A 17-year-old boy is suspected of having Marfan syndrome on the basis of his build and a father with the condition.",
      lead: "Which investigation is most important for his immediate safety?",
      options: [
        { text: "Transthoracic echocardiogram", why: "Correct. Aortic root diameter determines the risk of dissection and guides treatment and activity advice." },
        { text: "Spinal X-ray", why: "Scoliosis matters but is not life-threatening.", errorType: "application" },
        { text: "Karyotype", why: "Looks for chromosomal disorders such as Klinefelter syndrome; Marfan syndrome is a single-gene disorder.", errorType: "knowledge" },
        { text: "Bone age X-ray", why: "Does not assess the life-threatening complication.", errorType: "application" },
        { text: "Spirometry", why: "Not a priority without respiratory symptoms.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Cardiovascular complications determine prognosis, so the aorta is assessed first.",
      rule: "In Marfan syndrome, the aorta comes first.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old man with Marfan syndrome develops sudden, severe tearing pain between the shoulder blades. Blood pressure is higher in the right arm than the left and there is a new early diastolic murmur.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Emergency CT angiography of the aorta and urgent cardiothoracic referral", why: "Correct. This is acute aortic dissection until proven otherwise." },
        { text: "Thrombolysis for presumed myocardial infarction", why: "Thrombolysis in dissection can be fatal.", errorType: "application" },
        { text: "Outpatient echocardiogram next week", why: "A dangerous delay.", errorType: "threshold" },
        { text: "CT pulmonary angiography only", why: "Pulmonary embolism does not explain the pulse deficit and new aortic regurgitation.", errorType: "discrimination" },
        { text: "Non-steroidal anti-inflammatory drug and discharge", why: "Musculoskeletal pain is a diagnosis of exclusion here.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Tearing pain, pulse or pressure difference and new aortic regurgitation indicate type A dissection.",
      rule: "Marfan plus tearing pain: dissection.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with Marfan syndrome and a normal-sized aortic root asks about the chance of passing it on. Her partner is unaffected.",
      lead: "What is the risk for each child?",
      options: [
        { text: "1 in 2", why: "Correct. Autosomal dominant inheritance: each child has a 50% chance of inheriting the variant." },
        { text: "1 in 4", why: "The risk for a child of two carriers of an autosomal recessive condition.", errorType: "knowledge" },
        { text: "All sons affected, no daughters", why: "FBN1 is autosomal, so sex does not matter.", errorType: "mechanism" },
        { text: "No risk because her aorta is normal", why: "Severity in the parent does not change the chance of transmission.", errorType: "application" },
        { text: "Only if the father is also a carrier", why: "One altered copy from one parent is enough.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Expression varies within families, so a mildly affected parent can have a severely affected child.",
      rule: "Dominant: one in two, either sex.",
    },
  },
  levels: {
    "Pathogenic FBN1 variant (autosomal dominant)": { beginner: "A faulty gene for a scaffolding protein" },
    "Defective fibrillin-1 microfibrils": { beginner: "Faulty threads in the body's elastic tissue" },
    "Dysregulated TGF-beta signalling and matrix breakdown": { beginner: "A growth signal may run too high" },
    "Aortic medial degeneration and progressive root dilatation": { beginner: "The main artery slowly widens above the heart" },
    "Echocardiogram: dilated aortic root, mitral valve prolapse": { beginner: "A heart scan shows a wide aorta and floppy valve" },
    "Tall stature, arachnodactyly, pectus deformity, scoliosis": { beginner: "Tall, long fingers, unusual chest shape, curved spine" },
    "Blurred vision from lens dislocation and myopia": { beginner: "The lens slips and vision blurs" },
    "Aortic dissection, rupture and aortic regurgitation": { beginner: "The aorta can tear or its valve leak" },
    "Pneumothorax, dural ectasia and retinal detachment": { beginner: "Collapsed lung and other fragile tissues" },
  },
  enquiry: {
    opening: "In mice with a Marfan gene fault, a blood pressure tablet that damps down a growth signal almost abolished aortic enlargement. In people the result was more modest.",
    questions: [
      {
        question: "Is the aorta in Marfan syndrome weak because its scaffolding is faulty, or because a growth signal is overactive?",
        status: "debated",
        answer: {
          beginner: "Probably both, and scientists disagree about which matters more. The faulty scaffolding is certain; whether the extra growth signal causes damage or is the body trying to repair it is not settled.",
          student: "The structural model: defective microfibrils make mechanically weak elastic fibres. The signalling model: microfibrils normally sequester latent TGF-beta, and its excess activation drives matrix degradation. Angiotensin receptor blockers, which reduce TGF-beta signalling, slow aortic growth in patients to a similar degree as beta-blockers, not more.",
          advanced: "Mouse studies with losartan suggested near-complete rescue, but human trials found broadly equivalent effects of angiotensin receptor blockers and beta-blockers, and experiments blocking TGF-beta early in mouse models worsened aortic disease, implying a protective role at some stages. Current thinking favours altered mechanosensing by smooth muscle cells with stage-dependent TGF-beta effects.",
        },
        discriminate: "If excess TGF-beta were the primary driver, drugs that lower it should outperform drugs that only lower haemodynamic stress; comparative trials have not shown this.",
        limits: "Trial populations and doses varied, and mouse models carry specific variants that may not represent human disease.",
        claims: ["GEN-MFS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-MFS-010", text: "FBN1 and autosomal dominant inheritance with de novo cases; fibrillin-1 microfibrils and elastic fibre structure; TGF-beta hypothesis and its uncertainty; medial degeneration, Laplace's law and aortic dissection; ocular, skeletal, pulmonary and dural features; revised Ghent criteria in outline; direction of lens dislocation versus homocystinuria; differential diagnoses; evidence comparing angiotensin receptor blockers and beta-blockers in outline. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-MFS-020", text: "Echocardiography at diagnosis and at least yearly; slit-lamp examination; genetic testing and cascade family screening; whole-aorta imaging; beta-blocker or angiotensin receptor blocker; activity restriction; prophylactic aortic root replacement at a threshold diameter with earlier surgery for risk factors; emergency management of dissection; pre-pregnancy counselling and joint care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
