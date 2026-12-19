import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Multiple sclerosis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; diagnosis, relapse treatment and disease-modifying therapy not yet checked against UK guidance.
 */
export const multipleSclerosisMs: TopicPage = {
  slug: "multiple-sclerosis-ms",
  vignette: {
    text:
      "A 29-year-old teacher has had blurred vision in her left eye for four days, with an ache behind the eye when she looks to the side. Reds look washed out with that eye. Two years ago she had three weeks of numbness and tingling from the waist down that settled without treatment and was never investigated. On examination left visual acuity is 6/24, there is a relative afferent pupillary defect on the left, and her knee jerks are brisk.",
    question: "What links the eye today to the legs two years ago, and what would prove the link?",
    reveal:
      "Multiple sclerosis presenting with optic neuritis. Two episodes in different parts of the central nervous system at different times suggest inflammatory demyelination disseminated in space and time. MRI of the brain and spinal cord is the key test, supported by cerebrospinal fluid oligoclonal bands. She should be referred to neurology; a short course of high-dose steroid can speed recovery from the relapse, and disease-modifying therapy is discussed to reduce future attacks.",
  },
  summary: {
    beginner:
      "Nerve fibres in the brain and spinal cord are wrapped in an insulating layer called myelin. In multiple sclerosis the immune system attacks patches of this insulation, so signals slow down or fail. Symptoms depend on where the patch is: blurred vision, numbness, weakness, poor balance or bladder trouble. Attacks often improve over weeks, but damage can build up over the years. Medicines can reduce the number of attacks.",
    student:
      "Multiple sclerosis (MS) is a chronic immune-mediated demyelinating disease of the central nervous system (CNS), with lesions disseminated in time and space. It usually begins in young adults and is commoner in women. Courses: relapsing-remitting (most at onset), secondary progressive and primary progressive. Typical presentations: optic neuritis, sensory disturbance, partial myelitis, brainstem syndromes such as internuclear ophthalmoplegia, and cerebellar ataxia. Diagnosis rests on clinical episodes plus magnetic resonance imaging (MRI) showing lesions in characteristic sites, supported by oligoclonal bands in cerebrospinal fluid (CSF). Relapses are treated with a short course of high-dose methylprednisolone after excluding infection; disease-modifying therapies (DMTs) reduce relapse rate; symptoms such as spasticity, bladder dysfunction and fatigue are managed by a multidisciplinary team.",
    advanced:
      "Relapses reflect focal inflammation with blood-brain barrier breakdown, seen as gadolinium-enhancing lesions; remission follows resolution of oedema, redistribution of sodium channels along demyelinated axons and partial remyelination. Progression correlates better with axonal loss, cortical demyelination and compartmentalised inflammation behind a closed barrier than with relapse count, which is why DMTs that suppress relapses have much less effect on established progressive disease. B cells are central, as shown by the efficacy of anti-CD20 therapy. Epstein-Barr virus infection is strongly associated with later MS, alongside low vitamin D, smoking and HLA-DRB1 variants.",
  },
  normal: {
    beginner: "Insulation around nerve fibres lets electrical signals jump along quickly, like a well-insulated cable.",
    student:
      "In the CNS, oligodendrocytes wrap axons in myelin. Action potentials jump between nodes of Ranvier (saltatory conduction), where sodium channels are concentrated, giving fast and reliable conduction.",
    advanced: "Myelin also provides metabolic support to the axon, so chronic demyelination leaves axons vulnerable to degeneration.",
  },
  keyPoints: [
    "CNS lesions separated in time and space in a young adult: think MS.",
    "Optic neuritis: painful eye movement, reduced acuity, loss of colour vision, relative afferent pupillary defect.",
    "MRI of brain and cord is the key investigation; CSF oligoclonal bands support it.",
    "Exclude infection before treating a relapse with steroids.",
    "Steroids shorten relapses; disease-modifying therapy reduces their frequency.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic susceptibility plus environmental exposure",
      why: {
        beginner: "Some people inherit a tendency. Things like a past glandular fever infection, low sunlight and smoking add to it.",
        student: "HLA-DRB1 variants, female sex, prior Epstein-Barr virus infection, low vitamin D and higher latitude, smoking and adolescent obesity are associated.",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Autoreactive lymphocytes cross the blood-brain barrier",
      from: [{ id: "risk", verb: "primes", type: "causes" }],
      why: {
        beginner: "Immune cells that should ignore the body's own tissue enter the brain and spinal cord.",
        student: "Activated T and B cells cross a locally disrupted barrier around small veins and recruit macrophages and microglia.",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "plaque",
      kind: "process",
      label: "Focal demyelination (plaques)",
      from: [{ id: "immune", verb: "attack myelin and oligodendrocytes, causing", type: "causes" }],
      why: {
        beginner: "Patches of insulation are stripped off the nerve fibres.",
        student: "Perivenular plaques favour the optic nerves, periventricular white matter, brainstem, cerebellum and cervical cord.",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Conduction slows or blocks",
      from: [{ id: "plaque", verb: "exposes the axon, so", type: "causes" }],
      predict: "A bare stretch of axon has few sodium channels. What happens to an impulse arriving there, and what might a hot bath do?",
      why: {
        beginner: "Without insulation the signal leaks away and may not get through, especially when the body is warm.",
        student: "Current dissipates across the demyelinated segment and conduction fails or slows. A small rise in temperature lowers the safety factor further (Uhthoff's phenomenon).",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "relapse",
      kind: "symptom",
      label: "Relapse: optic neuritis, numbness, weakness, ataxia",
      from: [{ id: "block", verb: "in a given tract produces", type: "causes" }],
      why: {
        beginner: "Which symptom appears depends on which pathway has a patch in it.",
        student: "Symptoms evolve over days, last at least 24 hours and recover over weeks. Neck flexion giving an electric sensation down the spine (Lhermitte's sign) indicates a cervical cord lesion.",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "remit",
      kind: "compensation",
      label: "Remission: inflammation settles, partial remyelination",
      from: [{ id: "relapse", verb: "is followed by", type: "compensates" }],
      why: "Oedema resolves, sodium channels spread along the bare axon and oligodendrocyte precursors lay down thin new myelin, so function returns, often incompletely.",
      claims: ["NEU-MS-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI white matter lesions; CSF oligoclonal bands",
      from: [{ id: "plaque", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows the patches, including old silent ones. Spinal fluid shows antibodies made inside the nervous system.",
        student: "T2 lesions in periventricular, juxtacortical, infratentorial and spinal cord sites; gadolinium enhancement marks active lesions. Oligoclonal IgG bands in CSF but not serum show intrathecal antibody synthesis.",
      },
      claims: ["NEU-MS-010"],
    },
    {
      id: "axon",
      kind: "complication",
      label: "Axonal loss and progressive disability",
      from: [
        { id: "plaque", verb: "repeated or chronic leads to", type: "risk" },
        { id: "remit", verb: "when incomplete adds to", type: "risk" },
      ],
      why: {
        beginner: "After many attacks the nerve fibres themselves die, and lost function no longer comes back.",
        student: "Transected and chronically demyelinated axons degenerate, giving brain atrophy and steady worsening: spastic paraparesis, ataxia, bladder and bowel dysfunction, cognitive impairment and fatigue.",
      },
      claims: ["NEU-MS-010"],
    },
  ],
  mindMap: [
    { label: "Courses", items: ["Relapsing-remitting", "Secondary progressive", "Primary progressive", "Clinically isolated syndrome"] },
    { label: "Typical features", items: ["Optic neuritis", "Sensory disturbance", "Internuclear ophthalmoplegia", "Lhermitte's sign", "Uhthoff's phenomenon", "Spastic paraparesis", "Cerebellar ataxia", "Bladder urgency", "Fatigue"] },
    { label: "Investigations", items: ["MRI brain and spinal cord with contrast", "CSF oligoclonal bands", "Visual evoked potentials", "Bloods to exclude mimics"] },
    { label: "Mimics", items: ["Neuromyelitis optica spectrum disorder", "Vitamin B12 deficiency", "Sarcoidosis", "Lupus", "Small vessel disease", "Functional neurological disorder"] },
    { label: "Treatment", items: ["Methylprednisolone for relapses", "Disease-modifying therapy", "Baclofen or gabapentin for spasticity", "Bladder management", "Rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Blurred vision in one eye over days, with pain on eye movement and faded colours", node: "relapse", presents: ["vision-change-loss-acute-and-gradual", "eye-pain-discomfort"] },
      { text: "Numbness, tingling or a tight band around the trunk", node: "relapse", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Limb weakness or heaviness, stiffness when walking", node: "axon", presents: ["limb-weakness", "abnormal-gait"] },
      { text: "Double vision, vertigo or unsteadiness", node: "relapse", presents: ["diplopia", "vertigo", "unsteadiness"] },
      { text: "Urinary urgency and frequency", node: "axon", presents: ["urinary-symptoms"] },
      { text: "Fatigue, and symptoms worse with heat or exercise", node: "block", presents: ["fatigue"] },
    ],
    signs: [
      { text: "Reduced acuity, central scotoma, relative afferent pupillary defect; later a pale optic disc", node: "relapse" },
      { text: "Internuclear ophthalmoplegia: failure of adduction with nystagmus in the abducting eye", node: "plaque" },
      { text: "Spasticity, brisk reflexes, extensor plantars", node: "axon" },
      { text: "Cerebellar signs: ataxia, intention tremor, nystagmus, dysarthria", node: "plaque", presents: ["tremor"] },
    ],
    labs: [
      { text: "MRI: demyelinating lesions in typical sites, of different ages", node: "mri" },
      { text: "CSF: oligoclonal bands not matched in serum", node: "mri" },
      { text: "Delayed visual evoked potentials", node: "block" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of previous episodes and full neurological examination including fundoscopy and eye movements",
        shows: {
          beginner: "Earlier symptoms that came and went, and signs the person has not noticed, show that more than one place has been affected.",
          student: "Looks for evidence of dissemination in time (earlier episodes) and space (signs away from the presenting site).",
        },
        node: "relapse",
        claims: ["NEU-MS-020"],
      },
      { test: "Bloods to exclude alternatives: full blood count, inflammatory markers, renal, liver and thyroid function, calcium, glucose, vitamin B12 and HIV serology", shows: "No blood test diagnoses MS; these look for mimics.", node: "immune", claims: ["NEU-MS-020"] },
    ],
    confirmatory: [
      {
        test: "MRI of brain and spinal cord with gadolinium",
        shows: "Lesions in characteristic sites show dissemination in space; enhancing and non-enhancing lesions together, or new lesions on a later scan, show dissemination in time. Diagnosis follows the 2024 revised McDonald criteria, made by a consultant neurologist.",
        node: "mri",
        claims: ["NEU-MS-001","NEU-MS-020"],
      },
    ],
    definitive: [
      { test: "Lumbar puncture for oligoclonal bands, with paired serum", shows: "Supports the diagnosis when imaging or history is not conclusive and can substitute for dissemination in time under current diagnostic criteria.", node: "mri", claims: ["NEU-MS-020"] },
      { test: "Visual evoked potentials; aquaporin-4 and MOG antibodies when the picture is atypical", shows: "Evoked potentials show slowed conduction in a clinically silent optic nerve. Antibody tests identify neuromyelitis optica spectrum disorder and related conditions, which are treated differently.", node: "block", claims: ["NEU-MS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected first presentation: confirm a neurological episode and exclude commoner causes, then refer to a consultant neurologist (do not suspect MS from fatigue, low mood, dizziness or vague sensory symptoms alone); acute visual loss also needs urgent ophthalmology assessment", claims: ["NEU-MS-001"] },
      { action: "Suspected relapse: new or worse symptoms for more than 24 hours after a stable period; first exclude infection, especially urinary and respiratory, and other causes such as heat; not a relapse if present over 3 months", claims: ["NEU-MS-001"] },
    ],
    firstLine: [
      { action: "Relapse affecting usual tasks: treat within 14 days with oral methylprednisolone 0.5 g daily for 5 days (IV 1 g daily for 3 to 5 days if oral fails or admission is needed); no lower doses and no home supply", detail: "Speeds recovery from the relapse but does not change the degree of final recovery or the long-term course. Discuss side effects such as mood change, insomnia and raised blood glucose.", claims: ["NEU-MS-001"] },
      { action: "Offer disease-modifying therapy for relapsing disease through a specialist MS service, chosen by disease activity, risk profile and pregnancy plans", claims: ["NEU-MS-020"] },
    ],
    definitive: [
      { action: "Symptom management: oral baclofen first, then gabapentin, for spasticity; gabapentin for oscillopsia; amantadine or modafinil considered for fatigue via a specialist, with no vitamin B12 injections; assessment and treatment of bladder dysfunction (antimuscarinics, intermittent self-catheterisation); neuropathic pain agents; management of fatigue, mood and cognition", claims: ["NEU-MS-001","NEU-MS-020"] },
      { action: "Multidisciplinary rehabilitation with an MS specialist nurse, physiotherapy and occupational therapy; exercise, stopping smoking and annual comprehensive review", claims: ["NEU-MS-001"] },
    ],
    escalation: [
      { action: "Breakthrough disease on treatment: escalate to a higher-efficacy therapy (for example a monoclonal antibody) with monitoring for its specific risks, such as progressive multifocal leukoencephalopathy with natalizumab", claims: ["NEU-MS-020"] },
      { action: "Pregnancy planning: review medicines in advance, as several are harmful to the fetus; relapse risk falls during pregnancy and rises after delivery", claims: ["NEU-MS-020"] },
    ],
  },
  reasoning: [
    { answer: "Myelin made by oligodendrocytes allows fast saltatory conduction in CNS axons." },
    { answer: "Immune attack strips myelin in scattered plaques at different times." },
    { answer: "Conduction block causes relapses; incomplete repair and axonal loss cause accumulating disability." },
    { answer: "Episodes over days, such as optic neuritis, sensory symptoms or a brainstem syndrome, in a young adult, with recovery over weeks." },
    { answer: "Neuromyelitis optica spectrum disorder, vitamin B12 deficiency, cord compression, sarcoidosis, lupus, stroke, migraine aura, functional disorder." },
    { answer: "Bilateral severe visual loss, complete transverse myelitis, sudden onset in seconds, fever or a new sphincter disturbance suggest another diagnosis or need urgent imaging." },
    { answer: "Confirm with MRI, treat disabling relapses with steroids, reduce future relapses with DMT and manage each symptom actively." },
    { answer: "Infection causing a pseudo-relapse, pregnancy plans, highly active disease and progressive disease without relapses each change the treatment." },
  ],
  twist: {
    change: "A woman with established MS has two days of worse leg stiffness and fatigue. She also has urinary frequency and cloudy urine, and her temperature is 38.1 °C.",
    consequence: "This is likely a pseudo-relapse: fever and infection worsen conduction in old lesions. Treat the urinary tract infection; steroids are not indicated and could make the infection worse.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A woman with MS finds that her vision blurs after a hot bath and recovers within an hour. Explain why.",
      prompt: "What does heat do to conduction in a demyelinated axon?",
      keyPoints: ["Demyelinated axons conduct with a low safety factor", "Rise in temperature shortens the action potential and promotes conduction block", "No new inflammation", "Reverses on cooling"],
      model: "In a partly demyelinated optic nerve, conduction only just succeeds. A small rise in body temperature speeds sodium channel inactivation, the current generated falls below what is needed to excite the next segment and conduction blocks. No new damage has occurred, so function returns on cooling. This is Uhthoff's phenomenon.",
      rule: "Heat unmasks old lesions; it does not make new ones.",
    },
    q2: {
      kind: "recognition",
      stem: "On looking to the right, a patient's left eye fails to adduct and the right eye shows nystagmus. Convergence is preserved.",
      prompt: "Name the sign and the site of the lesion.",
      keyPoints: ["Failure of adduction", "Nystagmus of the abducting eye", "Convergence intact", "Medial longitudinal fasciculus on the side of failed adduction"],
      model: "Left internuclear ophthalmoplegia from a lesion of the left medial longitudinal fasciculus, the heavily myelinated tract linking the sixth nerve nucleus to the opposite third nerve nucleus. In a young adult, especially if bilateral, MS is the likeliest cause.",
      answerLabel: "Internuclear ophthalmoplegia",
      rule: "The eye that will not adduct names the side.",
    },
    q3: {
      kind: "investigation",
      stem: "A 31-year-old has optic neuritis and gives a history of an episode of leg numbness last year.",
      lead: "Which investigation is most useful to establish the diagnosis?",
      options: [
        { text: "MRI of brain and spinal cord with contrast", why: "Correct. It shows dissemination in space and time." },
        { text: "CT head", why: "Insensitive for demyelinating plaques.", errorType: "knowledge" },
        { text: "Nerve conduction studies", why: "Test peripheral nerves; MS affects the CNS.", errorType: "mechanism" },
        { text: "Electroencephalogram", why: "No role in diagnosing MS.", errorType: "guessing" },
        { text: "Serum antinuclear antibody alone", why: "Helps exclude a mimic but does not establish MS.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "MRI is the central investigation; CSF oligoclonal bands add support.",
      rule: "Suspected MS: MRI brain and cord.",
    },
    q4: {
      kind: "management",
      stem: "A woman with relapsing-remitting MS has four days of new right leg weakness that stops her working. She is afebrile and urinalysis is negative.",
      lead: "What is the most appropriate treatment for this episode?",
      options: [
        { text: "A short course of high-dose methylprednisolone", why: "Correct. It speeds recovery from a disabling relapse once infection is excluded." },
        { text: "Low-dose prednisolone for three months", why: "Prolonged low-dose steroids are not used for relapses.", errorType: "knowledge" },
        { text: "Start beta-interferon today to treat the relapse", why: "A DMT prevents future relapses; it does not treat the current one.", errorType: "mechanism" },
        { text: "Trimethoprim", why: "There is no evidence of infection.", errorType: "reading" },
        { text: "Bed rest and review in six weeks", why: "A disabling relapse merits treatment and early review.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Steroids shorten the relapse but do not alter long-term disability.",
      rule: "Disabling relapse, infection excluded: high-dose steroid.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old has severe bilateral optic neuritis followed by a spinal cord lesion extending over five vertebral segments on MRI. Brain MRI is normal.",
      lead: "Which test is most likely to give the diagnosis?",
      options: [
        { text: "Serum aquaporin-4 antibody", why: "Correct. Longitudinally extensive myelitis with severe optic neuritis suggests neuromyelitis optica spectrum disorder." },
        { text: "CSF oligoclonal bands", why: "Often absent in this condition and not specific.", errorType: "discrimination" },
        { text: "Visual evoked potentials", why: "Confirm optic nerve involvement but not the cause.", errorType: "application" },
        { text: "Serum vitamin D", why: "A risk association for MS, not a diagnostic test.", errorType: "knowledge" },
        { text: "Repeat brain MRI in a year", why: "Delays a diagnosis that needs different treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "MS cord lesions are usually short; a long lesion should prompt antibody testing, because some MS therapies can worsen neuromyelitis optica.",
      rule: "Long cord lesion: test for aquaporin-4.",
    },
  },
  levels: {
    "Genetic susceptibility plus environmental exposure": { beginner: "Inherited tendency plus triggers" },
    "Autoreactive lymphocytes cross the blood-brain barrier": { beginner: "Immune cells enter the brain and cord" },
    "Focal demyelination (plaques)": { beginner: "Patches of insulation are stripped away" },
    "Conduction slows or blocks": { beginner: "Signals slow or fail" },
    "Relapse: optic neuritis, numbness, weakness, ataxia": { beginner: "An attack: blurred vision, numbness, weakness" },
    "Remission: inflammation settles, partial remyelination": { beginner: "Recovery as the patch heals" },
    "MRI white matter lesions; CSF oligoclonal bands": { beginner: "Scan shows the patches" },
    "Axonal loss and progressive disability": { beginner: "Nerve fibres die; disability builds up" },
  },
  enquiry: {
    opening: "Modern treatments can almost abolish relapses, yet many people still slowly worsen.",
    questions: [
      {
        question: "Why does disability progress in people whose relapses have been suppressed?",
        status: "emerging",
        answer: {
          beginner: "Attacks are only part of the story. Behind the scenes a slower, smouldering process seems to wear away nerve fibres, and current medicines reach it less well.",
          student: "Progression appears to be driven by chronic active lesions with microglial activation at their edges, cortical demyelination, and inflammation trapped behind an intact blood-brain barrier, together with degeneration of chronically demyelinated axons. Peripheral immune suppression has less access to these.",
          advanced: "The concept of progression independent of relapse activity suggests that relapsing and progressive MS are points on one continuum rather than separate phases. Whether very early high-efficacy treatment prevents later progression is being tested; ageing and loss of remyelination capacity are likely contributors.",
        },
        discriminate: "Long-term follow-up comparing early high-efficacy therapy with stepwise escalation, with brain atrophy and disability as outcomes.",
        limits: "Imaging markers of smouldering lesions are still research tools, and observational comparisons of treatment strategies are prone to bias.",
        claims: ["NEU-MS-010"],
      },
    ],
  },
  sources: [S.ng220, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-MS-010", text: "Myelin and saltatory conduction, immune-mediated demyelination and plaque distribution, conduction block and Uhthoff's phenomenon, mechanisms of remission and of progression, risk associations including Epstein-Barr virus, clinical features of optic neuritis and internuclear ophthalmoplegia, and MRI and CSF findings. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-MS-001", text: "NG220: do not suspect MS from fatigue, depression, dizziness or vague sensory symptoms alone; confirm a neurological episode, exclude commoner causes and refer to a consultant neurologist; diagnose with history, examination, MRI and laboratory findings using the 2024 revised McDonald criteria; refer isolated optic neuritis to neurology. Relapse: new or worsening symptoms over 24 hours after stability without infection; exclude UTI and chest infection; not a relapse beyond 3 months; treat disabling relapses within 14 days with oral methylprednisolone 0.5 g daily for 5 days, IV 1 g daily for 3 to 5 days if oral fails or admission needed; no lower doses, no home supply. Fatigue: look for other causes, self-management, exercise, consider amantadine or modafinil via a specialist; no vitamin B12 injections or hyperbaric oxygen. Spasticity: oral baclofen first, gabapentin second, combination, then specialist team. Oscillopsia: gabapentin then memantine. Encourage exercise; annual comprehensive review including bone health. Disease-modifying treatment follows NICE technology appraisals.", source: "nice-ng220", locator: "Recommendations 1.1.3 to 1.1.9, 1.4.1, 1.5.3 to 1.5.35, 1.6.1 to 1.6.10, 1.7.1 to 1.7.10, 1.8.1", review: "unreviewed" },
    { id: "NEU-MS-020", text: "Blood tests for mimics; lumbar puncture and oligoclonal bands; evoked potentials and antibody tests; bladder management specifics; escalation of disease-modifying therapy; pregnancy planning. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
