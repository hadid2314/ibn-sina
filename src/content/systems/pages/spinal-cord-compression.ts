import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Spinal cord compression, centred on metastatic cord compression with the other causes as contrasts.
 * Teaching draft, not clinically reviewed. Imaging timings and treatment not yet checked against UK guidance.
 */
export const spinalCordCompression: TopicPage = {
  slug: "spinal-cord-compression",
  vignette: {
    text:
      "A 71-year-old man treated for prostate cancer three years ago has had six weeks of pain between his shoulder blades. It wakes him at night, is worse when he lies flat or coughs, and wraps around his chest like a tight band. Over the past three days his legs have felt heavy, he has stumbled on the stairs, and this morning he could not tell whether his bladder was full. His legs are stiff and weak, the knee jerks are brisk, both plantar responses are upgoing and pinprick is reduced below the level of the nipples.",
    question: "Where is the lesion, and why does every hour matter now that his legs are weak?",
    reveal:
      "Metastatic spinal cord compression at about the fourth thoracic level. Tumour in a vertebra has extended into the spinal canal and is squeezing the cord. Function that is lost before treatment is rarely regained, so the aim is to treat while he can still walk. He needs to be discussed immediately with the cord compression coordinator, given dexamethasone, and have an MRI of the whole spine within 24 hours, followed by urgent surgery or radiotherapy.",
  },
  summary: {
    beginner:
      "The spinal cord carries messages between the brain and the body through a narrow bony tunnel in the spine. If something presses on it, most often cancer that has spread to the bones of the spine, messages are blocked below that point. Back pain usually comes first, then weak legs, numbness and loss of bladder and bowel control. It is an emergency because fast treatment can save the ability to walk.",
    student:
      "Spinal cord compression is a neurosurgical and oncological emergency. Causes: vertebral metastases (breast, prostate, lung, kidney, myeloma), central disc prolapse, epidural abscess or haematoma, trauma and primary tumours. Metastatic spinal cord compression (MSCC) most often affects the thoracic spine. Back pain precedes neurology: pain that is thoracic, nocturnal, worse lying flat or on straining, or radiating in a band. Then come upper motor neurone (UMN) weakness below the lesion, a sensory level, and late bladder and bowel dysfunction. Compression below the end of the cord (about L1) gives cauda equina syndrome with lower motor neurone (LMN) signs. Investigation is urgent magnetic resonance imaging (MRI) of the whole spine. Management: dexamethasone, spinal stability precautions, and definitive surgical decompression or radiotherapy, with the best outcomes in patients who are still walking at treatment.",
    advanced:
      "Injury is initially from venous congestion and vasogenic oedema of white matter, which is why steroids can produce early improvement; continued compression leads to arterial compromise and infarction, after which recovery is unlikely. Tumour reaches the epidural space most often by posterior extension from the vertebral body, so anterior cord compression is typical. The anatomical level of cord compression may lie several segments above the clinical sensory level, and multiple levels are frequently involved, which is why the whole spine is imaged. Acute severe compression can produce spinal shock, with flaccidity and absent reflexes below the lesion that mimic an LMN picture.",
  },
  normal: {
    beginner: "The spinal cord runs inside the backbone from the skull to just below the ribs. Below that the tunnel holds a bundle of loose nerves.",
    student:
      "The cord ends at about the L1 to L2 vertebral level as the conus medullaris; below it lies the cauda equina of lumbar and sacral roots. Corticospinal tracts (motor) and dorsal columns (vibration and joint position) cross in the brainstem; spinothalamic fibres (pain and temperature) cross within a segment or two of entry. Sacral segments supply the bladder, bowel and perineum.",
    advanced: "Cord segments lie higher than the vertebrae of the same number, so a thoracic vertebral lesion compresses a lower-numbered cord segment than its bony level suggests.",
  },
  keyPoints: [
    "Cancer plus new back pain: think spinal metastases; with any neurology, think cord compression.",
    "Pain comes first; weakness, sensory level and sphincter loss come later.",
    "Cord: UMN signs below the lesion. Cauda equina: LMN signs, saddle numbness, retention.",
    "Whole-spine MRI within 24 hours when there are neurological symptoms or signs.",
    "Walking at the time of treatment is the best predictor of walking afterwards.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Vertebral metastasis, disc, abscess, haematoma or trauma",
      why: {
        beginner: "Cancer that has spread to the spine is the commonest cause. A slipped disc, an infection, a bleed or an injury can do the same.",
        student: "Metastases from breast, prostate, lung and kidney, and myeloma, account for most non-traumatic cases. Epidural abscess is suggested by fever, diabetes, immunosuppression or injecting drug use; haematoma by anticoagulation or a recent spinal procedure.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "bone",
      kind: "symptom",
      label: "Back pain: nocturnal, worse lying or straining, band-like",
      from: [{ id: "cause", verb: "destroying bone and irritating roots causes", type: "causes" }],
      why: {
        beginner: "The damaged bone aches, especially at night, and a trapped nerve root sends pain round the body like a belt.",
        student: "Periosteal stretch and vertebral collapse cause local pain; root compression causes radicular band-like pain. Lying flat and Valsalva manoeuvres raise epidural venous pressure. Pain often precedes neurological signs by weeks.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "canal",
      kind: "process",
      label: "Mass encroaches on the spinal canal and compresses the cord",
      from: [{ id: "cause", verb: "extends into the epidural space, so", type: "causes" }],
      why: {
        beginner: "The growth pushes into the tunnel and squeezes the cord.",
        student: "Epidural tumour, retropulsed bone fragments or pus narrow the canal. The thoracic canal is the tightest, so compression there causes signs early.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Venous congestion and cord oedema, then ischaemia",
      from: [{ id: "canal", verb: "obstructs the epidural veins, causing", type: "causes" }],
      predict: "Early injury is from swelling and later injury from infarction. Which of the two can be reversed, and what does that imply for timing?",
      why: {
        beginner: "At first the cord is swollen but alive. If the squeeze continues its blood supply fails and the damage becomes permanent.",
        student: "Venous obstruction produces vasogenic oedema and demyelination, which are reversible; prolonged compression impairs arterial supply and causes infarction, which is not.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "umn",
      kind: "sign",
      label: "Spastic weakness, brisk reflexes, upgoing plantars below the lesion",
      from: [{ id: "oedema", verb: "interrupting the corticospinal tracts gives", type: "causes" }],
      why: "Descending motor pathways are blocked, so UMN signs appear below the level. Roots at the level of compression may give a band of LMN signs, and very acute compression can be flaccid at first.",
      claims: ["NEU-SCC-010"],
    },
    {
      id: "level",
      kind: "sign",
      label: "Sensory level",
      from: [{ id: "oedema", verb: "interrupting ascending tracts gives", type: "causes" }],
      why: {
        beginner: "Feeling is lost below a line across the body, which points to where the cord is squeezed.",
        student: "Loss of sensation below a dermatomal level localises the lesion to that cord segment or above. Hemicord compression gives a Brown-Séquard pattern.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI whole spine: compression, often at several levels",
      from: [{ id: "canal", verb: "is shown by", type: "reveals" }],
      why: "Shows the level and cause of compression, the state of the cord and other deposits that would change the treatment field or the operation.",
      claims: ["NEU-SCC-010"],
    },
    {
      id: "sphincter",
      kind: "complication",
      label: "Urinary retention and loss of bowel control",
      from: [{ id: "oedema", verb: "progressing to affect autonomic pathways causes", type: "risk" }],
      why: {
        beginner: "The messages that control the bladder and bowel are cut off. This is a late sign.",
        student: "Interruption of descending autonomic pathways or sacral segments causes painless retention with overflow, constipation and incontinence, and carries a poor prognosis for recovery.",
      },
      claims: ["NEU-SCC-010"],
    },
    {
      id: "para",
      kind: "complication",
      label: "Permanent paraplegia",
      from: [{ id: "oedema", verb: "left untreated ends in infarction and", type: "risk" }],
      why: "Once the cord has infarcted, decompression does not restore function. Paraplegia brings pressure ulcers, venous thromboembolism, infection and loss of independence.",
      claims: ["NEU-SCC-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Metastases: breast, prostate, lung, kidney", "Myeloma and lymphoma", "Central disc prolapse", "Epidural abscess", "Epidural haematoma", "Trauma", "Primary spinal tumours"] },
    { label: "Warning pain", items: ["Thoracic or cervical site", "Worse at night or lying flat", "Worse on coughing or straining", "Band-like radiation", "Progressive and unremitting"] },
    { label: "Cord signs", items: ["Spastic paraparesis", "Brisk reflexes", "Extensor plantars", "Sensory level", "Late sphincter loss"] },
    { label: "Cauda equina signs", items: ["Flaccid weakness", "Absent ankle jerks", "Saddle anaesthesia", "Urinary retention", "Reduced anal tone"] },
    { label: "Treatment", items: ["Dexamethasone", "Spinal precautions", "Surgical decompression and stabilisation", "Radiotherapy", "Analgesia", "Bladder and bowel care", "Thromboprophylaxis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Back or neck pain that is nocturnal, progressive, worse lying flat or on straining", node: "bone", presents: ["back-pain", "neck-pain-stiffness"] },
      { text: "Band-like pain around the chest or abdomen", node: "bone", presents: ["back-pain"] },
      { text: "Heavy, weak or unsteady legs; difficulty with stairs; falls", node: "umn", presents: ["limb-weakness", "abnormal-gait", "falls"] },
      { text: "Numbness or tingling in the legs or trunk", node: "level", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Difficulty passing urine, loss of the sensation of filling, constipation or incontinence", node: "sphincter", presents: ["urinary-symptoms", "faecal-incontinence"] },
    ],
    signs: [
      { text: "Spinal tenderness on percussion", node: "bone" },
      { text: "Increased tone, pyramidal weakness, brisk reflexes and extensor plantars below the lesion", node: "umn" },
      { text: "Sensory level to pinprick", node: "level" },
      { text: "Palpable bladder; reduced perianal sensation and anal tone", node: "sphincter" },
    ],
    labs: [
      { text: "MRI whole spine confirms the level and cause", node: "mri" },
      { text: "Raised inflammatory markers with an abscess; raised calcium, abnormal protein electrophoresis or prostate-specific antigen with malignancy", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full neurological examination of the limbs, sensory level, perianal sensation and anal tone, with a bladder scan",
        shows: {
          beginner: "Finds how much function has been lost and roughly where the cord is being squeezed. A scan of the bladder shows whether it is failing to empty.",
          student: "Distinguishes cord (UMN) from cauda equina (LMN) patterns, defines a sensory level and identifies retention. Record walking ability: it guides urgency and prognosis.",
        },
        node: "umn",
        claims: ["NEU-SCC-020"],
      },
      { test: "Full blood count, inflammatory markers, renal function, calcium, clotting; blood cultures if febrile", shows: "Looks for infection, myeloma, hypercalcaemia and coagulopathy, and prepares for surgery.", node: "cause", claims: ["NEU-SCC-020"] },
    ],
    confirmatory: [
      {
        test: "MRI of the whole spine",
        shows: "Within 24 hours when there are neurological symptoms or signs suggesting cord compression, and sooner if deteriorating. Pain suggestive of spinal metastases without neurology is imaged within 1 week. Plain radiographs do not exclude the diagnosis.",
        node: "mri",
        claims: ["NEU-SCC-001"],
      },
    ],
    definitive: [
      { test: "CT when MRI is contraindicated or to assess bony stability; biopsy when there is no known primary", shows: "CT defines bone destruction for surgical planning. Tissue diagnosis guides oncological treatment when the cancer is not already known.", node: "canal", claims: ["NEU-SCC-001", "NEU-SCC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected cord compression with neurological signs: contact the MSCC coordinator or on-call spinal or oncology team immediately; do not wait for imaging to make the call", claims: ["NEU-SCC-001"] },
      { action: "Pain or neurology suggesting spinal instability: immobilise without delay, lying flat or with partial elevation, until stability is assessed", claims: ["NEU-SCC-001"] },
      { action: "Dexamethasone 16 mg by mouth as soon as possible for suspected metastatic compression with neurology, then 16 mg daily until surgery or radiotherapy; stop if compression is ruled out; gastric protection and blood glucose monitoring", detail: "Steroids are avoided before biopsy when lymphoma is a strong possibility, because they can obscure the tissue diagnosis.", claims: ["NEU-SCC-001", "NEU-SCC-020"] },
    ],
    firstLine: [
      { action: "Analgesia, including opioids when needed", claims: ["NEU-SCC-020"] },
      { action: "Bladder catheterisation for retention, bowel care, pressure area care and venous thromboembolism prophylaxis", claims: ["NEU-SCC-020"] },
    ],
    definitive: [
      { action: "Surgical decompression with stabilisation for suitable patients, ideally before the ability to walk is lost; urgent radiotherapy when surgery is not appropriate", detail: "The choice depends on spinal stability, the number of levels, tumour type, fitness and overall prognosis. Radiotherapy for people unsuitable for surgery is given urgently, within 24 hours, usually as a single 8 Gy fraction, unless complete paraplegia has lasted 2 weeks or more with pain controlled, or the overall prognosis is very poor.", claims: ["NEU-SCC-001", "NEU-SCC-020"] },
      { action: "Non-malignant causes: urgent surgical decompression for central disc prolapse or haematoma; drainage and prolonged intravenous antibiotics for epidural abscess", claims: ["NEU-SCC-020"] },
    ],
    escalation: [
      { action: "Established paraplegia: rehabilitation, discharge planning and palliative care focused on comfort, continence and skin", claims: ["NEU-SCC-020"] },
      { action: "People with cancer at risk of spinal metastases should be told which symptoms to report and whom to contact", claims: ["NEU-SCC-020"] },
    ],
  },
  reasoning: [
    { answer: "The cord carries motor, sensory and autonomic traffic through a narrow bony canal and ends at about L1." },
    { answer: "A mass in the epidural space, most often tumour from a vertebra, compresses it." },
    { answer: "Venous congestion and oedema impair conduction; continued pressure infarcts the cord, causing permanent paralysis and sphincter loss." },
    { answer: "Spinal pain with warning features, then leg weakness, a sensory level and late bladder or bowel disturbance." },
    { answer: "Cauda equina syndrome, transverse myelitis, Guillain-Barré syndrome, spinal cord infarction, vitamin B12 deficiency, parasagittal brain lesion." },
    { answer: "New difficulty walking, a sensory level, urinary retention or saddle numbness." },
    { answer: "Call the coordinator, protect the spine, give steroids, image the whole spine within 24 hours and decompress or irradiate." },
    { answer: "Fever and risk factors suggest abscess and antibiotics with drainage; LMN signs with saddle numbness suggest cauda equina; no known cancer means biopsy is needed." },
  ],
  twist: {
    change: "The patient is a 38-year-old with sudden severe low back pain after lifting, pain down both legs, numbness around the anus and genitals, and difficulty starting to pass urine. His ankle jerks are absent and the plantars are flexor.",
    consequence: "The compression is below the end of the cord: cauda equina syndrome, most often from a large central lumbar disc prolapse. The signs are LMN. He needs an emergency MRI of the lumbar spine and urgent surgical decompression; steroids and radiotherapy have no role.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with thoracic cord compression has spastic legs with brisk reflexes, whereas a patient with compression of the lumbar canal at L4 has floppy legs with absent reflexes.",
      prompt: "Where does the spinal cord end?",
      keyPoints: ["Cord ends at about L1 to L2", "Thoracic lesion interrupts corticospinal tracts: UMN signs below", "Below L1 only nerve roots (cauda equina) are present", "Root compression is an LMN lesion"],
      model: "The cord ends at about the L1 to L2 vertebral level. Thoracic compression interrupts descending corticospinal fibres above the anterior horn cells for the legs, so reflex arcs are intact but disinhibited: tone and reflexes increase and the plantars are extensor. At L4 there is no cord, only the roots of the cauda equina; compressing them interrupts the reflex arc itself, giving flaccid weakness and absent reflexes.",
      rule: "Cord gives UMN signs; cauda equina gives LMN signs.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman with breast cancer has four weeks of mid-thoracic pain that is worse at night and when she sneezes. Neurological examination is normal.",
      prompt: "What does this pain suggest, and what should happen?",
      keyPoints: ["Known cancer", "Thoracic site", "Nocturnal and worse on straining", "Urgent MRI of the whole spine before neurology develops"],
      model: "Spinal metastases with a risk of cord compression. She should be discussed with the MSCC coordinator and have an MRI of the whole spine within about a week, sooner if any neurological symptom appears.",
      answerLabel: "Suspected spinal metastases",
      rule: "Treat the pain as a warning; do not wait for weak legs.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with lung cancer has two days of leg weakness and a sensory level at the umbilicus.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "MRI of the whole spine within 24 hours", why: "Correct. It shows the level, the cause and any additional sites." },
        { text: "Plain radiographs of the thoracic spine", why: "Insensitive and cannot show the cord.", errorType: "knowledge" },
        { text: "MRI of the lumbar spine only", why: "A sensory level at the umbilicus localises to the thoracic cord, and other levels are often involved.", errorType: "application" },
        { text: "Isotope bone scan", why: "Shows bone deposits but not compression of the cord.", errorType: "discrimination" },
        { text: "Outpatient MRI in two weeks", why: "Neurological signs make this an emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The whole spine is imaged because compression is often at more than one level and the clinical level can be misleading.",
      rule: "Neurology plus cancer: whole-spine MRI within 24 hours.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman with known myeloma has new leg weakness and thoracic pain. MRI is booked for later today.",
      lead: "What should be given while awaiting imaging?",
      options: [
        { text: "Dexamethasone with gastric protection", why: "Correct. It reduces cord oedema while definitive treatment is arranged." },
        { text: "Intravenous antibiotics", why: "There is nothing to suggest an abscess.", errorType: "discrimination" },
        { text: "A non-steroidal anti-inflammatory drug alone", why: "Analgesia without addressing cord oedema; also a risk in myeloma kidney disease.", errorType: "application" },
        { text: "Physiotherapy to mobilise", why: "The spine may be unstable; she should be nursed flat until assessed.", errorType: "sequencing" },
        { text: "Nothing until the MRI result is known", why: "Delay risks irreversible loss of function.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Steroids are started on clinical suspicion and reviewed once the treatment plan is made.",
      rule: "Suspect, steroid, scan, then surgery or radiotherapy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old man who injects drugs has a week of severe thoracic back pain, a temperature of 38.6 °C and, since this morning, weak legs. C-reactive protein is very high.",
      lead: "What is the most likely cause of his cord compression?",
      options: [
        { text: "Spinal epidural abscess", why: "Correct. Fever, back pain and neurological deficit with a risk factor for bacteraemia." },
        { text: "Metastatic cancer", why: "Possible, but fever and injecting drug use point to infection.", errorType: "discrimination" },
        { text: "Central disc prolapse", why: "Does not cause fever or very high inflammatory markers.", errorType: "reading" },
        { text: "Guillain-Barré syndrome", why: "Causes areflexic weakness without severe focal spinal pain or fever.", errorType: "discrimination" },
        { text: "Mechanical back pain", why: "Does not cause leg weakness or fever.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "He needs emergency MRI, blood cultures, intravenous antibiotics and urgent surgical drainage.",
      rule: "Back pain, fever and neurology: epidural abscess.",
    },
  },
  levels: {
    "Vertebral metastasis, disc, abscess, haematoma or trauma": { beginner: "Cancer in the spine, a slipped disc, infection or injury" },
    "Back pain: nocturnal, worse lying or straining, band-like": { beginner: "Back pain at night, like a tight band" },
    "Mass encroaches on the spinal canal and compresses the cord": { beginner: "Something presses on the spinal cord" },
    "Venous congestion and cord oedema, then ischaemia": { beginner: "The cord swells, then loses its blood supply" },
    "Spastic weakness, brisk reflexes, upgoing plantars below the lesion": { beginner: "Stiff, weak legs" },
    "Sensory level": { beginner: "Numb below a line across the body" },
    "MRI whole spine: compression, often at several levels": { beginner: "Scan shows where the cord is squeezed" },
    "Urinary retention and loss of bowel control": { beginner: "Cannot pass urine; loses bowel control" },
    "Permanent paraplegia": { beginner: "Legs paralysed for good" },
  },
  enquiry: {
    opening: "Two patients with the same tumour at the same level can have opposite outcomes, depending on a few days' difference in when they were treated.",
    questions: [
      {
        question: "Why does walking ability at the time of treatment predict the outcome so strongly?",
        status: "established",
        answer: {
          beginner: "While the cord is only swollen, taking the pressure off lets it recover. Once it has been starved of blood for too long the nerve fibres are dead, and no operation can bring them back.",
          student: "Early deficits come from venous congestion, oedema and demyelination, which reverse with decompression. Loss of walking usually signals progression towards ischaemia and infarction. Most patients who can walk at treatment remain able to; few who are paraplegic beforehand regain walking.",
          advanced: "The speed of onset matters as well as severity: deficits that develop over hours suggest vascular compromise and recover less often than those developing over weeks. This underlies service standards that focus on early recognition of pain before neurology, and on a single point of contact to cut delays.",
        },
        discriminate: "Outcome compared by neurological status and duration of deficit before decompression.",
        limits: "Reported recovery rates vary between tumour types and series, so no percentages are quoted here.",
        claims: ["NEU-SCC-010", "NEU-SCC-020"],
      },
    ],
  },
  sources: [S.ng234, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-SCC-010", text: "Spinal cord and cauda equina anatomy, tract crossing and sensory levels, causes of cord compression, the sequence from venous congestion and oedema to infarction, upper versus lower motor neurone patterns, spinal shock, warning features of pain from spinal metastases and the relation of pre-treatment function to outcome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-SCC-001", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "NEU-SCC-020", text: "Bloods and bladder scan; biopsy when there is no known primary; analgesia, bladder, bowel, skin and thromboprophylaxis care; surgical choice; management of abscess, haematoma and disc; rehabilitation and patient information. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
