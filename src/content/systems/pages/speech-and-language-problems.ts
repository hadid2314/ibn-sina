import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Speech and language problems (presentation), adults and children. Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const speechAndLanguageProblems: TopicPage = {
  slug: "speech-and-language-problems",
  vignette: {
    text:
      "A 69-year-old man is found by his wife at 09:30 talking in long fluent sentences that make no sense. He uses wrong words ('pass me the clock' for the cup) and does not follow simple requests, though he seems unaware of the problem. He was well when she left at 09:00. He moves all four limbs normally. His capillary glucose is 5.8 mmol/L.",
    question: "What is causing his speech problem, and what should happen first?",
    reveal:
      "Sudden fluent speech with word errors and poor comprehension is a receptive (Wernicke-type) aphasia, a language disorder from damage to the posterior dominant temporal lobe, here most likely an acute stroke. Without limb weakness it can be mistaken for confusion. Treat it as a stroke: call the stroke team, arrange an urgent CT head and assess for thrombolysis and thrombectomy, timing from when he was last known well.",
  },
  summary: {
    beginner:
      "Talking needs two things: the brain must find and understand words (language), and the muscles of the mouth and throat must say them clearly (speech). A stroke can suddenly take away the ability to find or understand words. Weak or poorly coordinated muscles make speech slurred. In children, late talking is often due to hearing problems or a delay in development, and needs checking early.",
    student:
      "Separate the problem: aphasia (dysphasia), a disorder of language from dominant hemisphere damage (expressive: non-fluent, effortful, comprehension relatively spared; receptive: fluent, paraphasic, poor comprehension; global; conduction with poor repetition); dysarthria, a disorder of articulation (cerebellar: slurred, scanning; spastic pseudobulbar; flaccid bulbar; extrapyramidal: quiet and monotonous; myasthenic: fatigable); dysphonia, a voice disorder of the larynx. Sudden onset is stroke until proven otherwise. In children, assess against milestones, test hearing, and look for autism, global developmental delay, developmental language disorder, or regression.",
    advanced:
      "The classic Broca and Wernicke model is a simplification: language depends on distributed dorsal and ventral streams, and subcortical and white matter lesions can cause aphasia. Progressive aphasia without stroke suggests a neurodegenerative cause (primary progressive aphasia, often frontotemporal lobar degeneration or atypical Alzheimer's disease). In children, loss of previously acquired words is never normal and needs prompt assessment.",
  },
  normal: {
    beginner: "One side of the brain, usually the left, handles words. Signals then go to the muscles of the lips, tongue and throat to make speech.",
    student:
      "Language is lateralised to the left hemisphere in most people: Broca area (inferior frontal) for expression and Wernicke area (posterior superior temporal) for comprehension, linked by the arcuate fasciculus. Articulation needs corticobulbar tracts, cerebellum, basal ganglia, cranial nerves V, VII, IX, X and XII, and muscles.",
    advanced: "Children acquire language through hearing and social interaction in a sensitive period; first words typically appear around 12 months and two-word phrases around 2 years.",
  },
  keyPoints: [
    "Decide whether the problem is language (aphasia), articulation (dysarthria) or voice (dysphonia).",
    "Sudden aphasia or dysarthria: stroke until proven otherwise; check glucose and call the stroke team.",
    "Fluent nonsense with poor comprehension is aphasia, not confusion.",
    "Dysarthria with swallowing difficulty: assess swallow before giving food or drink.",
    "A child who is late to talk needs a hearing test.",
    "Loss of words or skills a child already had is a red flag.",
  ],
  mechanism: [
    {
      id: "networks",
      kind: "trigger",
      label: "Dominant-hemisphere language networks drive motor speech output",
      why: {
        beginner: "The left side of the brain builds and understands words; nerves and muscles turn them into sound.",
        student: "Broca and Wernicke areas linked by the arcuate fasciculus; output via corticobulbar tracts, cerebellum, cranial nerves and bulbar muscles.",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "cortical",
      kind: "process",
      label: "Damage to dominant frontal or temporal language areas",
      from: [{ id: "networks", verb: "is disrupted by", type: "causes" }],
      predict: "A stroke in the left posterior temporal lobe: will speech be fluent or halting? Will understanding be intact?",
      why: {
        beginner: "A stroke, tumour or brain shrinkage damages the parts that handle words.",
        student: "Middle cerebral artery stroke most often; also tumour, abscess, encephalitis, head injury, primary progressive aphasia.",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "aphasia",
      kind: "sign",
      label: "Aphasia: expressive or receptive language failure",
      from: [{ id: "cortical", verb: "produces", type: "causes" }],
      why: {
        beginner: "The person cannot find words, or cannot understand them, even though the mouth works normally.",
        student: "Expressive: halting, effortful, telegraphic speech, frustration, often with right arm weakness. Receptive: fluent paraphasic speech, poor comprehension, reduced awareness.",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "motor",
      kind: "process",
      label: "Impaired control of the speech muscles",
      from: [{ id: "networks", verb: "fails at the output stage through", type: "causes" }],
      why: {
        beginner: "The words are right but the muscles that say them are weak, stiff or uncoordinated.",
        student: "Cerebellar disease (alcohol, multiple sclerosis, stroke), pseudobulbar and bulbar palsy (stroke, motor neurone disease), Parkinson's disease, myasthenia gravis.",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "dysarthria",
      kind: "sign",
      label: "Dysarthria: slurred speech with normal language",
      from: [{ id: "motor", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Speech sounds slurred or drunk, but the person writes and understands normally.",
        student: "Scanning or staccato (cerebellar), spastic with brisk jaw jerk (pseudobulbar), nasal with tongue wasting (bulbar), quiet monotonous (Parkinson's), fatigable (myasthenia).",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "aspiration",
      kind: "complication",
      label: "Unsafe swallow and aspiration pneumonia",
      from: [{ id: "motor", verb: "with bulbar weakness risks", type: "risk" }],
      why: {
        beginner: "The same muscles are used to swallow, so food or drink may go into the lungs.",
        student: "Dysphagia commonly accompanies dysarthria after stroke and in motor neurone disease; screen swallow before oral intake.",
      },
      claims: ["NEP-SPL-010", "NEP-SPL-020"],
    },
    {
      id: "development",
      kind: "process",
      label: "Language development is disrupted in childhood",
      from: [{ id: "networks", verb: "fails to develop normally when", type: "causes" }],
      why: {
        beginner: "Children learn to talk by hearing and interacting. Poor hearing or differences in development slow this.",
        student: "Hearing loss (glue ear, congenital), autism spectrum disorder, global developmental delay, developmental language disorder, speech sound disorders, stammering, neglect.",
      },
      claims: ["NEP-SPL-010"],
    },
    {
      id: "hearing",
      kind: "lab",
      label: "Hearing loss on audiology",
      from: [{ id: "development", verb: "is uncovered by", type: "reveals" }],
      why: {
        beginner: "A hearing test may show the child cannot hear speech clearly.",
        student: "Otitis media with effusion is the commonest treatable cause in young children; congenital sensorineural loss is usually detected by newborn screening but can be missed or acquired.",
      },
      claims: ["NEP-SPL-010", "NEP-SPL-020"],
    },
    {
      id: "late",
      kind: "symptom",
      label: "Late or unclear talking for age",
      from: [{ id: "development", verb: "is noticed as", type: "causes" }],
      why: {
        beginner: "The child says fewer words than expected, or is hard to understand.",
        student: "Check other domains (social communication, motor, play) and look for regression; isolated delay differs from global delay or autism.",
      },
      claims: ["NEP-SPL-010"],
    },
  ],
  mindMap: [
    { label: "Language (aphasia)", items: ["Stroke", "Tumour or abscess", "Encephalitis", "Head injury", "Primary progressive aphasia"] },
    { label: "Articulation (dysarthria)", items: ["Cerebellar disease", "Pseudobulbar palsy", "Bulbar palsy", "Parkinson's disease", "Myasthenia gravis", "Alcohol or drug intoxication"] },
    { label: "Voice (dysphonia)", items: ["Laryngitis", "Recurrent laryngeal nerve palsy", "Laryngeal cancer", "Vocal cord nodules"] },
    { label: "Children", items: ["Hearing loss", "Autism spectrum disorder", "Global developmental delay", "Developmental language disorder", "Speech sound disorder", "Stammering"] },
    { label: "Red flags", items: ["Sudden onset", "Weakness or facial droop", "Swallowing difficulty", "Regression in a child", "Progressive decline", "Hoarseness over three weeks in a smoker"] },
    { label: "Key tests", items: ["Glucose", "CT head", "Bedside swallow screen", "Audiology", "Developmental assessment", "Speech and language therapy assessment"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset: sudden (stroke), gradual (degenerative, tumour) or developmental", node: "networks", claims: ["NEP-SPL-010"] },
      { text: "Word-finding difficulty or not understanding what is said", node: "aphasia" },
      { text: "Slurred speech, choking or coughing on drinks", node: "dysarthria", presents: ["swallowing-problems"] },
      { text: "Hoarse or weak voice", node: "motor", presents: ["hoarseness-and-voice-change"] },
      { text: "In a child: words for age, understanding, social interaction, play, hearing concerns, loss of skills", node: "late", presents: ["hearing-loss", "worried-parent", "behavioural-difficulties-in-childhood"] },
    ],
    signs: [
      { text: "Fluency, comprehension, repetition and naming on testing", node: "aphasia" },
      { text: "Right-sided weakness or facial droop with expressive aphasia", node: "cortical", presents: ["limb-weakness", "facial-weakness"] },
      { text: "Cerebellar signs, tongue wasting and fasciculation, brisk jaw jerk, parkinsonism", node: "dysarthria", presents: ["unsteadiness", "fasciculation"] },
      { text: "Wet voice or cough after a sip of water", node: "aspiration" },
    ],
    labs: [
      { text: "Capillary glucose (hypoglycaemia mimics stroke)", node: "cortical" },
      { text: "Audiology in any child with delayed speech", node: "hearing" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside language and speech assessment: fluency, comprehension, repetition, naming, reading and writing; articulation",
        shows: {
          beginner: "Simple tests tell whether the problem is with words or with the mouth muscles.",
          student: "Separates aphasia types from dysarthria and dysphonia, and guides localisation.",
        },
        node: "networks",
        claims: ["NEP-SPL-020"],
      },
      { test: "Capillary glucose and neurological examination", shows: "Excludes hypoglycaemia; finds associated focal signs.", node: "cortical", claims: ["NEP-SPL-020"] },
      { test: "Bedside swallow screen before oral intake", shows: "Unsafe swallow needing specialist assessment.", node: "aspiration", claims: ["NEP-SPL-020"] },
    ],
    confirmatory: [
      { test: "Urgent CT head (and CT angiography if thrombectomy is considered) for sudden onset", shows: "Haemorrhage, infarct or large-vessel occlusion.", node: "cortical", claims: ["NEP-SPL-020"] },
      { test: "Formal audiology for a child with speech or language delay", shows: "Conductive or sensorineural hearing loss.", node: "hearing", claims: ["NEP-SPL-020"] },
    ],
    definitive: [
      { test: "MRI brain, specialist speech and language therapy assessment, developmental or neurological assessment", shows: "Cause and type of disorder; autism or global delay in children; degenerative or demyelinating disease in adults.", node: "development", claims: ["NEP-SPL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden speech or language disturbance: treat as stroke; check glucose, urgent CT and stroke team; thrombolysis within 4.5 hours of last known well and thrombectomy if eligible", claims: ["NEP-SPL-001", "NEP-SPL-020"] },
      { action: "Keep nil by mouth until the swallow is screened when dysarthria or stroke is present", claims: ["NEP-SPL-020"] },
    ],
    firstLine: [
      { action: "Refer for speech and language therapy assessment and support for communication and swallowing", claims: ["NEP-SPL-020"] },
      { action: "Child with delayed talking: hearing test, developmental review, and referral to speech and language therapy; community paediatrics if other domains are affected", claims: ["NEP-SPL-001", "NEP-SPL-020"] },
    ],
    definitive: [
      { action: "Treat the cause: stroke care and secondary prevention, treatment of glue ear, management of neuromuscular or degenerative disease", claims: ["NEP-SPL-020"] },
    ],
    escalation: [
      { action: "Regression of language in a child, progressive dysarthria with fasciculations, or progressive aphasia without stroke: specialist (paediatric or neurology) referral", claims: ["NEP-SPL-001", "NEP-SPL-020"] },
      { action: "Persistent hoarseness, especially in a smoker: urgent ENT referral", claims: ["NEP-SPL-020"] },
    ],
  },
  reasoning: [
    { answer: "Dominant-hemisphere networks build and understand language; motor pathways, cerebellum and bulbar muscles articulate it." },
    { answer: "Language areas are damaged (aphasia), the motor output fails (dysarthria), the voice box is affected (dysphonia), or language fails to develop in childhood." },
    { answer: "Communication fails; bulbar weakness threatens the swallow; untreated childhood delay affects learning and behaviour." },
    { answer: "Word-finding or comprehension failure, slurred speech with normal language, hoarseness, or late talking for age." },
    { answer: "Adults: stroke (commonest and most dangerous), then neurodegenerative and neuromuscular disease, tumour, intoxication. Children: hearing loss, developmental language disorder, autism, global delay." },
    { answer: "Sudden onset, focal weakness, unsafe swallow, rapid progression, regression in a child." },
    { answer: "Treat sudden onset as stroke, protect the airway and swallow, then assess with speech and language therapy and treat the cause." },
    { answer: "Time of onset, swallow safety, other neurological signs and, in children, hearing and other developmental domains change the plan." },
  ],
  twist: {
    change: "Instead, a 2-year-old girl says only three words. She points, plays pretend and responds to her name only when she can see her mother's face. She had several ear infections last winter.",
    consequence: "Good social communication with poor speech and a history of ear infections suggests hearing loss, probably glue ear: arrange audiology, then speech and language therapy referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with a left frontal stroke speaks haltingly but understands well, whereas one with a left posterior temporal stroke speaks fluently but makes no sense.",
      prompt: "Which language functions do Broca and Wernicke areas serve?",
      keyPoints: ["Broca area: expressive output planning", "Wernicke area: comprehension and word selection", "Frontal damage: non-fluent, comprehension spared", "Temporal damage: fluent paraphasic speech, poor comprehension"],
      model: "The inferior frontal (Broca) area plans language output, so damage leaves comprehension relatively intact but makes speech effortful and non-fluent. The posterior temporal (Wernicke) area handles comprehension and word selection, so damage leaves fluent but paraphasic speech that the patient cannot monitor.",
      rule: "Front: output; back: understanding.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman's speech suddenly became slurred 30 minutes ago, with left facial droop. Glucose is normal.",
      prompt: "What is the most dangerous cause and the first action?",
      keyPoints: ["Sudden dysarthria and facial weakness", "Acute stroke", "Urgent CT head and stroke team", "Assess for thrombolysis or thrombectomy"],
      model: "Acute stroke. Call the stroke team and arrange an urgent CT head to exclude haemorrhage, then assess for thrombolysis and thrombectomy; keep nil by mouth until the swallow is screened.",
      answerLabel: "Stroke: urgent CT",
      rule: "Sudden speech change: think stroke.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 50-year-old man has slurred speech. He writes a correct, grammatical sentence, understands commands and names objects accurately. He has an intention tremor and nystagmus.",
      lead: "What type of speech problem is this?",
      options: [
        { text: "Cerebellar dysarthria", why: "Correct. Language is intact; slurred, scanning speech with cerebellar signs." },
        { text: "Expressive aphasia", why: "Writing and naming would also be affected.", errorType: "discrimination" },
        { text: "Receptive aphasia", why: "Comprehension would be impaired.", errorType: "discrimination" },
        { text: "Dysphonia", why: "A voice disorder from the larynx, not slurring with cerebellar signs.", errorType: "knowledge" },
        { text: "Bulbar palsy", why: "Would show tongue wasting and fasciculation, not nystagmus and intention tremor.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Normal written language separates dysarthria from aphasia; cerebellar signs localise it.",
      rule: "Writes normally: dysarthria, not aphasia.",
    },
    q4: {
      kind: "investigation",
      stem: "An 18-month-old boy has no words. He was born at term and passed newborn hearing screening. He has had recurrent ear infections.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Formal hearing assessment", why: "Correct. Hearing loss must be excluded in any child with speech delay, even after a normal newborn screen." },
        { text: "MRI brain", why: "Not first-line for isolated speech delay.", errorType: "sequencing" },
        { text: "Chromosomal microarray", why: "Considered with global delay or dysmorphism.", errorType: "sequencing" },
        { text: "EEG", why: "Only if seizures or regression suggest an epileptic cause.", errorType: "knowledge" },
        { text: "Reassure and review at 3 years", why: "Delays diagnosis of treatable hearing loss.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Glue ear can develop after a normal newborn screen.",
      rule: "Late talker: test hearing first.",
    },
    q5: {
      kind: "management",
      stem: "A man admitted with a stroke has slurred speech and coughs after a sip of water on screening.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Keep nil by mouth and refer for specialist swallow assessment", why: "Correct. Unsafe swallow risks aspiration pneumonia." },
        { text: "Give thickened fluids without assessment", why: "Consistency should follow specialist assessment.", errorType: "sequencing" },
        { text: "Give oral medicines as normal", why: "Risks aspiration; route needs review.", errorType: "application" },
        { text: "Start prophylactic antibiotics", why: "Do not prevent aspiration.", errorType: "knowledge" },
        { text: "Discharge with outpatient therapy", why: "Unsafe swallow needs inpatient management.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Speech and swallowing share bulbar muscles; protect the airway until the swallow is assessed.",
      rule: "Failed swallow screen: nil by mouth, refer.",
    },
  },
  levels: {
    "Dominant-hemisphere language networks drive motor speech output": { beginner: "Brain builds words; muscles say them" },
    "Damage to dominant frontal or temporal language areas": { beginner: "Word centres are damaged" },
    "Aphasia: expressive or receptive language failure": { beginner: "Cannot find or understand words" },
    "Impaired control of the speech muscles": { beginner: "Speech muscles do not work well" },
    "Dysarthria: slurred speech with normal language": { beginner: "Slurred speech, words correct" },
    "Unsafe swallow and aspiration pneumonia": { beginner: "Food may go into the lungs" },
    "Language development is disrupted in childhood": { beginner: "A child's language is slow to develop" },
    "Hearing loss on audiology": { beginner: "Hearing test shows poor hearing" },
    "Late or unclear talking for age": { beginner: "Late or unclear talking" },
  },
  enquiry: {
    opening: "Some people recover language well after a large left-hemisphere stroke; others with smaller strokes do not.",
    questions: [
      {
        question: "How does the brain recover language after a stroke?",
        status: "emerging",
        answer: {
          beginner: "Undamaged parts of the brain, on both sides, can gradually take over some of the work, helped by therapy.",
          student: "Early recovery reflects resolving oedema and penumbra; later recovery involves reorganisation in surviving left-hemisphere areas and, to a variable extent, the right hemisphere.",
          advanced: "Whether right-hemisphere recruitment helps or hinders long-term recovery is debated; lesion size and site, white matter tract integrity and the intensity of therapy seem to predict outcome.",
        },
        discriminate: "If right-hemisphere activity were always helpful, suppressing it should worsen language; studies give mixed results.",
        limits: "Studies are small, mix aphasia types and timing, and therapy intensity varies widely.",
        claims: ["NEP-SPL-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-SPL-010", text: "Language lateralisation, Broca and Wernicke areas and the arcuate fasciculus; aphasia types; dysarthria types (cerebellar, pseudobulbar, bulbar, extrapyramidal, myasthenic) and dysphonia; link between dysarthria and dysphagia; childhood language development milestones (first words around 12 months, two-word phrases around 2 years) and causes of delay including hearing loss and glue ear; primary progressive aphasia; recovery after stroke. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-SPL-001", text: "NICE NG127: refer adults with sudden-onset speech or language disturbance immediately for assessment for a vascular event on the local stroke pathway. For progressive slurred or disrupted speech, refer for neuromuscular assessment (urgently if swallowing is impaired, immediately if breathless at rest or lying flat). Consider referring persistent unexplained dysphonia for laryngeal dystonia assessment once ENT examination has excluded a structural cause or cancer; dysphonia can be an early sign of Parkinson's disease. In children, refer urgently new-onset slurred or disrupted speech not due to medicines, drugs or alcohol; consider speech and language referral for abnormal speech development over 2 years; speech and language delay or regression can be a sign of autism.", source: "nice-ng127", locator: "Recommendations 1.13.1 to 1.13.4, 1.29.1 to 1.29.3", review: "unreviewed" },
    { id: "NEP-SPL-020", text: "Bedside language and speech assessment; capillary glucose; sudden onset treated as stroke with urgent CT, thrombolysis within 4.5 hours of last known well and thrombectomy if eligible; swallow screen and nil by mouth until assessed; speech and language therapy referral; audiology and developmental review in children with delayed talking; specialist referral for regression or progressive disorders; urgent ENT referral for persistent hoarseness. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
