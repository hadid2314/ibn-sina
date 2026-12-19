import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Limb weakness (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const limbWeakness: TopicPage = {
  slug: "limb-weakness",
  vignette: {
    text:
      "A 71-year-old man with atrial fibrillation who stopped his anticoagulant a month ago is brought in by ambulance. Forty minutes ago his right arm and leg suddenly became weak while he was eating breakfast, and his words became muddled. His right face droops, he cannot lift his right arm against gravity, and his capillary glucose is 6.2 mmol/L.",
    question: "What is the likely cause of his weakness, and what should happen first?",
    reveal:
      "Sudden one-sided weakness of face, arm and leg with language disturbance points to an acute stroke in the left cerebral hemisphere, probably embolic from atrial fibrillation. Glucose has been checked to exclude a mimic. He needs immediate assessment by the stroke team and an urgent CT head to exclude haemorrhage, because if he is within the time window for thrombolysis (4.5 hours from onset) or eligible for thrombectomy, every minute counts.",
  },
  summary: {
    beginner:
      "Moving a limb needs a chain to work: the brain sends a signal down the spinal cord to a nerve, which tells the muscle to contract. Weakness can come from any link. A stroke affects one side of the body suddenly. Pressure on the spinal cord weakens both legs. Damaged nerves cause floppy weakness, and muscle or chemical problems cause weakness of the muscles near the body's trunk.",
    student:
      "First decide upper motor neurone (UMN: increased tone, brisk reflexes, upgoing plantar, pyramidal pattern) versus lower motor neurone (LMN: wasting, fasciculation, reduced tone and reflexes), then localise by pattern. Hemiparesis: stroke, tumour, demyelination, Todd paresis, hypoglycaemia (mimic). Paraparesis: spinal cord compression (metastases, disc, abscess, haematoma), transverse myelitis, cauda equina. Ascending flaccid weakness: Guillain-Barré syndrome. Fatigable weakness: myasthenia gravis. Proximal symmetrical weakness: myopathy, polymyositis, hypokalaemia, hypothyroidism, steroids. Mixed UMN and LMN signs: motor neurone disease. Isolated limb: mononeuropathy or radiculopathy.",
    advanced:
      "Acute UMN lesions often cause flaccid weakness and areflexia at first (spinal or cerebral shock), so early tone and reflexes can mislead; the pattern of weakness and the time course matter more. Weakness with no anatomical pattern and positive signs of inconsistency (Hoover sign) suggests a functional disorder, which is common and diagnosable on positive features rather than by excluding everything else.",
  },
  normal: {
    beginner: "A signal starts in the brain, runs down the spinal cord, jumps to a nerve and then to the muscle, which contracts.",
    student:
      "Upper motor neurones run from the motor cortex through the internal capsule and corticospinal tracts (crossing in the medulla) to anterior horn cells; lower motor neurones run from the anterior horn through roots and peripheral nerves to the neuromuscular junction and muscle.",
    advanced: "Pyramidal weakness preferentially affects upper limb extensors and lower limb flexors, because antigravity muscles keep relatively more extrapyramidal and brainstem input.",
  },
  keyPoints: [
    "Sudden unilateral weakness: stroke until proven otherwise; check glucose, urgent CT, call the stroke team.",
    "Bilateral leg weakness with back pain, sensory level or sphincter disturbance: spinal cord compression; urgent MRI.",
    "Ascending flaccid weakness with absent reflexes: Guillain-Barré syndrome; monitor vital capacity.",
    "Fatigable weakness with ptosis or double vision: myasthenia gravis.",
    "Proximal weakness: check potassium, creatine kinase, thyroid function and medicines.",
  ],
  mechanism: [
    {
      id: "pathway",
      kind: "trigger",
      label: "Motor pathway from cortex to muscle",
      why: {
        beginner: "Brain, spinal cord, nerve, junction and muscle must all work for a limb to move.",
        student: "Upper motor neurone (cortex to anterior horn) and lower motor neurone (anterior horn to muscle) form a chain; the site of failure sets the pattern.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Cerebral lesion interrupts corticospinal fibres",
      from: [{ id: "pathway", verb: "is cut in the brain by", type: "causes" }],
      predict: "A lesion in the left internal capsule: which side is weak, and will the face be involved?",
      why: {
        beginner: "A stroke or growth on one side of the brain stops signals to the opposite side of the body.",
        student: "Ischaemic or haemorrhagic stroke, tumour, abscess, demyelination; fibres cross in the medulla so weakness is contralateral.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "hemi",
      kind: "sign",
      label: "Contralateral hemiparesis with UMN signs",
      from: [{ id: "brain", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Weakness of the face, arm and leg on one side, often with speech or vision problems.",
        student: "Pyramidal pattern, brisk reflexes and extensor plantar (may be flaccid early); cortical signs such as aphasia or neglect localise to the hemisphere.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "cord",
      kind: "process",
      label: "Spinal cord compression or inflammation",
      from: [{ id: "pathway", verb: "is interrupted in the spine by", type: "causes" }],
      why: {
        beginner: "Cancer in the spine, a slipped disc, an abscess or inflammation squeezes the spinal cord.",
        student: "Metastatic spinal cord compression (breast, lung, prostate, kidney, myeloma), disc prolapse, epidural abscess or haematoma, transverse myelitis.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "para",
      kind: "sign",
      label: "Bilateral leg weakness, sensory level, sphincter disturbance",
      from: [{ id: "cord", verb: "produces", type: "causes" }],
      why: {
        beginner: "Both legs become weak and numb up to a level on the body, with problems passing urine.",
        student: "Back pain often precedes weakness; sensory level, urinary retention, UMN signs below the level. Delay risks permanent paraplegia.",
      },
      claims: ["NEP-LWK-010", "NEP-LWK-020"],
    },
    {
      id: "nerve",
      kind: "process",
      label: "Peripheral nerve demyelination",
      from: [{ id: "pathway", verb: "fails at the nerves in", type: "causes" }],
      why: {
        beginner: "The body's immune system attacks the coating of the nerves, often after an infection.",
        student: "Guillain-Barré syndrome: post-infectious (for example Campylobacter) immune attack on peripheral nerve myelin; ascending symmetrical flaccid weakness with areflexia and little sensory loss.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "resp",
      kind: "complication",
      label: "Neuromuscular respiratory failure",
      from: [{ id: "nerve", verb: "if it reaches the diaphragm causes", type: "risk" }],
      why: {
        beginner: "If the breathing muscles become weak, the person cannot breathe enough, often before they look distressed.",
        student: "Falling forced vital capacity is the warning; oxygen saturation falls late. Also seen in myasthenic crisis.",
      },
      claims: ["NEP-LWK-010", "NEP-LWK-020"],
    },
    {
      id: "muscle",
      kind: "process",
      label: "Junction or muscle failure",
      from: [{ id: "pathway", verb: "fails at the end organ in", type: "causes" }],
      why: {
        beginner: "The message reaches the muscle but the muscle cannot respond properly.",
        student: "Myasthenia gravis (acetylcholine receptor antibodies, fatigable), myopathy and myositis, hypokalaemia, hypothyroidism, steroid myopathy; usually proximal and symmetrical.",
      },
      claims: ["NEP-LWK-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low potassium, raised creatine kinase or antibodies",
      from: [{ id: "muscle", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show low salts, muscle damage or the antibody that blocks the nerve-muscle junction.",
        student: "Potassium, calcium, magnesium, creatine kinase, thyroid function, acetylcholine receptor antibodies.",
      },
      claims: ["NEP-LWK-010", "NEP-LWK-020"],
    },
  ],
  mindMap: [
    { label: "Brain", items: ["Ischaemic stroke", "Intracerebral haemorrhage", "Tumour or abscess", "Multiple sclerosis", "Todd paresis", "Hypoglycaemia (mimic)"] },
    { label: "Spinal cord and roots", items: ["Metastatic cord compression", "Disc prolapse", "Epidural abscess", "Transverse myelitis", "Cauda equina syndrome"] },
    { label: "Nerve and anterior horn", items: ["Guillain-Barré syndrome", "Motor neurone disease", "Mononeuropathy (radial, common peroneal)", "Radiculopathy"] },
    { label: "Junction and muscle", items: ["Myasthenia gravis", "Myositis", "Hypokalaemia", "Hypothyroidism", "Steroid or statin myopathy"] },
    { label: "Red flags", items: ["Sudden onset", "Sensory level or sphincter loss", "Rising weakness or breathlessness", "Known cancer with back pain", "Fever with back pain"] },
    { label: "Key tests", items: ["Capillary glucose", "CT head", "MRI whole spine", "Forced vital capacity", "Electrolytes and creatine kinase", "Nerve conduction studies"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset: sudden (vascular), over days (inflammatory, compressive) or months (degenerative)", node: "pathway", claims: ["NEP-LWK-010"] },
      { text: "Distribution: one side, both legs, proximal, distal, a single limb", node: "pathway" },
      { text: "Speech or face involvement", node: "hemi", presents: ["speech-and-language-problems", "facial-weakness"] },
      { text: "Back pain, numbness and bladder or bowel problems", node: "para", presents: ["back-pain", "altered-sensation-numbness-and-tingling", "urinary-symptoms"] },
      { text: "Recent diarrhoea or respiratory infection; breathlessness", node: "nerve", presents: ["breathlessness"] },
      { text: "Weakness worse at the end of the day, droopy eyelids, double vision", node: "muscle", presents: ["ptosis", "diplopia", "neuromuscular-weakness"] },
    ],
    signs: [
      { text: "UMN signs: increased tone, brisk reflexes, upgoing plantar", node: "hemi" },
      { text: "Sensory level and palpable bladder", node: "para" },
      { text: "LMN signs: flaccid, areflexic, wasting, fasciculation", node: "nerve", presents: ["fasciculation"] },
      { text: "Proximal weakness with normal reflexes and sensation", node: "muscle" },
    ],
    labs: [
      { text: "Capillary glucose (hypoglycaemia mimics stroke)", node: "brain" },
      { text: "Potassium, creatine kinase, thyroid function, acetylcholine receptor antibodies", node: "bloods" },
      { text: "Forced vital capacity in neuromuscular weakness", node: "resp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose, observations and a focused neurological examination",
        shows: {
          beginner: "Rules out low sugar and works out where in the chain the problem is.",
          student: "UMN or LMN signs, pattern of weakness, sensory level and sphincter function localise the lesion.",
        },
        node: "pathway",
        claims: ["NEP-LWK-020"],
      },
      { test: "Electrolytes including potassium, calcium and magnesium; creatine kinase; thyroid function", shows: "Metabolic and muscle causes.", node: "bloods", claims: ["NEP-LWK-020"] },
    ],
    confirmatory: [
      { test: "Urgent CT head (with CT angiography if thrombectomy is considered) for suspected stroke", shows: "Excludes haemorrhage before thrombolysis; shows large-vessel occlusion.", node: "brain", claims: ["NEP-LWK-001", "NEP-LWK-020"] },
      { test: "Urgent MRI whole spine for suspected cord compression", shows: "Level and cause of compression.", node: "cord", claims: ["NEP-LWK-002", "NEP-LWK-020"] },
      { test: "Serial forced vital capacity", shows: "Respiratory muscle weakness in Guillain-Barré syndrome or myasthenia.", node: "resp", claims: ["NEP-LWK-020"] },
    ],
    definitive: [
      { test: "Nerve conduction studies and electromyography; lumbar puncture; acetylcholine receptor antibodies", shows: "Demyelinating neuropathy with raised CSF protein in Guillain-Barré; neuromuscular junction disorders; myopathy.", node: "nerve", claims: ["NEP-LWK-003", "NEP-LWK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected stroke: treat hypoglycaemia if present, urgent CT and stroke team; thrombolysis within 4.5 hours of onset and thrombectomy for eligible patients", claims: ["NEP-LWK-001", "NEP-LWK-020"] },
      { action: "Suspected metastatic cord compression: lie flat if pain or instability, high-dose dexamethasone, urgent MRI and oncology or spinal surgical referral", claims: ["NEP-LWK-002", "NEP-LWK-020"] },
    ],
    firstLine: [
      { action: "Guillain-Barré syndrome: admit, monitor vital capacity, swallow and autonomic function; intravenous immunoglobulin or plasma exchange; thromboprophylaxis", claims: ["NEP-LWK-020"] },
      { action: "Correct hypokalaemia and other metabolic causes; stop causative medicines", claims: ["NEP-LWK-020"] },
    ],
    definitive: [
      { action: "Treat the cause: stroke unit care and secondary prevention; radiotherapy or surgery for cord compression; immunotherapy for myasthenia or myositis", claims: ["NEP-LWK-020"] },
      { action: "Rehabilitation: physiotherapy, occupational therapy and speech and language therapy", claims: ["NEP-LWK-020"] },
    ],
    escalation: [
      { action: "Falling vital capacity, weak cough or swallow, or rising carbon dioxide: early critical care review for ventilation", claims: ["NEP-LWK-020"] },
    ],
  },
  reasoning: [
    { answer: "Movement needs an intact chain: motor cortex, corticospinal tract, anterior horn cell, nerve, neuromuscular junction and muscle." },
    { answer: "A lesion anywhere in the chain blocks the signal: vascular, compressive, inflammatory, degenerative or metabolic." },
    { answer: "UMN lesions give spastic pyramidal weakness; LMN lesions give flaccid wasted weakness; junction and muscle disease give fatigable or proximal weakness. Some threaten breathing or permanent paralysis." },
    { answer: "Hemiparesis, paraparesis with sensory level, ascending flaccid weakness, fatigable ptosis or proximal weakness." },
    { answer: "Commonest: stroke, mononeuropathy, radiculopathy, functional weakness. Most dangerous: stroke, cord compression, Guillain-Barré syndrome, myasthenic crisis, hypokalaemia." },
    { answer: "Sudden onset, back pain with sensory level or sphincter loss, rising weakness, breathlessness or weak cough, known cancer." },
    { answer: "Check glucose, localise with UMN or LMN signs and the pattern, image the right place urgently, protect breathing, and treat time-critical causes." },
    { answer: "Time from onset (thrombolysis window), cancer history, falling vital capacity and the presence of a sensory level change the plan." },
  ],
  twist: {
    change: "Instead, a 63-year-old woman with breast cancer has had worsening thoracic back pain for three weeks and now has heavy legs, numbness below the umbilicus and difficulty passing urine.",
    consequence: "This is metastatic spinal cord compression: high-dose dexamethasone, urgent MRI of the whole spine and same-day oncology and spinal referral to preserve walking.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a right internal capsule infarct weakens the left face, arm and leg, while Guillain-Barré syndrome weakens both legs symmetrically with absent reflexes.",
      prompt: "Where is each lesion in the motor chain?",
      keyPoints: ["Internal capsule carries densely packed corticospinal fibres", "Fibres cross in the medulla, so weakness is contralateral", "Guillain-Barré affects peripheral nerves", "Longest nerves fail first; loss of reflex arc gives areflexia"],
      model: "The internal capsule packs face, arm and leg fibres closely, so a small infarct weakens the whole of the opposite side above the decussation. Guillain-Barré attacks peripheral nerve myelin, so weakness is symmetrical, starts in the longest nerves (legs) and the reflex arc is broken, giving areflexia.",
      rule: "Localise first: UMN or LMN, then pattern.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man has weakness rising from his feet to his thighs over four days, two weeks after diarrhoea. Reflexes are absent. He feels slightly breathless.",
      prompt: "What is the dangerous complication and how do you monitor for it?",
      keyPoints: ["Guillain-Barré syndrome", "Risk of respiratory muscle weakness", "Serial forced vital capacity", "Early critical care referral"],
      model: "Guillain-Barré syndrome with risk of neuromuscular respiratory failure. Monitor forced vital capacity regularly rather than oxygen saturation, which falls late, and involve critical care early.",
      answerLabel: "Respiratory failure: monitor FVC",
      rule: "Ascending weakness: measure vital capacity.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 34-year-old woman has drooping eyelids and double vision that worsen through the day, and arm weakness after repeated lifting. Reflexes and sensation are normal.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Myasthenia gravis", why: "Correct. Fatigable weakness affecting eye muscles, with normal reflexes and sensation." },
        { text: "Guillain-Barré syndrome", why: "Ascending areflexic weakness, not fatigable ptosis.", errorType: "discrimination" },
        { text: "Multiple sclerosis", why: "UMN signs and sensory symptoms; not fatigue across the day in this pattern.", errorType: "discrimination" },
        { text: "Motor neurone disease", why: "No ptosis or diplopia; mixed UMN and LMN signs.", errorType: "knowledge" },
        { text: "Polymyositis", why: "Proximal weakness without ocular involvement; raised creatine kinase.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Fatigability is the hallmark of neuromuscular junction failure.",
      rule: "Worse with use, eyes involved: myasthenia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 78-year-old man has had right arm and leg weakness for one hour. His capillary glucose is normal.",
      lead: "Which investigation is needed most urgently?",
      options: [
        { text: "Non-contrast CT head", why: "Correct. Excludes haemorrhage before thrombolysis." },
        { text: "MRI whole spine", why: "Hemiparesis with face involvement localises above the spinal cord.", errorType: "application" },
        { text: "Carotid Doppler ultrasound", why: "Part of later work-up, not the urgent decision.", errorType: "sequencing" },
        { text: "Nerve conduction studies", why: "For peripheral nerve disease.", errorType: "knowledge" },
        { text: "Echocardiogram", why: "Looks for a source later; does not decide acute treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Haemorrhage must be excluded before reperfusion treatment for ischaemic stroke.",
      rule: "Acute stroke: glucose, then CT.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man with prostate cancer has back pain and new bilateral leg weakness with a sensory level at T10.",
      lead: "What is the most appropriate immediate step?",
      options: [
        { text: "High-dose dexamethasone and urgent MRI whole spine", why: "Correct. Suspected metastatic cord compression." },
        { text: "Physiotherapy referral", why: "Delays the emergency treatment.", errorType: "application" },
        { text: "Plain radiograph of the lumbar spine and review in a week", why: "Does not image the cord and delays treatment.", errorType: "sequencing" },
        { text: "Intravenous immunoglobulin", why: "Treats Guillain-Barré syndrome, not compression.", errorType: "discrimination" },
        { text: "Thrombolysis", why: "Treats ischaemic stroke, not cord compression.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Steroids reduce cord oedema while urgent imaging guides radiotherapy or surgery.",
      rule: "Cancer, back pain, weak legs: steroids and MRI now.",
    },
  },
  levels: {
    "Motor pathway from cortex to muscle": { beginner: "Brain to muscle chain" },
    "Cerebral lesion interrupts corticospinal fibres": { beginner: "Brain damage cuts the signal" },
    "Contralateral hemiparesis with UMN signs": { beginner: "One side of the body is weak" },
    "Spinal cord compression or inflammation": { beginner: "The spinal cord is squeezed" },
    "Bilateral leg weakness, sensory level, sphincter disturbance": { beginner: "Both legs weak and numb" },
    "Peripheral nerve demyelination": { beginner: "Nerve coating is attacked" },
    "Neuromuscular respiratory failure": { beginner: "Breathing muscles fail" },
    "Junction or muscle failure": { beginner: "Muscle cannot respond" },
    "Low potassium, raised creatine kinase or antibodies": { beginner: "Blood tests show the cause" },
  },
  enquiry: {
    opening: "Functional limb weakness is one of the commonest reasons for neurology referral, yet it was long diagnosed only by excluding everything else.",
    questions: [
      {
        question: "How can functional weakness be diagnosed on positive signs, and what is its mechanism?",
        status: "emerging",
        answer: {
          beginner: "Doctors can show that the strength is there but not reachable on purpose, for example when the 'weak' leg pushes down automatically as the other leg lifts.",
          student: "Positive signs such as Hoover sign and give-way weakness show inconsistency with structural disease. The disorder is real and not feigned; it is thought to involve abnormal attention and prediction in motor control.",
          advanced: "Functional imaging suggests altered activity in networks for agency and attention, but these findings are not yet diagnostic, and functional and structural disease can coexist.",
        },
        discriminate: "Consistent positive signs with normal imaging and the absence of a structural pattern support a functional diagnosis.",
        limits: "Imaging studies are small and their findings do not yet explain individual cases.",
        claims: ["NEP-LWK-010"],
      },
    ],
  },
  sources: [S.ng127, S.ng234, S.ng128, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-LWK-010", text: "Motor pathway anatomy and decussation; upper versus lower motor neurone signs and patterns of weakness; causes of hemiparesis, paraparesis, Guillain-Barré syndrome, myasthenia gravis and myopathy; neuromuscular respiratory failure; early flaccidity in acute UMN lesions; functional weakness and Hoover sign. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-LWK-001", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "NEP-LWK-002", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "NEP-LWK-003", text: "NICE NG127: refer immediately adults with rapidly progressive (within 4 weeks) symmetrical limb weakness for neurological assessment and assessment of bulbar and respiratory function, and adults with rapidly progressive (hours to days) symmetrical numbness and weakness or imbalance.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.2 and 1.10.2", review: "unreviewed" },
    { id: "NEP-LWK-020", text: "Capillary glucose, urgent CT head and stroke team for suspected stroke with thrombolysis within 4.5 hours of onset and thrombectomy if eligible; dexamethasone and urgent MRI whole spine for suspected metastatic cord compression; serial forced vital capacity, immunoglobulin or plasma exchange and critical care for Guillain-Barré syndrome; electrolytes, creatine kinase, thyroid function and antibodies; nerve conduction studies; rehabilitation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
