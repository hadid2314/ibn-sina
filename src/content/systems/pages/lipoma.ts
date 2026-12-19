import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lipoma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management not yet checked against guidance.
 */
export const lipoma: TopicPage = {
  slug: "lipoma",
  vignette: {
    text:
      "A 46-year-old man has noticed a painless lump over his left shoulder blade that has grown very slowly over three years. It is about 4 cm across, soft and doughy, with a smooth, slightly lobulated outline. It slips away from under the examining finger, moves freely over the muscle when he tenses his shoulder, and the skin over it is normal and can be pinched up separately, with no central pore. He is well.",
    question: "Which layer is this lump in, and which findings tell you it is safe to leave alone?",
    reveal:
      "A lipoma: a benign tumour of mature fat cells in a thin capsule, lying in the subcutaneous fat. That position explains why it moves over the muscle and beneath the skin, and its soft, encapsulated nature explains why its edge slips from under the finger. It is small, superficial, painless and slow-growing, with no feature suggesting sarcoma, so the diagnosis is clinical and reassurance is enough. It can be excised if it is troublesome. A lump that is larger than 5 cm, deep to the fascia, painful or growing quickly needs urgent imaging instead.",
  },
  summary: {
    beginner:
      "A lipoma is a harmless lump of fat that grows slowly under the skin, most often on the trunk, shoulders, neck or arms. It feels soft and squashy, moves easily and does not hurt. It is not cancer and does not turn into cancer. Most can simply be left alone; a surgeon can remove one that is a nuisance. Lumps that are large, deep, painful or growing fast need a scan to make sure they are not something more serious.",
    student:
      "The commonest benign soft tissue tumour: a slow-growing, encapsulated mass of mature adipocytes, usually subcutaneous, typically presenting in middle age. Examination: soft, smooth or lobulated, non-tender, mobile, with the edge slipping under the finger (slip sign), not tethered to skin and without a punctum (unlike an epidermoid cyst), and not fixed when the underlying muscle contracts. Diagnosis is clinical for small, superficial, typical lesions. Features that raise concern for soft tissue sarcoma (notably liposarcoma): size greater than 5 cm, deep to the fascia, increasing in size, pain, or recurrence after excision; these need urgent ultrasound and, if not clearly benign, referral to a sarcoma service. Treatment is reassurance, or excision for symptoms, cosmesis or diagnostic doubt. Multiple lipomas occur in familial multiple lipomatosis and adiposis dolorosa (Dercum disease, painful).",
    advanced:
      "Lipomas are true clonal neoplasms rather than simple fat accumulation: many carry rearrangements of the HMGA2 gene region on chromosome 12q, and they do not shrink with weight loss. Malignant transformation is not thought to occur; well-differentiated liposarcoma (atypical lipomatous tumour) arises separately and is characterised by amplification of MDM2, which is used to distinguish the two on biopsy when imaging is equivocal. The simple rule 'soft, mobile and superficial is benign' fails for deep (intramuscular or retroperitoneal) fatty tumours, which cannot be assessed reliably by palpation.",
  },
  normal: {
    beginner: "Under the skin is a layer of fat that cushions the body and stores energy. Its cells normally stay evenly spread and do not form lumps.",
    student:
      "Subcutaneous adipose tissue lies between the dermis and the deep fascia, arranged in lobules separated by fibrous septa. Mature adipocytes store triglyceride and are replaced slowly from precursor cells.",
    advanced: "Adipocyte number is tightly regulated in adults; fat mass changes mainly through cell size rather than cell number.",
  },
  keyPoints: [
    "Soft, mobile, painless, slow-growing subcutaneous lump: lipoma.",
    "Skin moves over it and there is no punctum (a punctum means epidermoid cyst).",
    "Small, superficial, typical lumps are diagnosed clinically.",
    "Larger than 5 cm, deep, painful, growing or recurrent: urgent ultrasound for possible sarcoma.",
    "Treatment is optional: reassure, or excise if troublesome.",
  ],
  mechanism: [
    {
      id: "origin",
      kind: "trigger",
      label: "Unknown stimulus; genetic change in a fat precursor cell",
      uncertain: true,
      why: {
        beginner: "Nobody knows exactly why a lipoma starts. A change in the genes of one fat cell seems to make it keep dividing; lipomas sometimes run in families.",
        student: "Most are sporadic. Clonal chromosomal rearrangements are found in many; familial multiple lipomatosis is inherited. A link with preceding trauma is reported but unproven.",
      },
      claims: ["SK-LIP-010"],
    },
    {
      id: "clone",
      kind: "process",
      label: "Clonal proliferation of mature adipocytes",
      from: [{ id: "origin", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The altered cell produces a growing family of normal-looking fat cells.",
        student: "A benign neoplasm of well-differentiated adipocytes without atypia; growth is slow and independent of body weight.",
      },
      claims: ["SK-LIP-010"],
    },
    {
      id: "capsule",
      kind: "process",
      label: "Encapsulated, lobulated fatty mass in subcutaneous tissue",
      from: [{ id: "clone", verb: "forms", type: "causes" }],
      predict: "The mass is soft, wrapped in a thin capsule and sits between skin and deep fascia. How will it behave when you press on its edge and when the muscle beneath contracts?",
      why: {
        beginner: "The fat cells gather into a soft parcel with a thin wrapping, sitting in the fat layer under the skin.",
        student: "A thin fibrous capsule separates it from surrounding fat, so it is discrete and mobile, attached to neither skin nor fascia.",
      },
      claims: ["SK-LIP-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Soft, mobile, lobulated lump with slip sign and normal skin",
      from: [{ id: "capsule", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "It feels squashy, moves about, and its edge slides out from under the finger. The skin on top is normal.",
        student: "Compressible with a smooth or lobulated edge that slips from the finger; no punctum, no transillumination, not tethered to skin, and still mobile when the underlying muscle is tensed.",
      },
      claims: ["SK-LIP-010"],
    },
    {
      id: "symptom",
      kind: "symptom",
      label: "Painless lump noticed by the patient; cosmetic concern",
      from: [{ id: "capsule", verb: "slowly enlarges and presents as", type: "causes" }],
      why: "Mature fat has no inflammatory component and expands slowly, so there is no pain unless a nerve is compressed or the lump is a painful variant such as an angiolipoma.",
      claims: ["SK-LIP-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Ultrasound: well-defined, compressible fatty mass with little blood flow",
      from: [{ id: "capsule", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows a neat parcel of fat with no worrying solid parts.",
        student: "Ultrasound confirms a homogeneous, encapsulated, avascular lesion in the subcutis. MRI shows a mass with the same signal as fat on all sequences; thick septa or non-fatty nodules are suspicious.",
      },
      claims: ["SK-LIP-010"],
    },
    {
      id: "pressure",
      kind: "complication",
      label: "Pressure effects: nerve compression, restricted movement",
      from: [{ id: "capsule", verb: "when large or awkwardly sited causes", type: "risk" }],
      why: "Large or deep lipomas can press on adjacent nerves or interfere with clothing and movement; recurrence after incomplete excision is possible.",
      claims: ["SK-LIP-010"],
    },
    {
      id: "sarcoma",
      kind: "complication",
      label: "Missed liposarcoma mistaken for a lipoma",
      from: [{ id: "lump", verb: "can be mimicked by, risking", type: "risk" }],
      why: {
        beginner: "A rare cancer of fat can look like a lipoma at first. Clues are a lump that is big, deep, painful or growing.",
        student: "Liposarcoma arises separately rather than from a lipoma. A mass larger than 5 cm, deep to fascia, enlarging, painful or recurrent needs imaging and specialist assessment before any excision.",
      },
      claims: ["SK-LIP-010"],
    },
  ],
  mindMap: [
    { label: "Typical features", items: ["Soft and doughy", "Mobile", "Slip sign", "Lobulated", "Painless", "Normal overlying skin"] },
    { label: "Common sites", items: ["Trunk and back", "Shoulders", "Neck", "Upper arms", "Thighs"] },
    { label: "Sarcoma red flags", items: ["Larger than 5 cm", "Deep to fascia", "Increasing in size", "Painful", "Recurrence after excision"] },
    { label: "Variants and syndromes", items: ["Angiolipoma (tender)", "Intramuscular lipoma", "Familial multiple lipomatosis", "Adiposis dolorosa (Dercum disease)"] },
    { label: "Differentials", items: ["Epidermoid cyst", "Liposarcoma", "Ganglion", "Abscess", "Lymph node", "Neurofibroma", "Hernia"] },
    { label: "Management", items: ["Reassurance", "Excision", "Ultrasound", "MRI", "Sarcoma service referral"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless lump under the skin, present for months or years", node: "symptom", presents: ["subcutaneous-lump"] },
      { text: "Worry about cancer or about appearance", node: "symptom" },
      { text: "Pain, tingling or rapid growth: atypical, needs imaging", node: "sarcoma" },
    ],
    signs: [
      { text: "Soft, compressible, smooth or lobulated mass with an edge that slips under the finger", node: "lump" },
      { text: "Overlying skin normal, mobile over the lump, no punctum", node: "lump", presents: ["skin-lesion"] },
      { text: "Remains mobile when the underlying muscle is contracted (superficial to fascia)", node: "capsule" },
      { text: "In the neck, a soft lateral swelling that does not move on swallowing", node: "lump", presents: ["neck-lump"] },
      { text: "Firm, fixed, large or deep mass: suspect sarcoma", node: "sarcoma" },
    ],
    labs: [
      { text: "Ultrasound: encapsulated, homogeneous fatty lesion in the subcutis", node: "imaging" },
      { text: "Blood tests are normal and not required", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination: site, size, consistency, mobility, relation to skin and muscle, tenderness",
        shows: {
          beginner: "A small, soft, movable, painless lump just under the skin can be diagnosed by examination alone.",
          student: "A typical small subcutaneous lipoma needs no investigation. Record the size so that growth can be judged.",
        },
        node: "lump",
        claims: ["SK-LIP-020"],
      },
    ],
    confirmatory: [
      {
        test: "Ultrasound of the lump",
        shows: "Confirms a superficial fatty lesion when the diagnosis is uncertain, and is the urgent first test when a soft tissue lump has features suggesting sarcoma.",
        node: "imaging",
        claims: ["SK-LIP-001", "SK-LIP-020"],
      },
    ],
    definitive: [
      { test: "MRI, then image-guided core biopsy arranged by a sarcoma service, for large, deep or indeterminate lesions", shows: "Extent, relation to fascia and non-fatty components; biopsy distinguishes lipoma from liposarcoma. Biopsy or excision should not be done before specialist review.", node: "sarcoma", claims: ["SK-LIP-020"] },
      { test: "Histology of any excised lump", shows: "Mature adipocytes without atypia within a thin capsule.", node: "clone", claims: ["SK-LIP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Any soft tissue lump that is larger than 5 cm, deep, painful, increasing in size or recurrent: arrange urgent ultrasound, and refer on a suspected cancer pathway if findings suggest or cannot exclude sarcoma", claims: ["SK-LIP-001", "SK-LIP-020"] },
    ],
    firstLine: [
      { action: "Typical small superficial lipoma: explain that it is benign and offer no treatment; advise the patient to return if it grows, becomes painful or changes", claims: ["SK-LIP-020"] },
    ],
    definitive: [
      { action: "Surgical excision with the capsule, usually under local anaesthetic, for pain, functional problems, cosmetic concern or diagnostic doubt; send the specimen for histology", claims: ["SK-LIP-020"] },
    ],
    escalation: [
      { action: "Suspected or confirmed sarcoma: management by a specialist sarcoma multidisciplinary team; do not attempt local excision first", claims: ["SK-LIP-001", "SK-LIP-020"] },
      { action: "Multiple or painful lipomas: consider an inherited or syndromic cause and refer to dermatology or surgery as appropriate", claims: ["SK-LIP-020"] },
    ],
  },
  reasoning: [
    { answer: "Subcutaneous fat lies between dermis and deep fascia, in lobules of mature adipocytes that do not normally form masses." },
    { answer: "A clone of mature fat cells proliferates slowly and forms an encapsulated benign tumour." },
    { answer: "A soft mobile mass enlarges slowly; it rarely causes more than cosmetic or pressure problems and does not become malignant." },
    { answer: "A painless, soft, lobulated, mobile subcutaneous lump with normal overlying skin and a slip sign." },
    { answer: "Epidermoid cyst (punctum, tethered to skin), liposarcoma, ganglion, abscess, lymph node, neurofibroma and hernia." },
    { answer: "Size above 5 cm, depth below the fascia, pain, growth or recurrence suggest sarcoma and need urgent imaging." },
    { answer: "A clinically typical lipoma is benign, so reassurance is sufficient; excision is for symptoms, appearance or doubt." },
    { answer: "Any sarcoma red flag, an atypical feel, or multiple painful lumps moves the plan from reassurance to imaging and referral." },
  ],
  twist: {
    change: "The lump is in the thigh, 8 cm across, firm, has doubled in size over four months and becomes fixed when he tenses his quadriceps.",
    consequence: "Large, deep to the fascia and growing: this must be regarded as a possible soft tissue sarcoma. Arrange urgent ultrasound and suspected cancer referral; do not reassure and do not excise it locally.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain, from its structure and position, why a lipoma is soft, slips under the finger and moves freely over a contracting muscle.",
      prompt: "Think about what it is made of, what surrounds it and which layer it lies in.",
      keyPoints: ["Composed of mature fat: soft and compressible", "Thin capsule makes it discrete, so the edge slips", "Lies in subcutaneous tissue above the deep fascia", "Not attached to skin or muscle, so mobile in both directions"],
      model: "A lipoma is a clone of mature adipocytes, so it has the consistency of fat. A thin fibrous capsule separates it from the surrounding fat, giving a discrete edge that slides from under the finger. Because it lies in the subcutaneous layer, superficial to the deep fascia, the skin moves over it and it is not fixed when the muscle beneath contracts.",
      rule: "Anatomy of the layer explains the signs.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has a 2 cm round, firm lump on the upper back. It is fixed to the skin, moves with it, and has a small dark central pore. It was once red and discharged cheesy material.",
      prompt: "Is this a lipoma? What is it?",
      keyPoints: ["Attached to the skin", "Central punctum", "Firm rather than doughy", "History of inflammation and discharge of keratin"],
      model: "No. This is an epidermoid (sebaceous) cyst: it arises from the skin, so it is tethered to it and has a punctum, and it contains keratin. A lipoma lies beneath the skin, which moves freely over it.",
      answerLabel: "Epidermoid cyst",
      rule: "Punctum and skin tethering: cyst, not lipoma.",
    },
    q3: {
      kind: "management",
      stem: "A 50-year-old woman has a 3 cm soft, mobile, painless subcutaneous lump on her forearm, unchanged for five years. It does not bother her.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Reassure and advise her to return if it grows or becomes painful", why: "Correct. A typical small superficial lipoma needs no treatment." },
        { text: "Urgent suspected cancer referral", why: "No red flag is present.", errorType: "threshold" },
        { text: "Fine needle aspiration in clinic", why: "Unnecessary for a typical lesion, and unhelpful for fatty tumours.", errorType: "application" },
        { text: "CT of chest, abdomen and pelvis", why: "Staging is irrelevant to a benign lump.", errorType: "sequencing" },
        { text: "Course of oral antibiotics", why: "There is no infection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Small, superficial, stable and painless: clinical diagnosis and reassurance, with safety-net advice.",
      rule: "Typical lipoma: reassure and safety-net.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man has a 9 cm, firm, deep-seated lump in his thigh that has enlarged over three months and now aches.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent ultrasound with suspected sarcoma referral if not clearly benign", why: "Correct. It is large, deep, growing and painful." },
        { text: "Reassure that it is a lipoma", why: "Several sarcoma red flags are present.", errorType: "threshold" },
        { text: "Excise under local anaesthetic in primary care", why: "Unplanned excision of a sarcoma compromises definitive surgery.", errorType: "sequencing" },
        { text: "Review in six months", why: "Delays a possible cancer diagnosis.", errorType: "application" },
        { text: "Trial of non-steroidal anti-inflammatory drugs", why: "Treats the ache, not the cause.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Size over 5 cm, deep location, growth and pain each raise concern for soft tissue sarcoma.",
      rule: "Big, deep, growing or painful: scan urgently.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Which examination finding most strongly suggests that a soft lump lies deep to the deep fascia rather than in subcutaneous fat?",
      lead: "Choose one.",
      options: [
        { text: "It becomes fixed and less prominent when the underlying muscle is contracted", why: "Correct. Tensing the muscle fixes a lump within or beneath it." },
        { text: "The skin can be pinched up over it", why: "Shows it is not in the skin, but not how deep it is.", errorType: "discrimination" },
        { text: "Its edge slips under the finger", why: "Typical of a superficial encapsulated lipoma.", errorType: "discrimination" },
        { text: "It does not transilluminate", why: "Solid and fatty lumps at any depth do not transilluminate.", errorType: "reading" },
        { text: "It is non-tender", why: "Tenderness does not indicate depth.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Testing mobility with the muscle relaxed and contracted locates a lump relative to the deep fascia, which matters because deep fatty tumours need imaging.",
      rule: "Tense the muscle to find the layer.",
    },
  },
  levels: {
    "Unknown stimulus; genetic change in a fat precursor cell": { beginner: "A fat cell starts to overgrow, cause unknown" },
    "Clonal proliferation of mature adipocytes": { beginner: "Normal-looking fat cells multiply" },
    "Encapsulated, lobulated fatty mass in subcutaneous tissue": { beginner: "A wrapped parcel of fat under the skin" },
    "Soft, mobile, lobulated lump with slip sign and normal skin": { beginner: "A soft, squashy lump that moves" },
    "Painless lump noticed by the patient; cosmetic concern": { beginner: "A painless lump" },
    "Ultrasound: well-defined, compressible fatty mass with little blood flow": { beginner: "A scan shows a neat lump of fat" },
    "Pressure effects: nerve compression, restricted movement": { beginner: "A big one can press on things" },
    "Missed liposarcoma mistaken for a lipoma": { beginner: "Rarely, a cancer can look similar" },
  },
  enquiry: {
    opening: "A lipoma is made of cells that look exactly like normal fat, yet it ignores the rules that normal fat obeys.",
    questions: [
      {
        question: "Why does a lipoma keep its size when a person loses weight and the fat around it shrinks?",
        status: "emerging",
        answer: {
          beginner: "A lipoma is a growth with its own instructions, not a store of spare fat, so dieting does not empty it.",
          student: "Lipomas are clonal neoplasms; their adipocytes appear less responsive to the hormonal signals that release stored triglyceride from normal fat during energy deficit, so the lesion persists or becomes more obvious as surrounding fat thins.",
          advanced: "Recurrent chromosomal rearrangements in lipomas involve genes that regulate transcription in mesenchymal precursors, consistent with altered differentiation and metabolic control. How these changes uncouple lipoma fat from systemic lipolytic signals has not been worked out in detail.",
        },
        discriminate: "Measuring lipolysis in lipoma tissue and adjacent normal fat from the same person under the same stimulus would show whether the difference is intrinsic to the tumour cells.",
        limits: "Benign tumours attract little research funding, and most data come from small tissue series.",
        claims: ["SK-LIP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-LIP-010", text: "Anatomy of subcutaneous fat; lipoma as a benign, clonal, encapsulated tumour of mature adipocytes; clinical signs and their anatomical basis; variants and syndromes with multiple lipomas; distinction from epidermoid cyst; liposarcoma as a separate entity and the clinical features that raise concern for it; typical ultrasound, MRI and histological appearances; persistence despite weight loss. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-LIP-001", text: "NICE NG12 (sarcoma, 1.11): adults with an unexplained lump that is increasing in size: consider an urgent direct access ultrasound; consider a suspected cancer pathway referral if the ultrasound suggests soft tissue sarcoma, or if it is uncertain and clinical concern persists. Children and young people: very urgent direct access ultrasound, and very urgent referral (appointment within 48 hours) on the same findings. Bone: suspected cancer pathway referral for adults with an X-ray suggesting bone sarcoma; very urgent X-ray for unexplained bone swelling or pain in children and young people, and very urgent referral if it suggests sarcoma.", source: "nice-ng12", locator: "Recommendations 1.11.1 to 1.11.7", review: "unreviewed" },
    { id: "SK-LIP-020", text: "Clinical diagnosis of typical small superficial lipomas without investigation; ultrasound when uncertain and urgently for soft tissue lumps that are larger than 5 cm, deep, painful, enlarging or recurrent; suspected cancer referral, MRI and specialist-arranged biopsy for possible sarcoma, avoiding unplanned excision; reassurance with safety-net advice; excision with histology for symptomatic, cosmetic or doubtful lesions; referral for multiple or painful lipomas. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
