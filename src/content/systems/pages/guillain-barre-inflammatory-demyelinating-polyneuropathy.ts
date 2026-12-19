import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Guillain-Barré syndrome and chronic inflammatory demyelinating polyneuropathy. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const guillainBarreInflammatoryDemyelinatingPolyneuropathy: TopicPage = {
  slug: "guillain-barre-inflammatory-demyelinating-polyneuropathy",
  vignette: {
    text:
      "A 41-year-old plumber had a week of diarrhoea after a barbecue. Two weeks later he noticed tingling in his toes and an aching back. Over four days his legs have become so weak that he cannot climb stairs, and today he has trouble gripping his tools. He is short of breath when lying flat. His knee and ankle reflexes are absent, the plantar responses are flexor, and sensation is only mildly reduced in the feet. His pulse swings between 54 and 128 beats per minute.",
    question: "Why are his reflexes lost, and which bedside measurement matters most over the next few hours?",
    reveal:
      "Guillain-Barré syndrome. An immune response to the recent gut infection has cross-reacted with his peripheral nerves, stripping myelin so that signals no longer get through, which abolishes reflexes and weakens muscles from the feet upwards. Forced vital capacity must be measured repeatedly because the breathing muscles can fail before oxygen saturation falls. Treatment is intravenous immunoglobulin or plasma exchange with close monitoring.",
  },
  summary: {
    beginner:
      "Guillain-Barré syndrome is a rapid weakness that usually follows an infection by a couple of weeks. The immune system, having fought the infection, mistakenly attacks the insulation around the nerves. Weakness and tingling start in the feet and climb up over days. The danger is that breathing muscles and the nerves controlling the heart can be affected, so people are watched closely in hospital. Most recover, though it can take months.",
    student:
      "Guillain-Barré syndrome (GBS) is an acute immune-mediated polyradiculoneuropathy, most often acute inflammatory demyelinating polyneuropathy (AIDP). It typically follows infection (Campylobacter jejuni, cytomegalovirus, Epstein-Barr virus) by one to three weeks. Features: progressive, roughly symmetrical ascending weakness with reduced or absent reflexes, distal paraesthesiae, back and limb pain, facial and bulbar weakness, respiratory muscle weakness and autonomic instability; it reaches its worst within four weeks. Cerebrospinal fluid (CSF) shows raised protein with a normal white cell count; nerve conduction studies show demyelination. Management: admit, monitor forced vital capacity (FVC) and cardiac rhythm, give intravenous immunoglobulin (IVIG) or plasma exchange, prevent venous thromboembolism and treat pain. Corticosteroids do not help in GBS. Chronic inflammatory demyelinating polyneuropathy (CIDP) progresses or relapses over more than eight weeks and does respond to corticosteroids, IVIG or plasma exchange.",
    advanced:
      "GBS is a spectrum. Axonal variants (acute motor axonal neuropathy) follow Campylobacter infection through antibodies against gangliosides at the node of Ranvier and may show preserved reflexes; Miller Fisher syndrome (ophthalmoplegia, ataxia, areflexia) is associated with anti-GQ1b antibodies and descends rather than ascends. CSF protein and nerve conduction can be normal in the first week, so a normal early test does not exclude the diagnosis. A small proportion of apparent GBS turns out to be acute-onset CIDP.",
  },
  normal: {
    beginner:
      "Nerves to the muscles are wrapped in a fatty insulation called myelin, which lets signals travel fast. A tap on a tendon sends a signal up a nerve and straight back down to the muscle, which is the reflex jerk.",
    student:
      "Myelin made by Schwann cells allows saltatory conduction between nodes of Ranvier. A tendon reflex needs an intact arc: Ia afferent, spinal segment, lower motor neurone and muscle. The phrenic nerve (C3 to C5) and intercostal nerves drive ventilation.",
    advanced:
      "The blood-nerve barrier is weakest at the nerve roots and distal terminals, which may explain why inflammation concentrates proximally (raising CSF protein) and distally.",
  },
  keyPoints: [
    "Ascending symmetrical weakness with absent reflexes one to three weeks after an infection.",
    "Monitor FVC and cardiac rhythm; oxygen saturation falls late.",
    "CSF: raised protein with a normal white cell count, sometimes normal in the first week.",
    "IVIG or plasma exchange; corticosteroids do not help in GBS.",
    "A sensory level or early bladder involvement suggests spinal cord compression instead.",
  ],
  mechanism: [
    {
      id: "infection",
      kind: "trigger",
      label: "Preceding infection, often Campylobacter gastroenteritis",
      why: {
        beginner: "A stomach bug or chest infection a week or more earlier sets the immune system going.",
        student: "Campylobacter jejuni, cytomegalovirus, Epstein-Barr virus, Mycoplasma pneumoniae and others; about two-thirds of people recall a preceding illness.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "mimicry",
      kind: "process",
      label: "Antibodies cross-react with peripheral nerve",
      from: [{ id: "infection", verb: "by molecular mimicry generates", type: "causes" }],
      why: {
        beginner: "Parts of the germ look like parts of the nerve, so the antibodies made against the germ also stick to nerves.",
        student: "Lipo-oligosaccharides on the organism resemble gangliosides on nerve membranes; antibodies, complement and macrophages are directed at myelin or at the axon membrane at the node.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "demyelination",
      kind: "process",
      label: "Segmental demyelination of roots and nerves",
      from: [{ id: "mimicry", verb: "leads to macrophage stripping of myelin, causing", type: "causes" }],
      predict: "If myelin is lost in patches along motor and sensory nerves, what happens to conduction, and what will you find when you tap the tendons?",
      why: {
        beginner: "The insulation is stripped in patches, so signals slow down or stop.",
        student: "Conduction slows and blocks. Inflammation is prominent at the nerve roots, where the blood-nerve barrier is weak.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "weakness",
      kind: "symptom",
      label: "Ascending symmetrical weakness with tingling and pain",
      from: [{ id: "demyelination", verb: "blocks motor and sensory conduction, felt as", type: "causes" }],
      why: {
        beginner: "The legs weaken first, then the arms and sometimes the face. Tingling and back pain are common.",
        student: "Flaccid weakness progressing over days to four weeks, with mild sensory signs despite prominent paraesthesiae; back and radicular pain reflects root inflammation. Facial weakness is often bilateral.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "areflexia",
      kind: "sign",
      label: "Reduced or absent tendon reflexes",
      from: [{ id: "demyelination", verb: "interrupts the reflex arc, giving", type: "causes" }],
      why: "Both the afferent and efferent limbs of the arc are affected, so reflexes are lost early, often before weakness is severe. Plantar responses stay flexor.",
      claims: ["PNS-GBS-010"],
    },
    {
      id: "csf",
      kind: "lab",
      label: "CSF: raised protein, normal cell count; slowed nerve conduction",
      from: [{ id: "demyelination", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Spinal fluid has extra protein leaking from inflamed nerve roots but no extra white cells. Electrical tests show slow nerves.",
        student: "Albuminocytological dissociation from root inflammation; a raised white cell count suggests another diagnosis such as HIV seroconversion, Lyme disease or malignancy. Nerve conduction studies show slowed velocities, conduction block and delayed F waves.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "resp",
      kind: "complication",
      label: "Respiratory muscle failure",
      from: [{ id: "weakness", verb: "reaching the diaphragm and bulbar muscles causes", type: "risk" }],
      why: {
        beginner: "If the breathing muscles weaken, the person cannot take deep enough breaths and may need a ventilator.",
        student: "Phrenic and intercostal involvement lowers vital capacity; bulbar weakness adds aspiration risk. Hypoxia and hypercapnia are late, so serial FVC is the monitor.",
      },
      claims: ["PNS-GBS-010"],
    },
    {
      id: "autonomic",
      kind: "complication",
      label: "Autonomic instability and arrhythmia",
      from: [{ id: "demyelination", verb: "of autonomic fibres causes", type: "risk" }],
      why: "Swings in heart rate and blood pressure, bradycardia or asystole (sometimes provoked by tracheal suction), urinary retention and ileus.",
      claims: ["PNS-GBS-010"],
    },
    {
      id: "chronic",
      kind: "process",
      label: "Chronic or relapsing course: CIDP",
      from: [{ id: "demyelination", verb: "continuing beyond eight weeks defines", type: "causes" }],
      why: "CIDP is a separate, slower immune demyelinating neuropathy with proximal and distal weakness and areflexia. It usually has no clear preceding infection and responds to corticosteroids as well as to IVIG and plasma exchange.",
      claims: ["PNS-GBS-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Campylobacter jejuni", "Cytomegalovirus", "Epstein-Barr virus", "Mycoplasma pneumoniae"] },
    { label: "Variants", items: ["AIDP", "Acute motor axonal neuropathy", "Miller Fisher syndrome", "CIDP (chronic)"] },
    { label: "Dangers", items: ["Respiratory failure", "Bulbar weakness and aspiration", "Arrhythmia", "Venous thromboembolism", "Pressure sores"] },
    { label: "Differentials", items: ["Spinal cord compression", "Transverse myelitis", "Myasthenia gravis", "Botulism", "Hypokalaemia", "Vasculitic neuropathy"] },
    { label: "Treatment", items: ["IVIG", "Plasma exchange", "FVC monitoring", "Thromboprophylaxis", "Neuropathic analgesia", "Rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weakness starting in the legs and rising over days", node: "weakness", presents: ["limb-weakness", "neuromuscular-weakness"], claims: ["PNS-GBS-010"] },
      { text: "Tingling or numbness in the feet and hands", node: "weakness", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Back or leg pain, often severe at night", node: "weakness", presents: ["back-pain"] },
      { text: "Breathlessness, weak cough, difficulty swallowing", node: "resp", presents: ["breathlessness", "swallowing-problems"] },
      { text: "Palpitations, light-headedness, urinary retention", node: "autonomic", presents: ["palpitations"] },
    ],
    signs: [
      { text: "Symmetrical flaccid weakness with absent reflexes and flexor plantars", node: "areflexia", claims: ["PNS-GBS-010"] },
      { text: "Bilateral facial weakness", node: "weakness", presents: ["facial-weakness"] },
      { text: "Labile pulse and blood pressure", node: "autonomic" },
      { text: "Ophthalmoplegia with ataxia and areflexia (Miller Fisher syndrome)", node: "mimicry", presents: ["diplopia"] },
    ],
    labs: [
      { text: "CSF protein raised with normal white cell count", node: "csf" },
      { text: "Falling forced vital capacity", node: "resp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serial forced vital capacity (not peak flow) with observations and continuous ECG monitoring",
        shows: {
          beginner: "How strong the breathing muscles are, measured again and again, because they can weaken quickly.",
          student: "A falling FVC predicts the need for ventilation before blood gases or saturation change. A commonly taught trigger for intensive care review is an FVC below about 20 mL/kg.",
        },
        node: "resp",
        claims: ["PNS-GBS-020"],
      },
      { test: "Bloods: urea and electrolytes (potassium), full blood count, liver function, creatine kinase, glucose", shows: "Mimics such as hypokalaemia and a baseline before treatment.", node: "weakness", claims: ["PNS-GBS-020"] },
    ],
    confirmatory: [
      { test: "Lumbar puncture", shows: "Raised protein with a normal white cell count supports GBS; it may be normal in the first week.", node: "csf", claims: ["PNS-GBS-020"] },
      { test: "Nerve conduction studies", shows: "Demyelinating (or axonal) polyneuropathy; findings may also be subtle early.", node: "csf", claims: ["PNS-GBS-020"] },
    ],
    definitive: [
      { test: "MRI of the spine when there is a sensory level, early sphincter disturbance, brisk reflexes or diagnostic doubt", shows: "Excludes spinal cord or cauda equina compression, the key structural mimic.", node: "areflexia", claims: ["PNS-GBS-020"] },
      { test: "Anti-ganglioside antibodies (for example anti-GQ1b in suspected Miller Fisher syndrome) and stool culture or serology for the trigger", shows: "Supports a variant and identifies the preceding infection; not needed to start treatment.", node: "mimicry", claims: ["PNS-GBS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Admit; ABCDE assessment; serial FVC, swallow assessment and cardiac monitoring; early discussion with neurology and intensive care", claims: ["PNS-GBS-001", "PNS-GBS-020"] },
      { action: "Falling FVC, bulbar weakness or autonomic instability: transfer to intensive care for elective intubation and ventilation before collapse", claims: ["PNS-GBS-020"] },
    ],
    firstLine: [
      { action: "Intravenous immunoglobulin for people who cannot walk unaided or are deteriorating; plasma exchange is an equally effective alternative", claims: ["PNS-GBS-020"] },
      { action: "Venous thromboembolism prophylaxis, pressure area care, analgesia for neuropathic pain, bladder and bowel care", claims: ["PNS-GBS-020"] },
    ],
    definitive: [
      { action: "Multidisciplinary rehabilitation: physiotherapy, occupational therapy, speech and language therapy, psychological support", claims: ["PNS-GBS-020"] },
      { action: "CIDP: long-term immunomodulation with corticosteroids, IVIG or plasma exchange under neurology", claims: ["PNS-GBS-020"] },
    ],
    escalation: [
      { action: "Do not use corticosteroids for GBS. Reconsider the diagnosis (including acute-onset CIDP) if deterioration continues beyond eight weeks or relapses recur", claims: ["PNS-GBS-020"] },
    ],
  },
  reasoning: [
    { answer: "Myelinated peripheral nerves carry fast signals to muscles and complete the reflex arc." },
    { answer: "After an infection, cross-reacting antibodies and macrophages strip myelin from roots and nerves." },
    { answer: "Conduction blocks, producing ascending flaccid weakness, lost reflexes, and in severe cases respiratory and autonomic failure." },
    { answer: "Tingling feet, back pain and symmetrical weakness climbing over days, with areflexia, one to three weeks after an infection." },
    { answer: "Spinal cord compression, transverse myelitis, myasthenia gravis, botulism, hypokalaemia and vasculitic neuropathy." },
    { answer: "Falling FVC, bulbar weakness, arrhythmia or labile blood pressure, and rapid progression." },
    { answer: "Support breathing and circulation, shorten the attack with IVIG or plasma exchange, and prevent complications of immobility." },
    { answer: "A sensory level or early bladder symptoms redirects to urgent spinal imaging; progression beyond eight weeks suggests CIDP, where steroids do help." },
  ],
  twist: {
    change: "The same man has weakness confined to his legs, brisk knee reflexes, extensor plantars, loss of sensation below the umbilicus and has not passed urine for twelve hours.",
    consequence: "A sensory level, upper motor neurone signs and early bladder involvement point to spinal cord compression or myelitis, not GBS. He needs an urgent whole-spine MRI rather than a lumbar puncture and immunoglobulin.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a bout of Campylobacter gastroenteritis can lead to limb weakness two weeks later.",
      prompt: "What does the immune system mistake for the organism?",
      keyPoints: ["Immune response to the infection", "Molecular mimicry between bacterial lipo-oligosaccharide and nerve gangliosides", "Antibody, complement and macrophage attack on myelin or the axon at the node", "Conduction block causes weakness and areflexia"],
      model: "Antibodies raised against surface molecules of the organism cross-react with gangliosides on peripheral nerve. Complement and macrophages then damage myelin (or the axon membrane at the node), blocking conduction in motor and sensory fibres. The delay reflects the time needed to mount the antibody response.",
      rule: "Infection, then antibodies, then nerves.",
    },
    q2: {
      kind: "recognition",
      stem: "A 25-year-old woman has three days of double vision and unsteadiness after a sore throat. Her eye movements are restricted in all directions, she is ataxic and her reflexes are absent. Limb power is normal.",
      prompt: "Which variant is this, and which antibody is associated?",
      keyPoints: ["Ophthalmoplegia", "Ataxia", "Areflexia", "Anti-GQ1b antibodies"],
      model: "Miller Fisher syndrome, a variant of Guillain-Barré syndrome associated with anti-GQ1b antibodies.",
      answerLabel: "Miller Fisher syndrome",
      rule: "Eyes, ataxia, areflexia.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with suspected Guillain-Barré syndrome is admitted to the acute medical unit. His oxygen saturation is 97% on air.",
      lead: "Which measurement best monitors his need for ventilatory support?",
      options: [
        { text: "Forced vital capacity", why: "Correct. It falls before saturation or blood gases change." },
        { text: "Peak expiratory flow rate", why: "Measures airway calibre, not respiratory muscle strength.", errorType: "knowledge" },
        { text: "Oxygen saturation", why: "Falls late in neuromuscular respiratory failure.", errorType: "sequencing" },
        { text: "Arterial blood gas once daily", why: "Hypercapnia is a late sign.", errorType: "sequencing" },
        { text: "Chest radiograph", why: "Does not measure muscle strength.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Serial FVC detects respiratory muscle weakness early enough to plan elective ventilation.",
      rule: "Neuromuscular weakness: measure FVC.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman with Guillain-Barré syndrome can no longer walk without help five days after onset. Her FVC is stable.",
      lead: "Which treatment should be started?",
      options: [
        { text: "Intravenous immunoglobulin", why: "Correct. IVIG (or plasma exchange) speeds recovery in people unable to walk unaided." },
        { text: "High-dose intravenous methylprednisolone", why: "Corticosteroids do not improve outcome in GBS.", errorType: "knowledge" },
        { text: "Pyridostigmine", why: "A treatment for myasthenia gravis.", errorType: "discrimination" },
        { text: "Intravenous ceftriaxone", why: "The infection has passed; the damage is immune.", errorType: "mechanism" },
        { text: "Physiotherapy alone", why: "Rehabilitation is needed but does not shorten the attack.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Immunotherapy is indicated for significant disability. Steroids help CIDP but not GBS.",
      rule: "IVIG or plasma exchange, not steroids.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old has had slowly progressive, symmetrical proximal and distal limb weakness with absent reflexes for four months, with two partial recoveries. CSF protein is raised and nerve conduction shows demyelination.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Chronic inflammatory demyelinating polyneuropathy", why: "Correct. Demyelinating neuropathy progressing or relapsing beyond eight weeks." },
        { text: "Guillain-Barré syndrome", why: "GBS reaches its worst within four weeks.", errorType: "threshold" },
        { text: "Motor neurone disease", why: "Would show upper motor neurone signs or fasciculation with normal sensory studies and no demyelination.", errorType: "discrimination" },
        { text: "Myasthenia gravis", why: "Reflexes are preserved and weakness is fatigable.", errorType: "discrimination" },
        { text: "Diabetic polyneuropathy", why: "Usually distal, sensory and axonal.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The time course separates CIDP from GBS, and CIDP responds to corticosteroids.",
      rule: "Four weeks: GBS. Beyond eight: CIDP.",
    },
  },
  levels: {
    "Preceding infection, often Campylobacter gastroenteritis": { beginner: "An infection a week or more earlier" },
    "Antibodies cross-react with peripheral nerve": { beginner: "Antibodies mistake nerves for the germ" },
    "Segmental demyelination of roots and nerves": { beginner: "Nerve insulation is stripped away" },
    "Ascending symmetrical weakness with tingling and pain": { beginner: "Weakness and tingling climbing from the feet" },
    "Reduced or absent tendon reflexes": { beginner: "Reflexes disappear" },
    "CSF: raised protein, normal cell count; slowed nerve conduction": { beginner: "Spinal fluid protein is high; nerves test slow" },
    "Respiratory muscle failure": { beginner: "Breathing muscles can fail" },
    "Autonomic instability and arrhythmia": { beginner: "Heart rate and blood pressure swing" },
    "Chronic or relapsing course: CIDP": { beginner: "A slower, long-lasting form" },
  },
  enquiry: {
    opening: "Steroids calm most immune diseases, and they work in the chronic form of this neuropathy. In the acute form they do nothing.",
    questions: [
      {
        question: "Why do corticosteroids help CIDP but not Guillain-Barré syndrome?",
        status: "unknown",
        answer: {
          beginner: "Nobody is sure. The sudden form may be driven by antibodies that have already done their damage by the time treatment starts, and steroids cannot undo it.",
          student: "Trials have shown no benefit from corticosteroids in GBS, whereas CIDP responds. One suggestion is that GBS is a single-hit, antibody and complement-mediated injury that steroids do not interrupt, while CIDP depends on continuing cellular inflammation.",
          advanced: "Other proposals include harmful effects of steroids on macrophage clearance of myelin debris or on muscle, offsetting any benefit. None is proven, and the differing response is used clinically: improvement with steroids in apparent GBS should prompt reconsideration of the diagnosis.",
        },
        discriminate: "Markers that separate antibody and complement injury from T cell and macrophage-driven inflammation, measured before treatment, could show which process predicts steroid response.",
        limits: "The mechanisms of both diseases are incompletely defined and probably differ between subtypes.",
        claims: ["PNS-GBS-010", "PNS-GBS-020"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-GBS-010", text: "Myelin and saltatory conduction; reflex arc; preceding infections and molecular mimicry with gangliosides; demyelinating and axonal variants; Miller Fisher syndrome and anti-GQ1b; ascending weakness, areflexia, pain, facial and bulbar weakness; albuminocytological dissociation and its timing; respiratory failure and autonomic instability; time course of GBS (nadir within four weeks) and CIDP (beyond eight weeks); differential diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-GBS-001", text: "NICE NG127: refer immediately adults with rapidly progressive (within 4 weeks) symmetrical limb weakness for neurological assessment and assessment of bulbar and respiratory function, and adults with rapidly progressive (hours to days) symmetrical numbness and weakness or imbalance.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.2 and 1.10.2", review: "unreviewed" },
    { id: "PNS-GBS-020", text: "Serial forced vital capacity and cardiac monitoring, with the commonly taught trigger of about 20 mL/kg for intensive care review; blood tests; lumbar puncture and nerve conduction studies; spinal MRI for atypical features; antibody testing; intravenous immunoglobulin or plasma exchange for those unable to walk unaided; no role for corticosteroids in GBS; thromboprophylaxis, analgesia and supportive care; rehabilitation; immunomodulation for CIDP. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
