import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Subcutaneous lump: how lumps arise from fat, skin appendages, infection, lymph nodes, nerves, vessels and tendon
 * sheaths beneath the skin, and how to pick out the rare soft tissue sarcoma among common benign lumps. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const subcutaneousLump: TopicPage = {
  slug: "subcutaneous-lump",
  vignette: {
    text:
      "A 49-year-old man has noticed a lump in the back of his right thigh that has grown over four months. It is now about 7 cm across, firm, fixed to the deeper tissues and does not move when he tightens his hamstrings. It is not tender. The overlying skin is normal and there is no punctum. He thought it was a 'fatty lump' like one he had removed from his back years ago.",
    question: "What is the most important diagnosis to exclude, and what should the GP arrange?",
    reveal:
      "This lump has the features that suggest a soft tissue sarcoma rather than a lipoma: it is large (over 5 cm), growing, firm and deep to the deep fascia. The GP should arrange urgent ultrasound and, if findings are suspicious or uncertain, refer on the urgent suspected sarcoma pathway. Imaging (usually MRI) and a core needle biopsy should be planned by the sarcoma specialist team; the lump should not be excised or biopsied first in a general setting, because a poorly placed incision can spread tumour and compromise later surgery.",
  },
  summary: {
    beginner:
      "A lump under the skin is usually harmless, most often a soft lump of fat (lipoma) or a skin cyst. Infection can make a painful lump full of pus (an abscess). Rarely, a lump is a cancer of the soft tissues (sarcoma). Big, deep, hard or growing lumps need a scan quickly.",
    student:
      "Describe site, size, shape, consistency, tenderness, temperature, mobility, attachment to skin or deep structures, fluctuance, transillumination, pulsatility and a punctum, and examine the regional lymph nodes. Common causes: lipoma (soft, lobulated, slips under the finger), epidermoid cyst (attached to skin, with a punctum), abscess (hot, tender, fluctuant), lymph node, ganglion (near a joint or tendon sheath), neurofibroma, and vascular lumps (aneurysm, haemangioma). Red flags for sarcoma: increasing size, size over 5 cm, deep to fascia, pain, and recurrence after excision. Ultrasound is the first test; suspected sarcoma goes on the urgent suspected cancer pathway to a sarcoma centre for MRI and core biopsy before any excision.",
    advanced:
      "Most lumps that worry patients are benign, and soft tissue sarcomas are rare and heterogeneous, so the safest strategy is to recognise the size, depth and growth pattern that should trigger specialist imaging rather than to rely on consistency alone; well-differentiated liposarcoma can feel exactly like a lipoma. An unplanned 'whoops' excision of a sarcoma contaminates tissue planes and often forces wider re-excision or radiotherapy. Pulsatile lumps must not be needled until an aneurysm or vascular malformation is excluded.",
  },
  normal: {
    beginner: "Under the skin is a layer of fat with blood vessels, nerves and small glands, sitting on a tough sheet (fascia) that wraps the muscles.",
    student:
      "The subcutis is lobules of adipocytes separated by fibrous septa, carrying vessels, lymphatics and cutaneous nerves; hair follicles and glands sit just above it. Lymph nodes lie in the subcutaneous fat at the neck, axilla and groin. The deep fascia separates the subcutis from muscle compartments.",
    advanced: "Depth relative to the deep fascia matters clinically: superficial lumps are usually benign, while deep lumps have a higher chance of malignancy, and compartments limit and guide tumour spread.",
  },
  keyPoints: [
    "Describe the lump systematically: size, site, consistency, mobility, attachment, punctum, fluctuance, pulsatility, nodes.",
    "Lipoma: soft, lobulated, mobile; epidermoid cyst: skin-attached with a punctum; abscess: hot, tender, fluctuant.",
    "Sarcoma red flags: growing, over 5 cm, deep to fascia, painful, recurrent after excision.",
    "Ultrasound first; suspected sarcoma needs specialist MRI and core biopsy before excision.",
    "Never needle a pulsatile lump until a vascular cause is excluded.",
  ],
  mechanism: [
    {
      id: "layer",
      kind: "trigger",
      label: "Subcutaneous tissue holds fat, glands, nodes, vessels and nerves",
      why: {
        beginner: "Under the skin there are many kinds of tissue, and any of them can form a lump.",
        student: "Each component of the subcutis and adjacent structures gives its own lump: fat (lipoma, liposarcoma), adnexa (cysts), lymph nodes, vessels, nerves, tendon sheaths and joints (ganglion).",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "fat",
      kind: "process",
      label: "Adipocytes overgrow in a soft capsule (lipoma)",
      from: [{ id: "layer", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "A slow-growing, harmless lump of normal fat in a thin wrapper.",
        student: "Lipomas are benign, encapsulated adipocyte tumours: soft, lobulated, painless, mobile, with a 'slipping' edge, usually on the trunk, neck and upper limbs.",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "cyst",
      kind: "process",
      label: "Blocked follicle fills with keratin (epidermoid cyst)",
      from: [{ id: "layer", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "A sac under the skin fills with soft, cheesy skin material.",
        student: "An epidermal-lined cyst arising from the follicle fills with keratin; it is attached to the skin, often with a central punctum, and can rupture or become infected. Pilar (trichilemmal) cysts occur on the scalp.",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "abscess",
      kind: "process",
      label: "Bacteria and neutrophils form a pus collection (abscess)",
      from: [{ id: "layer", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "Germs get under the skin and the body walls them off in a painful pocket of pus.",
        student: "Usually Staphylococcus aureus; neutrophils and necrotic tissue form pus walled off by granulation tissue. Hot, red, tender and fluctuant. Recurrent abscesses suggest diabetes, Panton-Valentine leucocidin-producing strains, hidradenitis suppurativa or injecting drug use.",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "sarcoma",
      kind: "process",
      label: "Mesenchymal cells grow malignantly (soft tissue sarcoma)",
      from: [{ id: "layer", verb: "rarely gives rise to", type: "causes" }],
      predict: "Why might a sarcoma be painless and still dangerous?",
      why: {
        beginner: "A rare cancer of fat, muscle or other soft tissues that keeps growing and can spread.",
        student: "Sarcomas arise from mesenchymal tissue, most often in the thigh, buttock and trunk. They are typically painless, firm, deep and growing, and spread through the blood, most often to the lungs.",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "otherlump",
      kind: "process",
      label: "Node, nerve, vessel or tendon sheath enlarges (lymph node, neurofibroma, aneurysm, ganglion)",
      from: [{ id: "layer", verb: "can give rise to", type: "causes" }],
      why: {
        beginner: "Glands, nerves, blood vessels and joint linings can also swell into lumps.",
        student: "Lymph nodes enlarge with infection, lymphoma or metastasis; neurofibromas and schwannomas lie along nerves and may cause tingling on pressure; aneurysms are expansile and pulsatile; ganglia are firm, smooth, transilluminate and lie near joints and tendon sheaths.",
      },
      claims: ["SKP-SCL-010"],
    },
    {
      id: "redflag",
      kind: "sign",
      label: "Large, deep, firm, growing or painful lump",
      from: [{ id: "sarcoma", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "A lump that is big, hard, deep under the muscle covering or getting bigger needs urgent checks.",
        student: "Red flags: increasing size, size over 5 cm, deep to fascia (fixed when the muscle contracts), pain, and recurrence after previous excision. Benign-feeling consistency does not exclude sarcoma.",
      },
      claims: ["SKP-SCL-010", "SKP-SCL-020"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Ultrasound, then MRI and core biopsy characterise the lump",
      from: [{ id: "redflag", verb: "is assessed by", type: "reveals" }],
      why: {
        beginner: "A scan shows what the lump is made of; for worrying lumps a specialist takes a needle sample.",
        student: "Ultrasound distinguishes solid from cystic and assesses depth, vascularity and nodes. MRI defines a suspected sarcoma's extent; image-guided core biopsy, planned by the sarcoma team along the future excision track, gives the diagnosis and grade.",
      },
      claims: ["SKP-SCL-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Metastatic sarcoma, spreading infection or sepsis",
      from: [
        { id: "sarcoma", verb: "can lead to", type: "risk" },
        { id: "abscess", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "A missed sarcoma can spread to the lungs; an untreated abscess can spread and cause blood poisoning.",
        student: "Delayed or unplanned excision of sarcoma worsens local control; spread is mainly to the lungs. Abscesses can cause cellulitis, sepsis and, rarely, necrotising soft tissue infection.",
      },
      claims: ["SKP-SCL-010"],
    },
  ],
  mindMap: [
    { label: "Fat and connective tissue", items: ["Lipoma", "Liposarcoma", "Other soft tissue sarcoma", "Dermatofibroma (dermal)"] },
    { label: "Skin appendage", items: ["Epidermoid cyst", "Pilar cyst", "Hidradenitis suppurativa nodule"] },
    { label: "Infective and inflammatory", items: ["Abscess", "Infected cyst", "Rheumatoid nodule", "Foreign body granuloma"] },
    { label: "Node, nerve, vessel, joint", items: ["Lymph node", "Neurofibroma", "Schwannoma", "Aneurysm", "Haemangioma", "Ganglion", "Hernia (groin, abdominal wall)"] },
    { label: "Red flags", items: ["Growing", "Over 5 cm", "Deep to fascia", "Painful", "Recurrent after excision", "Pulsatile", "Systemic symptoms"] },
    { label: "Key tests", items: ["Ultrasound", "MRI", "Core needle biopsy (specialist)", "Pus culture", "Blood glucose"] },
  ],
  presentation: {
    symptoms: [
      { text: "How long it has been there and whether it is growing", node: "redflag", claims: ["SKP-SCL-020"] },
      { text: "Pain, redness, heat or discharge", node: "abscess", presents: ["fever"] },
      { text: "Tingling or electric shocks when pressed", node: "otherlump", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Previous excision at the same site, other lumps, weight loss or night sweats", node: "sarcoma", presents: ["weight-loss", "night-sweats"] },
      { text: "Diabetes, injecting drug use, recurrent boils", node: "abscess" },
    ],
    signs: [
      { text: "Soft, lobulated, mobile lump with a slipping edge", node: "fat" },
      { text: "Smooth lump tethered to skin with a central punctum", node: "cyst" },
      { text: "Hot, tender, fluctuant swelling with surrounding erythema", node: "abscess" },
      { text: "Firm, fixed lump deep to fascia, over 5 cm", node: "redflag" },
      { text: "Rubbery node at a nodal site; pulsatile expansile lump; transilluminating lump near a joint", node: "otherlump", presents: ["lymphadenopathy", "lump-in-groin", "neck-lump"] },
    ],
    labs: [
      { text: "Ultrasound: fatty, cystic, solid, depth, vascularity", node: "imaging", claims: ["SKP-SCL-020"] },
      { text: "Raised CRP and white cell count with an abscess; high glucose in recurrent abscesses", node: "abscess" },
      { text: "Core biopsy histology: sarcoma subtype and grade", node: "imaging", claims: ["SKP-SCL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Systematic examination of the lump and regional lymph nodes",
        shows: {
          beginner: "Feeling the lump carefully usually tells what kind it is.",
          student: "Size, depth relative to fascia (tense the muscle), consistency, mobility, punctum, fluctuance, transillumination and pulsatility; examine nodes and other sites.",
        },
        node: "redflag",
        claims: ["SKP-SCL-020"],
      },
      { test: "Ultrasound for any lump that is not clearly benign, and urgently for a growing or worrying lump", shows: "Lipoma, cyst, abscess, node, ganglion or a solid mass needing further imaging.", node: "imaging", claims: ["SKP-SCL-001", "SKP-SCL-020"] },
    ],
    confirmatory: [
      { test: "MRI arranged by or with the sarcoma team for a suspected sarcoma", shows: "Size, depth, compartment and relation to neurovascular structures.", node: "imaging", claims: ["SKP-SCL-020"] },
      { test: "Pus sample for culture when an abscess is drained", shows: "Organism and sensitivities, especially in recurrent abscesses.", node: "abscess", claims: ["SKP-SCL-020"] },
    ],
    definitive: [
      { test: "Image-guided core needle biopsy at a sarcoma centre", shows: "Histological diagnosis, subtype and grade before definitive surgery.", node: "imaging", claims: ["SKP-SCL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Abscess with sepsis, rapid spread or severe pain out of proportion: ABCDE, blood cultures, antibiotics and urgent surgical review for possible necrotising infection", claims: ["SKP-SCL-020"] },
      { action: "Suspected sarcoma: urgent suspected cancer referral; do not excise, aspirate or biopsy outside the specialist pathway", claims: ["SKP-SCL-001", "SKP-SCL-020"] },
    ],
    firstLine: [
      { action: "Abscess: incision and drainage; antibiotics if there is surrounding cellulitis, systemic features or immunosuppression", claims: ["SKP-SCL-020"] },
      { action: "Small, clearly benign lipoma or cyst: explain and reassure; give advice to return if it grows or changes", claims: ["SKP-SCL-020"] },
    ],
    definitive: [
      { action: "Symptomatic or uncertain benign lumps: surgical excision (cysts removed with their wall once any infection has settled)", claims: ["SKP-SCL-020"] },
      { action: "Sarcoma: wide excision planned by the sarcoma multidisciplinary team, with radiotherapy or chemotherapy as indicated", claims: ["SKP-SCL-020"] },
    ],
    escalation: [
      { action: "Pulsatile lump: vascular assessment before any needle. Enlarged nodes without an obvious cause: investigate for lymphoma or metastasis", claims: ["SKP-SCL-020"] },
    ],
  },
  reasoning: [
    { answer: "The subcutis is fat, connective tissue, vessels, nerves and nodes, separated from muscle by the deep fascia." },
    { answer: "Any component can overgrow (lipoma, sarcoma), fill (cyst), become infected (abscess) or enlarge (node, nerve, vessel, ganglion)." },
    { answer: "Most are cosmetic; abscesses cause pain and sepsis; sarcomas invade locally and spread to the lungs." },
    { answer: "A lump: ask duration, growth, pain and systemic symptoms; examine size, depth, consistency, mobility, attachment, punctum, fluctuance, pulsatility and nodes." },
    { answer: "Common: lipoma, epidermoid cyst, abscess, reactive lymph node, ganglion. Dangerous: soft tissue sarcoma, lymphoma or metastatic node, aneurysm, necrotising infection." },
    { answer: "Growing, over 5 cm, deep to fascia, painful, recurrent after excision, pulsatile, or with systemic symptoms." },
    { answer: "Recognise red flags, image with ultrasound, refer suspected sarcoma before any intervention, drain abscesses, reassure or excise benign lumps." },
    { answer: "Imaging findings and core biopsy decide between reassurance, simple excision and specialist sarcoma surgery; pulsatility changes the plan to vascular assessment." },
  ],
  twist: {
    change: "Instead, the lump is 2 cm, on his upper back, tethered to the skin with a small central dark punctum, and has been unchanged for years. It is now red, hot and tender with fluctuance.",
    consequence: "This is an infected epidermoid cyst. Incision and drainage now; consider excision of the cyst wall once the infection has settled to prevent recurrence.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why depth relative to the deep fascia helps separate benign from malignant soft tissue lumps.",
      prompt: "What usually lies superficial to the fascia, and what tissue gives rise to sarcomas?",
      keyPoints: ["Most superficial lumps are lipomas and cysts", "Deep fascia separates subcutis from muscle compartments", "Sarcomas arise from mesenchymal tissue, often deep in muscle compartments", "Deep lumps are fixed when the muscle contracts", "So a deep lump has a higher chance of malignancy and needs imaging"],
      model: "Most superficial subcutaneous lumps are benign lipomas and cysts. Sarcomas arise from mesenchymal tissue and are more often deep, within muscle compartments beneath the deep fascia. A deep lump becomes fixed when the overlying muscle contracts, and this depth, together with size and growth, raises the probability of sarcoma and warrants imaging.",
      rule: "Deep and big: image it.",
    },
    q2: {
      kind: "recognition",
      stem: "A 38-year-old woman has a painless, firm lump in her buttock that has doubled in size over three months and is now 8 cm across. It does not move when she contracts her gluteal muscles.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Growing", "Over 5 cm", "Deep to fascia", "Painless does not mean benign", "Soft tissue sarcoma"],
      model: "Soft tissue sarcoma until proven otherwise. Urgent ultrasound and referral on the suspected sarcoma pathway for MRI and core biopsy at a sarcoma centre; no excision beforehand.",
      answerLabel: "Soft tissue sarcoma",
      rule: "Big, deep, growing: sarcoma until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman has a smooth, firm, 1.5 cm lump on the back of her wrist that varies in size and lights up when a torch is held against it.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Ganglion", why: "Correct. A transilluminating, fluctuating lump near a joint or tendon sheath." },
        { text: "Lipoma", why: "Soft and lobulated, and does not transilluminate.", errorType: "discrimination" },
        { text: "Epidermoid cyst", why: "Attached to skin with a punctum; does not vary with joint use.", errorType: "discrimination" },
        { text: "Soft tissue sarcoma", why: "Small, longstanding, varying and transilluminating are not sarcoma features.", errorType: "threshold" },
        { text: "Neurofibroma", why: "Solid, along a nerve, and does not transilluminate.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A fluid-filled lump arising from a joint capsule or tendon sheath transilluminates and varies in size with activity.",
      rule: "Wrist lump that lights up: ganglion.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old man has a 6 cm lump in his thigh that has grown over two months. It feels soft.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Urgent ultrasound", why: "Correct. Size over 5 cm and growth are red flags; ultrasound is the first test." },
        { text: "Excision in a minor surgery clinic", why: "Unplanned excision of a possible sarcoma compromises treatment.", errorType: "sequencing" },
        { text: "Fine needle aspiration in primary care", why: "Biopsy should be planned by the sarcoma team after imaging.", errorType: "sequencing" },
        { text: "Reassure that soft lumps are lipomas", why: "Consistency does not exclude liposarcoma.", errorType: "threshold" },
        { text: "Plain radiograph", why: "Shows little of soft tissue lumps.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Large or growing lumps need urgent imaging whatever they feel like; soft does not mean safe.",
      rule: "Over 5 cm or growing: scan first, cut never first.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old man has a 3 cm hot, red, tender, fluctuant swelling in his axilla. He is otherwise well with normal observations.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Incision and drainage", why: "Correct. A fluctuant abscess needs drainage." },
        { text: "Oral antibiotics alone", why: "Antibiotics cannot penetrate a walled-off pus collection well.", errorType: "knowledge" },
        { text: "Urgent suspected cancer referral", why: "Features are of an abscess, not a malignancy.", errorType: "discrimination" },
        { text: "MRI of the axilla", why: "Not needed to treat an obvious abscess.", errorType: "application" },
        { text: "Observe and review in a month", why: "Delays treatment; it may spread.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Pus needs a way out: drain fluctuant abscesses, adding antibiotics for cellulitis, systemic features or immunosuppression. Recurrent axillary abscesses suggest hidradenitis suppurativa.",
      rule: "If there's pus, let it out.",
    },
  },
  levels: {
    "Subcutaneous tissue holds fat, glands, nodes, vessels and nerves": { beginner: "Many tissues under the skin" },
    "Adipocytes overgrow in a soft capsule (lipoma)": { beginner: "A harmless fatty lump" },
    "Blocked follicle fills with keratin (epidermoid cyst)": { beginner: "A skin sac fills up" },
    "Bacteria and neutrophils form a pus collection (abscess)": { beginner: "A pocket of pus" },
    "Mesenchymal cells grow malignantly (soft tissue sarcoma)": { beginner: "A rare soft tissue cancer" },
    "Node, nerve, vessel or tendon sheath enlarges (lymph node, neurofibroma, aneurysm, ganglion)": { beginner: "Glands, nerves or vessels swell" },
    "Large, deep, firm, growing or painful lump": { beginner: "Big, deep or growing lump" },
    "Ultrasound, then MRI and core biopsy characterise the lump": { beginner: "Scans and a needle sample" },
    "Metastatic sarcoma, spreading infection or sepsis": { beginner: "Cancer spread or serious infection" },
  },
  enquiry: {
    opening: "Lipomas are among the most common lumps in the body, yet liposarcomas do not usually arise from them.",
    questions: [
      {
        question: "Do lipomas ever turn into liposarcomas?",
        status: "debated",
        answer: {
          beginner: "Almost never, as far as we know. The worry is mostly that a liposarcoma can look and feel like a lipoma from the start.",
          student: "Lipoma and liposarcoma are generally regarded as separate entities rather than steps on one path; well-differentiated liposarcoma (atypical lipomatous tumour) mimics lipoma clinically and is distinguished by histology and molecular markers such as MDM2 amplification.",
          advanced: "Reports of malignant change in a long-standing lipoma exist, but it is hard to exclude an atypical lipomatous tumour that was misclassified from the outset; molecular testing has reclassified some historical cases.",
        },
        discriminate: "In lipomatous lumps followed with serial imaging and molecular testing, does any lesion confirmed as a simple lipoma later acquire liposarcoma features?",
        limits: "Most lipomas are never biopsied, so the true natural history is unknown.",
        claims: ["SKP-SCL-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-SCL-010", text: "Anatomy of the subcutis and deep fascia; features and origin of lipoma, epidermoid and pilar cysts, abscess, lymph node, neurofibroma, aneurysm, ganglion and soft tissue sarcoma; sarcoma red flags (growing, over 5 cm, deep, painful, recurrent); patterns of sarcoma spread; abscess complications; relation between lipoma and liposarcoma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-SCL-001", text: "NICE NG12 (sarcoma, 1.11): adults with an unexplained lump that is increasing in size: consider an urgent direct access ultrasound; consider a suspected cancer pathway referral if the ultrasound suggests soft tissue sarcoma, or if it is uncertain and clinical concern persists. Children and young people: very urgent direct access ultrasound, and very urgent referral (appointment within 48 hours) on the same findings. Bone: suspected cancer pathway referral for adults with an X-ray suggesting bone sarcoma; very urgent X-ray for unexplained bone swelling or pain in children and young people, and very urgent referral if it suggests sarcoma.", source: "nice-ng12", locator: "Recommendations 1.11.1 to 1.11.7", review: "unreviewed" },
    { id: "SKP-SCL-020", text: "Systematic lump examination; ultrasound first, urgently for growing or worrying lumps; urgent suspected sarcoma referral with MRI and core biopsy at a sarcoma centre before excision; incision and drainage of abscesses with antibiotics for cellulitis, systemic features or immunosuppression; pus culture; sepsis and necrotising infection management; reassurance or excision of benign lumps; sarcoma multidisciplinary treatment; vascular assessment of pulsatile lumps; investigation of unexplained lymphadenopathy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
